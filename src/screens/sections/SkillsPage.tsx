import { schoolSkills, skills, topSkills } from '../../content/profile'
import { quests } from '../../content/projects'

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

      <section className="sk__groups">
        {skills.map((g) => (
          <article key={g.group} className="sk__group">
            <header>
              <h2>{g.group}</h2>
              <span>{g.blurb}</span>
            </header>
            <ul>
              {g.items.map((it) => {
                const where = usedIn(it.match)
                return (
                  <li key={it.name}>
                    <span className="sk__name">{it.name}</span>
                    {where.length > 0 && <span className="sk__where">{where.map((q) => q.title).join(' · ')}</span>}
                  </li>
                )
              })}
            </ul>
          </article>
        ))}
      </section>
    </div>
  )
}
