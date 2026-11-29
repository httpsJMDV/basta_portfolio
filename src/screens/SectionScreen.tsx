import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { menu, type SectionId } from '../content/menu'
import { Character } from '../components/Character'
import { dur } from '../lib/motion'
import { ProfilePage } from './sections/ProfilePage'
import { QuestsPage } from './sections/QuestsPage'
import { SkillsPage } from './sections/SkillsPage'
import { JourneyPage } from './sections/JourneyPage'
import { ResumePage } from './sections/ResumePage'
import { ContactPage } from './sections/ContactPage'

const pages: Record<SectionId, { lede: string; body: () => ReactNode }> = {
  profile: { lede: "Player card: who I am, what I do, and what I'm working on now.", body: () => <ProfilePage /> },
  quests: { lede: "Everything I've built, with an honest status on each one.", body: () => <QuestsPage /> },
  skills: { lede: 'The tools I use, and the projects where I actually used them.', body: () => <SkillsPage /> },
  journey: { lede: 'From elementary school to a live marketplace.', body: () => <JourneyPage /> },
  resume: { lede: 'The short version, ready to read or download.', body: () => <ResumePage /> },
  contact: { lede: 'Open to opportunities and collaborations. Say hello.', body: () => <ContactPage /> },
}

export function SectionScreen({ id, onNavigate }: { id: SectionId; onNavigate: (id: SectionId) => void }) {
  const root = useRef<HTMLDivElement>(null)
  const index = menu.findIndex((m) => m.id === id)
  const item = menu[index]

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .from('.section__side', { xPercent: 100, duration: dur(0.55) })
        .from('.tabs__tab', { y: -14, opacity: 0, duration: dur(0.35), stagger: 0.03 }, 0.05)
        .from('.section__bar', { scaleX: 0, transformOrigin: 'left center', duration: dur(0.45) }, 0.1)
        .from('.section__title', { xPercent: -12, opacity: 0, duration: dur(0.5) }, 0.2)
        .from('.section__lede', { opacity: 0, x: 20, duration: dur(0.4) }, 0.3)
        .from('.section__body > * > *', { y: 26, opacity: 0, duration: dur(0.45), stagger: 0.05 }, 0.3)
      root.current?.querySelector<HTMLElement>('.section__title')?.focus({ preventScroll: true })
    }, root)
    return () => ctx.revert()
  }, [])

  // Left/right arrows (or Q/E) flip between pages, like tabs in a game menu.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const step = e.key === 'ArrowRight' || e.key === 'e' || e.key === 'E' ? 1 : e.key === 'ArrowLeft' || e.key === 'q' || e.key === 'Q' ? -1 : 0
      if (!step) return
      e.preventDefault()
      onNavigate(menu[(index + step + menu.length) % menu.length].id)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, onNavigate])

  return (
    <div className="screen section" ref={root}>
      <aside className="section__side" aria-hidden="true">
        <div className="section__side-char">
          <Character pose={item.pose} echo="paper" fit="height" anchor="left" flip />
        </div>
      </aside>

      <div className="section__main">
        <nav className="tabs" aria-label="Pages">
          {menu.map((m, i) => (
            <button
              key={m.id}
              className={`tabs__tab ${m.id === id ? 'is-active' : ''}`}
              aria-current={m.id === id ? 'page' : undefined}
              onClick={() => m.id !== id && onNavigate(m.id)}
            >
              <span className="tabs__num">{String(i + 1).padStart(2, '0')}</span>
              {m.label}
            </button>
          ))}
        </nav>

        <header className="section__head">
          <div>
            <span className="section__num">
              {String(index + 1).padStart(2, '0')} / {String(menu.length).padStart(2, '0')}
            </span>
            <div className="section__title-wrap">
              <div className="section__bar" aria-hidden="true" />
              <h1 className="section__title" tabIndex={-1}>
                {item.label}
              </h1>
            </div>
          </div>
          <p className="section__lede">{pages[id].lede}</p>
        </header>

        <div className="section__body">{pages[id].body()}</div>
      </div>
    </div>
  )
}
