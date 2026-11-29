import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { menu, type SectionId } from '../content/menu'
import { profile } from '../content/profile'
import { Character } from '../components/Character'
import { sfx } from '../lib/sfx'
import { dur, motionOK } from '../lib/motion'

export function MenuScreen({ initial, onSelect }: { initial: SectionId | null; onSelect: (id: SectionId) => void }) {
  const root = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const items = useRef<(HTMLButtonElement | null)[]>([])
  const [active, setActive] = useState(() => Math.max(0, menu.findIndex((m) => m.id === initial)))
  const activeRef = useRef(active)
  activeRef.current = active

  // Slide the gold bar under whichever item is active.
  // offsetLeft/Top ignore transforms, so the entrance animation can't throw it off.
  const placeBar = useCallback((index: number, instant = false) => {
    const label = items.current[index]?.querySelector<HTMLElement>('.menu__label')
    if (!label || !bar.current) return
    gsap.to(bar.current, {
      x: label.offsetLeft - 18,
      y: label.offsetTop,
      width: label.offsetWidth + 36,
      height: label.offsetHeight,
      duration: instant ? 0 : dur(0.28),
      ease: 'power3.out',
    })
  }, [])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.from('.menu__panel', { xPercent: -100, duration: dur(0.6) })
        .from('.menu .character', { xPercent: -25, opacity: 0, duration: dur(0.7) }, '-=0.4')
        .from('.menu__item', { x: 90, opacity: 0, duration: dur(0.5), stagger: 0.05 }, '-=0.55')
        .from('.menu__bar', { scaleX: 0, transformOrigin: 'left center', duration: dur(0.35) }, '-=0.2')
        .from('.menu__hint', { opacity: 0, duration: dur(0.3) }, '-=0.1')
      if (motionOK) {
        gsap.to('.menu .character__art', { y: -8, repeat: -1, yoyo: true, duration: 2.4, ease: 'sine.inOut' })
      }
    }, root)
    return () => ctx.revert()
  }, [])

  useLayoutEffect(() => {
    placeBar(active, true)
    items.current[active]?.focus({ preventScroll: true })
    // The heading font may finish loading after the first paint and change the label widths.
    void document.fonts.ready.then(() => placeBar(activeRef.current, true))
    const onResize = () => placeBar(activeRef.current, true)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const move = useCallback(
    (index: number) => {
      const next = (index + menu.length) % menu.length
      if (next === active) return
      sfx.move()
      setActive(next)
      placeBar(next)
      items.current[next]?.focus({ preventScroll: true })
    },
    [active, placeBar],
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
      <Character />

      <nav className="menu__nav" aria-label="Main menu">
        <div className="menu__list">
          <div className="menu__bar" ref={bar} aria-hidden="true" />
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
              onClick={() => onSelect(item.id)}
            >
              <span className="menu__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="menu__label">{item.label}</span>
            </button>
          ))}
        </div>
        <p className="menu__hint" id="menu-hint">
          {menu[active].hint}
        </p>
      </nav>
    </div>
  )
}
