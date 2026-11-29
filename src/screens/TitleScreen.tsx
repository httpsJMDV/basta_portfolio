import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { profile, skills } from '../content/profile'
import { quests } from '../content/projects'
import { Character } from '../components/Character'
import { titlePose } from '../content/character'
import { dur, motionOK } from '../lib/motion'

const IGNORED_KEYS = new Set(['Tab', 'Shift', 'Control', 'Alt', 'Meta', 'CapsLock'])

// Save-file card numbers, all from the real content.
const level = parseInt(profile.yearLevel, 10) || 1
const liveCount = quests.filter((q) => q.status === 'live').length
const skillCount = skills.reduce((n, g) => n + g.items.length, 0)
// How far through the degree (Sep 2024 to Apr 2028) today is.
const DEGREE_START = new Date(2024, 8, 1).getTime()
const DEGREE_END = new Date(2028, 3, 30).getTime()
const degreePct = Math.round(Math.min(1, Math.max(0, (Date.now() - DEGREE_START) / (DEGREE_END - DEGREE_START))) * 100)

const TICKER = [
  profile.role,
  `${profile.yearLevel} ${profile.degree}`,
  `${profile.school}, ${profile.campus}`,
  'AI & automation',
  `Loved-IT is live`,
  `${quests.length} quests on file`,
  profile.status,
  profile.location,
]

export function TitleScreen({ onStart }: { onStart: () => void }) {
  const root = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.from('.title__sash-fill', { scaleX: 0, transformOrigin: 'left center', duration: dur(0.7) })
        .from('.title__line', { yPercent: 110, duration: dur(0.8), stagger: 0.08 }, '-=0.35')
        .from('.title__kicker', { opacity: 0, y: 12, duration: dur(0.5) }, '-=0.5')
        .from('.title__burst', { opacity: 0, scale: 0.6, duration: dur(1.2) }, '-=0.6')
        .from('.title .character', { xPercent: 30, opacity: 0, duration: dur(0.9) }, '-=1.1')
        .from('.title__tag', { scale: 0, opacity: 0, duration: dur(0.5), ease: 'back.out(2.2)' }, '-=0.4')
        .from('.save', { x: 60, opacity: 0, duration: dur(0.6) }, '-=0.5')
        .from('.save__bar i', { scaleX: 0, transformOrigin: 'left center', duration: dur(1.1), ease: 'power2.out' }, '-=0.3')
        .from('.ticker', { yPercent: 100, duration: dur(0.5) }, '-=1')
        .from('.title__start', { opacity: 0, duration: dur(0.4) }, '-=0.6')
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
      <div className="title__burst" aria-hidden="true" />
      <div className="title__halftone" aria-hidden="true" />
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

      <p className="title__tag" aria-hidden="true">
        <span>Player 01</span>
        The Developer
      </p>

      <aside className="save" aria-label="Player file">
        <div className="save__top">
          <span>File 01</span>
          <span className="save__status">
            <i aria-hidden="true" />
            {profile.statusShort}
          </span>
        </div>
        <strong className="save__name">{profile.name}</strong>
        <div className="save__row">
          <span className="save__lv">
            Lv.<b>{level}</b>
          </span>
          <span>BS IT · LSPU {profile.campus.split(',')[0]}</span>
        </div>
        <dl className="save__stats">
          <div>
            <dt>Quests</dt>
            <dd>{quests.length}</dd>
          </div>
          <div>
            <dt>Live</dt>
            <dd>{liveCount}</dd>
          </div>
          <div>
            <dt>Skills</dt>
            <dd>{skillCount}</dd>
          </div>
        </dl>
        <div className="save__progress">
          <span>Degree</span>
          <span className="save__bar" role="progressbar" aria-valuenow={degreePct} aria-valuemin={0} aria-valuemax={100} aria-label="Degree progress">
            <i style={{ width: `${degreePct}%` }} />
          </span>
          <span>{degreePct}%</span>
        </div>
        <div className="save__years">
          <span>2024</span>
          <span>2028</span>
        </div>
      </aside>

      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[0, 1].map((copy) => (
            <span key={copy} className="ticker__run">
              {TICKER.map((t) => (
                <span key={t} className="ticker__item">
                  <i />
                  {t}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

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
    </div>
  )
}
