import { menu, type SectionId } from '../content/menu'
import { awards, contacts, education, experience, journey, profile, skills, topSkills } from '../content/profile'
import { quests } from '../content/projects'

// Most-used technologies, counted from the project stacks.
const usage = new Map<string, number>()
quests.forEach((q) => q.stack.forEach((s) => usage.set(s, (usage.get(s) ?? 0) + 1)))
const topTech = [...usage.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3)

const skillCount = skills.reduce((n, g) => n + g.items.length, 0)
const live = quests.filter((q) => q.status === 'live')
const inProgress = quests.filter((q) => q.status === 'in-progress').length
const mainQuests = quests.filter((q) => q.tier === 'main')
const firstYear = journey[journey.length - 1].year
const latest = journey[0]
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`

type Info = { big: string; bigLabel: string; rows: [string, string][]; chips?: string[] }

const INFO: Record<SectionId, Info> = {
  profile: {
    big: String(parseInt(profile.yearLevel, 10) || ''),
    bigLabel: `Year · ${profile.degree}`,
    rows: [
      ['School', `LSPU, ${profile.campus}`],
      ['Based in', profile.location],
      ['Label', profile.studio],
      ['Status', profile.statusShort],
    ],
  },
  quests: {
    big: String(quests.length),
    bigLabel: 'Quests on file',
    rows: [
      ['Main', String(mainQuests.length)],
      ['Side', String(quests.length - mainQuests.length)],
      ['Live', live.map((q) => q.title).join(', ')],
      ['In progress', String(inProgress)],
    ],
    chips: mainQuests.map((q) => q.title),
  },
  skills: {
    big: String(skillCount),
    bigLabel: `Skills in ${skills.length} areas`,
    rows: topTech.map(([name, n]) => [name, plural(n, 'project')]),
    chips: topSkills.slice(0, 3),
  },
  journey: {
    big: `${firstYear.slice(2)}–${latest.year.slice(2)}`,
    bigLabel: `${firstYear} to ${latest.year}`,
    rows: [
      ['Latest', latest.title],
      ['Started IT', profile.since],
      ['Graduating', '2028'],
      ['Awards', String(awards.length)],
    ],
  },
  resume: {
    big: '3',
    bigLabel: 'Pages · PDF',
    rows: [
      ['Experience', plural(experience.length, 'role')],
      ['Education', plural(education.length, 'school')],
      ['Focus', topSkills[0]],
      ['Read', 'Online or download'],
    ],
  },
  contact: {
    big: String(contacts.length),
    bigLabel: 'Ways to reach me',
    rows: contacts.map((c) => [c.label, c.value.replace(/^(github\.com|facebook\.com)\//, '')]),
  },
}

/**
 * Details for the highlighted menu item, laid out as open callouts (no box): a giant outlined
 * number behind, a slanted title tag, a big stat, and fact rows that slide in one by one.
 */
export function MenuInfo({ id }: { id: SectionId }) {
  const index = menu.findIndex((m) => m.id === id)
  const info = INFO[id]
  const num = String(index + 1).padStart(2, '0')
  // Each row/chip gets its place in the stagger via --i.
  let i = 0
  const step = () => ({ '--i': i++ }) as React.CSSProperties

  return (
    <aside className="mi" key={id} aria-live="polite">
      <span className="mi__ghost" aria-hidden="true">
        {num}
      </span>

      <p className="mi__tag" style={step()}>
        <span>
          {num} / {String(menu.length).padStart(2, '0')}
        </span>
        {menu[index].label}
      </p>

      <div className="mi__big" style={step()}>
        <strong>{info.big}</strong>
        <span>{info.bigLabel}</span>
      </div>

      <dl className="mi__rows">
        {info.rows.map(([k, v]) => (
          <div key={k} className="mi__row" style={step()}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>

      {info.chips && (
        <p className="mi__chips">
          {info.chips.map((c) => (
            <span key={c} style={step()}>
              {c}
            </span>
          ))}
        </p>
      )}

      <p className="mi__hint" style={step()}>
        <i aria-hidden="true" />
        <span className="key">Enter</span> to open {menu[index].label}
      </p>
    </aside>
  )
}
