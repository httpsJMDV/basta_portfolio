import { forwardRef, useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { poses, type Pose } from '../content/character'
import { motionOK } from '../lib/motion'

// The character beside the menu. Every pose is loaded up front (stacked, only one visible),
// so switching poses is instant: the old one slips out and the new one cuts in.
export const Character = forwardRef<HTMLDivElement, { pose: Pose }>(function Character({ pose }, ref) {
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
    <div ref={ref} className="character" aria-hidden="true">
      {(Object.keys(poses) as Pose[]).map((name) => (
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
