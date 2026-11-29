import { useLayoutEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { menu, type SectionId } from '../content/menu'
import { contacts, journey, profile, skills } from '../content/profile'
import { characterCredit } from '../content/character'
import { QuestLog } from './QuestLog'
import { dur } from '../lib/motion'

export function SectionScreen({ id }: { id: SectionId }) {
  const root = useRef<HTMLDivElement>(null)
  const index = menu.findIndex((m) => m.id === id)
  const item = menu[index]

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .from('.section__bar', { scaleX: 0, transformOrigin: 'left center', duration: dur(0.45) })
        .from('.section__title', { xPercent: -12, opacity: 0, duration: dur(0.5) }, '-=0.25')
        .from('.section__body > *', { y: 24, opacity: 0, duration: dur(0.45), stagger: 0.05 }, '-=0.3')
      root.current?.querySelector<HTMLElement>('.section__title')?.focus({ preventScroll: true })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <div className="screen section" ref={root}>
      <header className="section__head">
        <span className="section__num">{String(index + 1).padStart(2, '0')} / {String(menu.length).padStart(2, '0')}</span>
        <div className="section__title-wrap">
          <div className="section__bar" aria-hidden="true" />
          <h1 className="section__title" tabIndex={-1}>
            {item.label}
          </h1>
        </div>
      </header>
      <div className="section__body">{bodies[id]()}</div>
    </div>
  )
}

const bodies: Record<SectionId, () => ReactNode> = {
  profile: () => (
    <div className="profile">
      <figure className="profile__photo">
        <img src={profile.photo} alt={profile.name} width={480} height={480} />
      </figure>
      <div className="profile__text">
        {profile.about.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <dl className="facts">
          <div>
            <dt>School</dt>
            <dd>{profile.school}</dd>
          </div>
          <div>
            <dt>Based in</dt>
            <dd>{profile.location}</dd>
          </div>
          <div>
            <dt>Goal</dt>
            <dd>{profile.goal}</dd>
          </div>
        </dl>
        {characterCredit && <p className="credit">{characterCredit}</p>}
      </div>
    </div>
  ),

  quests: () => <QuestLog />,

  skills: () => (
    <div className="skills">
      {skills.map((s) => (
        <section key={s.group} className="skills__group">
          <h2>{s.group}</h2>
          <ul>
            {s.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  ),

  journey: () => (
    <ol className="journey">
      {journey.map((j) => (
        <li key={j.title}>
          <span className="journey__year">{j.year}</span>
          <div>
            <h2>{j.title}</h2>
            <p>{j.note}</p>
          </div>
        </li>
      ))}
    </ol>
  ),

  resume: () => (
    <div className="resume">
      <p>Education, skills and projects on three pages.</p>
      <div className="resume__actions">
        <a className="btn btn--gold" href={profile.resume} download="JayMark_DelValle_Resume.pdf">
          Download PDF
        </a>
        <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">
          Open in a new tab
        </a>
      </div>
    </div>
  ),

  contact: () => (
    <ul className="contact">
      {contacts.map((c) => (
        <li key={c.label}>
          <a href={c.href} target={c.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
            <span className="contact__label">{c.label}</span>
            <span className="contact__value">{c.value}</span>
          </a>
        </li>
      ))}
    </ul>
  ),
}
