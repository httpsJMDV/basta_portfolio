import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { profile } from '../content/profile'
import { Character } from '../components/Character'
import { titlePose } from '../content/character'
import { dur, motionOK } from '../lib/motion'

const IGNORED_KEYS = new Set(['Tab', 'Shift', 'Control', 'Alt', 'Meta', 'CapsLock'])

export function TitleScreen({ onStart }: { onStart: () => void }) {
  const root = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.from('.title__sash-fill', { scaleX: 0, transformOrigin: 'left center', duration: dur(0.7) })
        .from('.title__line', { yPercent: 110, duration: dur(0.8), stagger: 0.08 }, '-=0.35')
        .from('.title__kicker', { opacity: 0, y: 12, duration: dur(0.5) }, '-=0.5')
        .from('.title .character', { xPercent: 30, opacity: 0, duration: dur(0.9) }, '-=0.8')
        .from('.title__start', { opacity: 0, duration: dur(0.4) }, '-=0.2')
      if (motionOK) {
        gsap.to('.title .character__art', { y: -8, repeat: -1, yoyo: true, duration: 2.4, ease: 'sine.inOut' })
        // Every few seconds the name glitches sideways for a split second.
        gsap
          .timeline({ repeat: -1, repeatDelay: 3.4, delay: 2.4 })
          .to('.title__line', { x: 10, skewX: -10, duration: 0.05, stagger: 0.03 })
          .to('.title__line', { x: -6, skewX: 6, duration: 0.05, stagger: 0.03 })
          .to('.title__line', { x: 0, skewX: 0, duration: 0.1, ease: 'power2.out' })
      }
    }, root)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (IGNORED_KEYS.has(e.key) || e.repeat) return
      e.preventDefault()
      onStart()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onStart])

  return (
    <div className="screen title" ref={root} onPointerDown={onStart}>
      <div className="title__sash" aria-hidden="true">
        <div className="title__sash-fill" />
      </div>
      <p className="title__kicker">
        {profile.role}
        <span>{profile.school}</span>
      </p>
      <h1 className="title__name">
        <span className="title__mask"><span className="title__line">{profile.firstName}</span></span>
        <span className="title__mask title__mask--offset"><span className="title__line">{profile.lastName}</span></span>
      </h1>
      <Character pose={titlePose} echo="gold" />
      <button className="title__start" onClick={onStart}>
        <span className="start__icon start__icon--key" aria-hidden="true">
          <svg viewBox="0 0 56 54">
            <rect className="keycap__base" x="2" y="10" width="52" height="42" rx="8" />
            <g className="keycap__top">
              <rect x="2" y="2" width="52" height="42" rx="8" />
              <path d="M37 13v9a5 5 0 0 1-5 5H18" />
              <path d="M23.5 21.5 17.5 27l6 5.5" />
            </g>
          </svg>
        </span>
        <span className="start__icon start__icon--tap" aria-hidden="true">
          <i />
          <i />
        </span>
        <span className="start__plate">
          <span className="title__start-text title__start-text--keys">Press any key</span>
          <span className="title__start-text title__start-text--touch">Tap to start</span>
        </span>
        <span className="start__chevrons" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </button>
      <span className="title__corner title__corner--left">{profile.location}</span>
      <span className="title__corner title__corner--right">Portfolio 2026</span>
    </div>
  )
}
