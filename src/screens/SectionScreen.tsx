import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { menu, type SectionId } from '../content/menu'
import { Character } from '../components/Character'
import { dur, motionOK } from '../lib/motion'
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

// Blocks that slide up as they scroll into view.
const REVEAL = [
  '.pf-card', '.pf .stat', '.pf-about > *', '.xp__item', '.card', '.block-title',
  '.filters', '.qp__grid',
  '.sk__focus > *', '.sk__top .stat', '.usage', '.ab',
  '.tl-legend', '.tl__year', '.jr__side .panel',
  '.rv__viewer', '.rv__id', '.rv__tabs',
  '.cx__hero > *', '.cx__channels .eyebrow', '.cx__channels li',
].join(',')

/**
 * Scroll reveal for a section page: blocks rise in as they enter the view, numbers in
 * stat boxes count up, and usage bars fill. Returns a cleanup function.
 */
function revealOnScroll(screen: HTMLElement) {
  const body = screen.querySelector('.section__body')
  if (!body) return undefined
  const targets = [...body.querySelectorAll<HTMLElement>(REVEAL)]
  gsap.set(targets, { opacity: 0, y: 34 })
  let first = true

  const io = new IntersectionObserver(
    (entries) => {
      const shown = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement)
      if (!shown.length) return
      shown.forEach((el) => io.unobserve(el))
      gsap.to(shown, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', stagger: 0.07, delay: first ? 0.35 : 0 })
      first = false
      shown.forEach((el) => {
        // Count numbers up from zero.
        el.querySelectorAll<HTMLElement>('.stat__value').forEach((v) => {
          const end = Number(v.textContent)
          if (!Number.isInteger(end) || end <= 0) return
          const n = { v: 0 }
          v.textContent = '0'
          gsap.to(n, { v: end, duration: 0.9, delay: 0.3, ease: 'power2.out', onUpdate: () => void (v.textContent = String(Math.round(n.v))) })
        })
        // Fill the usage bars.
        const bars = el.querySelectorAll('.usage__bar span')
        if (bars.length) gsap.from(bars, { scaleX: 0, transformOrigin: 'left center', duration: 0.8, delay: 0.3, stagger: 0.07, ease: 'power3.out' })
      })
    },
    { root: screen, threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
  )
  targets.forEach((t) => io.observe(t))
  return () => io.disconnect()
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
      root.current?.querySelector<HTMLElement>('.section__title')?.focus({ preventScroll: true })
    }, root)
    const stopReveal = motionOK && root.current ? revealOnScroll(root.current) : undefined
    return () => {
      stopReveal?.()
      ctx.revert()
    }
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
          <Character pose={item.sidePose} echo="paper" fit="height" anchor="left" flip />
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
