import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { quests, statusLabel, type Quest } from '../content/projects'
import { sfx } from '../lib/sfx'
import { dur, motionOK } from '../lib/motion'

const groups: { tier: Quest['tier']; label: string }[] = [
  { tier: 'main', label: 'Main quests' },
  { tier: 'side', label: 'Side quests' },
]

// Same order as on screen, so arrow keys walk the list top to bottom.
const ordered = groups.flatMap((g) => quests.filter((q) => q.tier === g.tier))

export function QuestLog() {
  const [active, setActive] = useState(0)
  const [shot, setShot] = useState(0)
  const detail = useRef<HTMLDivElement>(null)
  const quest = ordered[active]

  const pick = (index: number) => {
    const next = (index + ordered.length) % ordered.length
    if (next === active) return
    sfx.move()
    setActive(next)
    setShot(0)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        pick(active + 1)
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        pick(active - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  useEffect(() => {
    if (!detail.current) return
    gsap.fromTo(detail.current, { x: 24, opacity: 0 }, { x: 0, opacity: 1, duration: dur(0.35), ease: 'power3.out' })
  }, [active])

  return (
    <div className="quests">
      <div className="quests__list">
        {groups.map((g) => (
          <section key={g.tier}>
            <h2 className="quests__group">{g.label}</h2>
            <ul>
              {ordered.map((q, i) =>
                q.tier !== g.tier ? null : (
                  <li key={q.id}>
                    <button
                      className={`quests__item ${i === active ? 'is-active' : ''}`}
                      aria-current={i === active ? 'true' : undefined}
                      onClick={() => {
                        pick(i)
                        // On phones the details sit under the list, so bring them into view.
                        if (window.matchMedia('(max-width: 860px)').matches) {
                          detail.current?.scrollIntoView({ behavior: motionOK ? 'smooth' : 'auto', block: 'start' })
                        }
                      }}
                    >
                      <span className="quests__title">{q.title}</span>
                      <span className={`tag tag--${q.status}`}>{statusLabel[q.status]}</span>
                    </button>
                  </li>
                ),
              )}
            </ul>
          </section>
        ))}
      </div>

      <article className="quests__detail" ref={detail} aria-live="polite">
        <div className="quests__meta">
          <span className={`tag tag--${quest.status}`}>{statusLabel[quest.status]}</span>
          {quest.year && <span>{quest.year}</span>}
        </div>
        <h2 className="quests__name">{quest.title}</h2>
        <p className="quests__summary">{quest.summary}</p>

        {quest.images && (
          <div className="shots">
            <img src={quest.images[shot]} alt={`${quest.title}, screenshot ${shot + 1} of ${quest.images.length}`} />
            <div className="shots__dots">
              {quest.images.map((src, i) => (
                <button
                  key={src}
                  className={i === shot ? 'is-active' : ''}
                  aria-label={`Screenshot ${i + 1}`}
                  aria-pressed={i === shot}
                  onClick={() => setShot(i)}
                />
              ))}
            </div>
          </div>
        )}

        {quest.points && (
          <ul className="quests__points">
            {quest.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        )}

        <p className="quests__stack">{quest.stack.join(' · ')}</p>

        {quest.links?.map((l) => (
          <a key={l.href} className="btn btn--gold" href={l.href} target="_blank" rel="noreferrer">
            {l.label}
          </a>
        ))}
      </article>
    </div>
  )
}
