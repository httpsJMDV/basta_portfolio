import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { schoolSkills, skills, topSkills } from '../../content/profile'
import { quests } from '../../content/projects'
import { sfx } from '../../lib/sfx'
import { dur } from '../../lib/motion'

// Which projects used each skill (matched against the stacks in projects.ts).
const usedIn = (match?: string[]) => (match ? quests.filter((q) => q.stack.some((s) => match.includes(s))) : [])

// Most-used technologies, counted straight from the project stacks.
const counts = new Map<string, number>()
quests.forEach((q) => q.stack.forEach((s) => counts.set(s, (counts.get(s) ?? 0) + 1)))
const top = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6)
const max = top[0][1]

const totalTools = skills.reduce((n, g) => n + g.items.length, 0)

export function SkillsPage() {
  return (
    <div className="sk">
      <section className="sk__focus">
        <div className="panel panel--ink">
          <h2 className="eyebrow">Main focus</h2>
          <ol className="focus">
            {topSkills.map((s, i) => (
              <li key={s}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
        <div className="panel">
          <h2 className="eyebrow">Built up at LSPU</h2>
          <p className="chips">
            {schoolSkills.map((s) => (
              <span key={s} className="chip chip--big">
                {s}
              </span>
            ))}
          </p>
        </div>
      </section>

      <section className="sk__top">
        <div className="stat-grid stat-grid--3">
          <div className="stat">
            <span className="stat__label">Areas</span>
            <strong className="stat__value">{skills.length}</strong>
            <span className="stat__note">From design to databases</span>
          </div>
          <div className="stat">
            <span className="stat__label">Tools</span>
            <strong className="stat__value">{totalTools}</strong>
            <span className="stat__note">Listed below</span>
          </div>
          <div className="stat">
            <span className="stat__label">Projects</span>
            <strong className="stat__value">{quests.length}</strong>
            <span className="stat__note">Where they were used</span>
          </div>
        </div>

        <div className="usage">
          <h2 className="eyebrow">Most used, by number of projects</h2>
          <ul>
            {top.map(([name, n]) => (
              <li key={name}>
                <span className="usage__name">{name}</span>
                <span className="usage__bar">
                  <span style={{ width: `${(n / max) * 100}%` }} />
                </span>
                <span className="usage__n">
                  {n} {n === 1 ? 'project' : 'projects'}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <AbilityMenu />
    </div>
  )
}

const PIPS = 5

/** Game-style ability menu: skill areas on the left, that area's skills as tiles on the right. */
function AbilityMenu() {
  const [active, setActive] = useState(0)
  const tiles = useRef<HTMLDivElement>(null)
  const group = skills[active]
  const groupProjects = new Set(group.items.flatMap((it) => usedIn(it.match).map((q) => q.id))).size

  const pick = (i: number) => {
    const next = (i + skills.length) % skills.length
    if (next === active) return
    sfx.move()
    setActive(next)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
      e.preventDefault()
      pick(active + (e.key === 'ArrowDown' ? 1 : -1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  useEffect(() => {
    if (!tiles.current) return
    gsap.fromTo(
      tiles.current.children,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: dur(0.35), stagger: 0.04, ease: 'power3.out', overwrite: true },
    )
  }, [active])

  return (
    <section className="ab">
      <div className="ab__cats" role="tablist" aria-label="Skill areas">
        <h2 className="eyebrow">Abilities</h2>
        {skills.map((g, i) => (
          <button
            key={g.group}
            role="tab"
            aria-selected={i === active}
            className={`ab__cat ${i === active ? 'is-active' : ''}`}
            onClick={() => pick(i)}
          >
            <span className="ab__cat-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="ab__cat-name">{g.group}</span>
            <span className="ab__cat-count">{g.items.length}</span>
          </button>
        ))}
      </div>

      <div className="ab__panel" role="tabpanel" aria-label={group.group}>
        <header className="ab__head">
          <div>
            <h2>{group.group}</h2>
            <p>{group.blurb}</p>
          </div>
          <span className="ab__meta">
            {group.items.length} skills{groupProjects > 0 && ` · used across ${groupProjects} ${groupProjects === 1 ? 'project' : 'projects'}`}
          </span>
        </header>

        <div className="ab__tiles" ref={tiles}>
          {group.items.map((it) => {
            const where = usedIn(it.match)
            return (
              <article key={it.name} className="ab__tile">
                <div className="ab__tile-top">
                  <h3>{it.name}</h3>
                  <span className="pips" title={`Used in ${where.length} ${where.length === 1 ? 'project' : 'projects'}`} aria-hidden="true">
                    {Array.from({ length: PIPS }, (_, k) => (
                      <i key={k} className={k < where.length ? 'is-on' : ''} />
                    ))}
                  </span>
                </div>
                {where.length > 0 ? (
                  <>
                    <span className="ab__count">
                      Used in {where.length} {where.length === 1 ? 'project' : 'projects'}
                    </span>
                    <p className="ab__where">
                      {where.map((q) => (
                        <span key={q.id}>{q.title}</span>
                      ))}
                    </p>
                  </>
                ) : (
                  <span className="ab__count ab__count--core">Core skill</span>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
