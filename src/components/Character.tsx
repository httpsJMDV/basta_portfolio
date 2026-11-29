import { forwardRef, useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { depthMaps, poses, type Pose } from '../content/character'
import { motionOK } from '../lib/motion'
import { createDepthRenderer, webglOK, type DepthRenderer } from '../lib/depth'

type Echo = 'gold' | 'paper'
const ECHO_RGB: Record<Echo, [number, number, number]> = {
  gold: [0xc9 / 255, 0xa1 / 255, 0x3f / 255],
  paper: [0xf6 / 255, 0xf3 / 255, 0xec / 255],
}
const ORDER = Object.keys(poses) as Pose[]

interface Props {
  pose: Pose
  /** Colour of the offset silhouette behind the art. */
  echo: Echo
  /** 'height' = every pose is as tall as the box (wide poses run off one side). Default 'contain'. */
  fit?: 'contain' | 'height'
  /** Side a too-wide pose sticks to. Default 'center'. */
  anchor?: 'left' | 'center' | 'right'
  /** Mirror the art so the character faces the other way. */
  flip?: boolean
  /** 3D camera strength (1 = normal). Lower it where the art is shown very large. */
  depth?: number
  /** Get the other poses ready in idle time, for places that switch poses (the menu). */
  preload?: boolean
}

/**
 * A character. With WebGL it's drawn in 3D (depth-map parallax with a moving camera);
 * otherwise, or when the visitor prefers reduced motion, the flat pictures are used.
 */
export const Character = forwardRef<HTMLDivElement, Props>(function Character(props, ref) {
  return webglOK && motionOK ? <DepthCharacter {...props} ref={ref} /> : <FlatCharacter {...props} ref={ref} />
})

const DepthCharacter = forwardRef<HTMLDivElement, Props>(function DepthCharacter(
  { pose, echo, fit = 'contain', anchor = 'center', flip = false, depth = 1, preload = false },
  ref,
) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const renderer = useRef<DepthRenderer | null>(null)
  const shown = useRef<Pose>(pose)
  const swap = useRef<gsap.core.Timeline | null>(null)

  useEffect(() => {
    const sources = Object.fromEntries(ORDER.map((p) => [p, { image: poses[p], depth: depthMaps[p] }]))
    renderer.current = createDepthRenderer(canvas.current!, sources, shown.current, {
      echo: ECHO_RGB[echo],
      fit,
      anchor,
      flip,
      strength: depth,
      preload,
    })
    return () => {
      swap.current?.kill()
      renderer.current?.destroy()
      renderer.current = null
    }
  }, [echo, fit, anchor, flip, depth, preload])

  // Cut-in: slip out, swap the pose while hidden, slide back in while the camera whips sideways.
  useEffect(() => {
    const prev = shown.current
    if (prev === pose || !canvas.current) return
    shown.current = pose
    const dir = ORDER.indexOf(pose) > ORDER.indexOf(prev) ? 1 : -1
    swap.current?.kill()
    swap.current = gsap
      .timeline()
      .to(canvas.current, { x: -40 * dir, autoAlpha: 0, duration: 0.14, ease: 'power2.in', overwrite: 'auto' })
      .add(() => {
        renderer.current?.setPose(pose)
        renderer.current?.kick(dir)
      })
      .fromTo(
        canvas.current,
        { x: 70 * dir, skewX: -6 * dir, autoAlpha: 0 },
        { x: 0, skewX: 0, autoAlpha: 1, duration: 0.38, ease: 'power3.out' },
      )
  }, [pose])

  return (
    <div ref={ref} className="character" aria-hidden="true">
      <canvas ref={canvas} className="character__art character__art--3d" />
    </div>
  )
})

const FlatCharacter = forwardRef<HTMLDivElement, Props>(function FlatCharacter({ pose, echo, flip = false }, ref) {
  const imgs = useRef<Partial<Record<Pose, HTMLImageElement | null>>>({})
  const shown = useRef<Pose>(pose)

  useLayoutEffect(() => {
    for (const [name, el] of Object.entries(imgs.current)) {
      if (el) gsap.set(el, { autoAlpha: name === shown.current ? 1 : 0 })
    }
  }, [])

  useEffect(() => {
    const prev = shown.current
    if (prev === pose) return
    shown.current = pose
    const out = imgs.current[prev]
    const into = imgs.current[pose]
    if (!out || !into) return
    if (!motionOK) {
      gsap.set(out, { autoAlpha: 0 })
      gsap.set(into, { autoAlpha: 1 })
      return
    }
    // 'auto' keeps the breathing (y) tween running; only x/skew/alpha are taken over.
    gsap.to(out, { x: -50, autoAlpha: 0, duration: 0.18, ease: 'power2.in', overwrite: 'auto' })
    gsap.fromTo(
      into,
      { x: 70, skewX: -6, autoAlpha: 0 },
      { x: 0, skewX: 0, autoAlpha: 1, duration: 0.38, ease: 'power3.out', overwrite: 'auto' },
    )
  }, [pose])

  return (
    <div ref={ref} className={`character character--echo-${echo} ${flip ? 'character--flip' : ''}`} aria-hidden="true">
      {ORDER.map((name) => (
        <img
          key={name}
          ref={(el) => {
            imgs.current[name] = el
          }}
          className="character__art"
          src={poses[name]}
          alt=""
          draggable={false}
          decoding="async"
        />
      ))}
    </div>
  )
})
