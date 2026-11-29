import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { quests, statusLabel, type Quest, type Status } from '../../content/projects'
import { sfx } from '../../lib/sfx'
import { dur, motionOK } from '../../lib/motion'

type Filter = 'all' | Status
const FILTERS: Filter[] = ['all', 'live', 'in-progress', 'school', 'prototype', 'personal']
const groups: { tier: Quest['tier']; label: string }[] = [
  { tier: 'main', label: 'Main quests' },
  { tier: 'side', label: 'Side quests' },
]

export function QuestsPage() {
  const [filter, setFilter] = useState<Filter>('all')
  const visible = useMemo(
    () => groups.flatMap((g) => quests.filter((q) => q.tier === g.tier && (filter === 'all' || q.status === filter))),
    [filter],
  )
  const [activeId, setActiveId] = useState(visible[0].id)
  const quest = visible.find((q) => q.id === activeId) ?? visible[0]
  const index = visible.indexOf(quest)
  const detail = useRef<HTMLElement>(null)

  const pick = (id: string, scroll = false) => {
    if (id === quest.id) return
    sfx.move()
    setActiveId(id)
    if (scroll && window.matchMedia('(max-width: 1199px)').matches) {
      detail.current?.scrollIntoView({ behavior: motionOK ? 'smooth' : 'auto', block: 'start' })
    }
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
      e.preventDefault()
      const next = visible[(index + (e.key === 'ArrowDown' ? 1 : -1) + visible.length) % visible.length]
      pick(next.id)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  useEffect(() => {
    if (detail.current) gsap.fromTo(detail.current, { x: 24, opacity: 0 }, { x: 0, opacity: 1, duration: dur(0.35), ease: 'power3.out' })
  }, [quest.id])

  return (
    <div className="qp">
      <div className="filters" role="toolbar" aria-label="Filter by status">
        {FILTERS.map((f) => {
          const count = f === 'all' ? quests.length : quests.filter((q) => q.status === f).length
          if (!count) return null
          return (
            <button
              key={f}
              className={`filter ${filter === f ? 'is-active' : ''}`}
              aria-pressed={filter === f}
              onClick={() => {
                sfx.move()
                setFilter(f)
                const first = groups.flatMap((g) => quests.filter((q) => q.tier === g.tier && (f === 'all' || q.status === f)))[0]
                setActiveId(first.id)
              }}
            >
              {f === 'all' ? 'All' : statusLabel[f]}
              <span className="filter__count">{count}</span>
            </button>
          )
        })}
      </div>

      <div className="qp__grid">
        <div className="qp__list">
          {groups.map((g) => {
            const list = visible.filter((q) => q.tier === g.tier)
            if (!list.length) return null
            return (
              <section key={g.tier}>
                <h2 className="eyebrow">
                  {g.label} <span className="eyebrow__count">{list.length}</span>
                </h2>
                <ul>
                  {list.map((q) => (
                    <li key={q.id}>
                      <button
                        className={`qp__item ${q.id === quest.id ? 'is-active' : ''}`}
                        aria-current={q.id === quest.id ? 'true' : undefined}
                        onClick={() => pick(q.id, true)}
                      >
                        <span className="qp__item-title">
                          {q.title}
                          {q.award && <i className="qp__star" aria-label={q.award.title} />}
                        </span>
                        <span className={`tag tag--${q.status}`}>{statusLabel[q.status]}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}
        </div>

        <article className="qp__detail" ref={detail} aria-live="polite">
          <QuestDetail key={quest.id} quest={quest} />
        </article>
      </div>
    </div>
  )
}

function QuestDetail({ quest }: { quest: Quest }) {
  const [shot, setShot] = useState(0)
  return (
    <>
      <div className="qp__meta">
        <span className={`tag tag--${quest.status}`}>{statusLabel[quest.status]}</span>
        <span>{quest.tier === 'main' ? 'Main quest' : 'Side quest'}</span>
        {quest.year && <span>{quest.year}</span>}
      </div>
      <h2 className="qp__name">{quest.title}</h2>
      {quest.award && (
        <p className="qp__award">
          <i aria-hidden="true" />
          <strong>{quest.award.title}</strong>
          <span>{quest.award.detail}</span>
        </p>
      )}
      <p className="qp__summary">{quest.summary}</p>

      {quest.images ? (
        <div className="viewer">
          <img className="viewer__main" decoding="async" src={quest.images[shot]} alt={`${quest.title}, screenshot ${shot + 1} of ${quest.images.length}`} />
          <div className="viewer__thumbs">
            {quest.images.map((src, i) => (
              <button key={src} className={i === shot ? 'is-active' : ''} aria-label={`Screenshot ${i + 1}`} aria-pressed={i === shot} onClick={() => setShot(i)}>
                <img src={src} alt="" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="cover" aria-hidden="true">
          <span className="cover__title">{quest.title}</span>
          <span className="cover__note">Screenshots coming soon</span>
        </div>
      )}

      <div className="qp__facts">
        {quest.points && (
          <div>
            <h3 className="eyebrow">What it does</h3>
            <ul className="ticks">
              {quest.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        )}
        <div>
          {quest.team && (
            <>
              <h3 className="eyebrow">Team</h3>
              <p className="qp__team">{quest.team.join(' · ')}</p>
            </>
          )}
          <h3 className="eyebrow">Built with</h3>
          <p className="chips">
            {quest.stack.map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </p>
          {quest.links?.map((l) => (
            <a key={l.href} className="btn btn--gold" href={l.href} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </>
  )
}
