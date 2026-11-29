import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { menu, type SectionId } from '../content/menu'
import { profile } from '../content/profile'
import { Character } from '../components/Character'
import { MenuInfo } from '../components/MenuInfo'
import { sfx } from '../lib/sfx'
import { bgm } from '../lib/music'
import { dur, motionOK } from '../lib/motion'

/** How far the active item (and its gold bar) leans, in degrees. */
const TILT = -2.5

/** Position of `el` inside `container`, ignoring transforms (so animations can't throw it off). */
function boxIn(el: HTMLElement, container: HTMLElement) {
  let x = 0
  let y = 0
  let node: HTMLElement | null = el
  while (node && node !== container) {
    x += node.offsetLeft
    y += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight }
}

export function MenuScreen({ initial, onSelect }: { initial: SectionId | null; onSelect: (id: SectionId) => void }) {
  const root = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const sparks = useRef<HTMLDivElement>(null)
  const flash = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const char = useRef<HTMLDivElement>(null)
  const items = useRef<(HTMLButtonElement | null)[]>([])
  const float = useRef<gsap.core.Tween | null>(null)
  const leaving = useRef(false)
  const [active, setActive] = useState(() => Math.max(0, menu.findIndex((m) => m.id === initial)))
  const activeRef = useRef(active)
  activeRef.current = active

  const labelAt = (i: number) => items.current[i]?.querySelector<HTMLElement>('.menu__label') ?? null

  // Slide the gold bar under the active item, with a little overshoot.
  const placeBar = useCallback((index: number, instant = false) => {
    const label = labelAt(index)
    if (!label || !bar.current) return
    const box = boxIn(label, bar.current.parentElement!)
    gsap.to(bar.current, {
      x: box.x - 18,
      y: box.y,
      width: box.w + 36,
      height: box.h,
      rotation: TILT,
      duration: instant ? 0 : dur(0.32),
      ease: 'back.out(1.7)',
    })
  }, [])

  // The active word snaps in with a wobble, then floats; the old one settles back.
  const highlight = useCallback((index: number, from: number | null) => {
    if (from !== null) {
      const prev = labelAt(from)
      if (prev) gsap.to(prev, { x: 0, y: 0, rotation: 0, scale: 1, duration: dur(0.2), overwrite: true })
    }
    const label = labelAt(index)
    if (!label) return
    float.current?.kill()
    gsap.fromTo(
      label,
      { x: -14, rotation: TILT - 6, scale: 1.1 },
      { x: 0, rotation: TILT, scale: 1.04, duration: dur(0.55), ease: 'elastic.out(1, 0.4)', overwrite: true },
    )
    if (motionOK) float.current = gsap.to(label, { y: -3, duration: 0.9, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 0.55 })
  }, [])

  // Gold and ink shards fly off the left end of the bar.
  const burst = useCallback((index: number) => {
    const label = labelAt(index)
    if (!motionOK || !label || !sparks.current) return
    const box = boxIn(label, sparks.current.parentElement!)
    const x0 = box.x - 18
    const y0 = box.y + box.h / 2
    for (let k = 0; k < 6; k++) {
      const spark = document.createElement('span')
      spark.className = k % 2 ? 'spark spark--ink' : 'spark'
      sparks.current.appendChild(spark)
      const angle = 140 + Math.random() * 80
      const rad = (angle * Math.PI) / 180
      const dist = 40 + Math.random() * 60
      gsap.fromTo(
        spark,
        { x: x0, y: y0, rotation: angle, scaleX: 0.2, opacity: 1 },
        {
          x: x0 + Math.cos(rad) * dist,
          y: y0 + Math.sin(rad) * dist,
          scaleX: 1,
          opacity: 0,
          duration: 0.45,
          ease: 'power3.out',
          onComplete: () => spark.remove(),
        },
      )
    }
  }, [])

  // Quick "camera punch" on the character.
  const punch = useCallback(() => {
    if (!motionOK || !char.current) return
    gsap.fromTo(char.current, { scale: 1.04, x: -10 }, { scale: 1, x: 0, duration: 0.5, ease: 'power3.out', overwrite: 'auto' })
  }, [])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.from('.menu__panel', { xPercent: -100, duration: dur(0.6) })
        .from('.menu .character', { xPercent: -25, opacity: 0, duration: dur(0.7) }, '-=0.4')
        .from('.menu__item', { x: 90, opacity: 0, duration: dur(0.5), stagger: 0.05 }, '-=0.55')
        // Fade only: a transform tween here would overwrite the bar's position and tilt set by placeBar.
        .from('.menu__bar', { opacity: 0, duration: dur(0.35) }, '-=0.2')
        .from('.menu__hint', { opacity: 0, duration: dur(0.3) }, '-=0.1')
        .from('.mi', { x: 60, opacity: 0, duration: dur(0.5) }, '-=0.4')
      if (motionOK) {
        // Slow handheld-camera drift on the whole character, plus breathing.
        gsap.fromTo(stage.current, { rotation: -1.2, scale: 1 }, { rotation: 1.2, scale: 1.03, duration: 6, yoyo: true, repeat: -1, ease: 'sine.inOut' })
        gsap.to('.menu .character__art', { y: -8, repeat: -1, yoyo: true, duration: 2.4, ease: 'sine.inOut' })
      }
    }, root)
    return () => {
      float.current?.kill()
      ctx.revert()
    }
  }, [])

  // Music starts here, once the menu has loaded (never on the title screen).
  useEffect(() => bgm.start(), [])

  useLayoutEffect(() => {
    placeBar(active, true)
    highlight(active, null)
    items.current[active]?.focus({ preventScroll: true })
    // The heading font may finish loading after the first paint and change the label widths.
    void document.fonts.ready.then(() => placeBar(activeRef.current, true))
    const onResize = () => placeBar(activeRef.current, true)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const move = useCallback(
    (index: number) => {
      if (leaving.current) return
      const next = (index + menu.length) % menu.length
      if (next === active) return
      sfx.move()
      setActive(next)
      placeBar(next)
      highlight(next, active)
      burst(next)
      punch()
      items.current[next]?.focus({ preventScroll: true })
    },
    [active, placeBar, highlight, burst, punch],
  )

  // Selected word punches out, the screen blinks, then the gold sweep takes over.
  const choose = useCallback(
    (index: number) => {
      if (leaving.current) return
      leaving.current = true
      sfx.select()
      const id = menu[index].id
      if (!motionOK) return onSelect(id)
      float.current?.kill()
      gsap
        .timeline({ onComplete: () => onSelect(id) })
        .to(labelAt(index), { scale: 1.2, rotation: TILT - 3, duration: 0.12, ease: 'power2.out', overwrite: true })
        .to(bar.current, { width: '+=70', x: '-=35', duration: 0.12, ease: 'power2.out' }, 0)
        .fromTo(flash.current, { opacity: 0.85 }, { opacity: 0, duration: 0.3, ease: 'power2.out' }, 0.05)
    },
    [onSelect],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault()
        move(active + 1)
      } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault()
        move(active - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, move])

  return (
    <div className="screen menu" ref={root}>
      <div className="menu__panel" aria-hidden="true">
        <span className="menu__monogram">{profile.tag}</span>
      </div>
      <div className="menu__stage" ref={stage}>
        {/* Gentler 3D here: the art is shown very large, and a full-strength move stretches the reaching hand. */}
        <Character ref={char} pose={menu[active].pose} echo="paper" fit="height" anchor="right" depth={0.45} preload />
      </div>

      <nav className="menu__nav" aria-label="Main menu">
        <div className="menu__list">
          <div className="menu__bar" ref={bar} aria-hidden="true" />
          <div className="menu__sparks" ref={sparks} aria-hidden="true" />
          {menu.map((item, i) => (
            <button
              key={item.id}
              ref={(el) => {
                items.current[i] = el
              }}
              className={`menu__item ${i === active ? 'is-active' : ''}`}
              style={{ '--step': i } as React.CSSProperties}
              aria-describedby={i === active ? 'menu-hint' : undefined}
              onMouseEnter={() => move(i)}
              onFocus={() => {
                if (i !== active) move(i)
              }}
              onClick={() => choose(i)}
            >
              <span className="menu__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="menu__label">{item.label}</span>
            </button>
          ))}
        </div>
        <p className="menu__hint" id="menu-hint" key={active}>
          <span>{menu[active].hint}</span>
        </p>
      </nav>

      <MenuInfo id={menu[active].id} />

      <div className="menu__flash" ref={flash} aria-hidden="true" />
    </div>
  )
}
