import { contacts, experience, profile, services } from '../../content/profile'
import { quests } from '../../content/projects'
import { characterCredit } from '../../content/character'

const main = quests.filter((q) => q.tier === 'main').length
const live = quests.filter((q) => q.status === 'live')

const stats = [
  { label: 'Class', value: 'Full-stack developer', note: 'Web and mobile' },
  { label: 'Guild', value: 'LSPU', note: `${profile.campus} · BS IT` },
  { label: 'Base', value: 'Laguna', note: 'Philippines' },
  { label: 'Level', value: profile.yearLevel, note: 'BS IT, until 2028' },
  { label: 'Quests', value: String(quests.length), note: `${main} main · ${quests.length - main} side` },
  { label: 'Live', value: String(live.length), note: live.map((q) => q.title).join(', ') },
]

const now = [
  { label: 'Studying', value: `${profile.degree}, ${profile.yearLevel} (${profile.school}, ${profile.campus})` },
  { label: 'Building', value: 'Loved-IT, a live marketplace (web, API, Android)' },
  { label: 'Latest win', value: 'Champion, CSS Department Expo 2026 (ReviewHub)' },
  { label: 'Personal label', value: `${profile.studio}, for my own projects` },
  { label: 'Time zone', value: profile.timezone },
]

export function ProfilePage() {
  const email = contacts.find((c) => c.label === 'Email')!
  const github = contacts.find((c) => c.label === 'GitHub')!

  return (
    <div className="pf">
      <section className="pf-card">
        <figure className="pf-photo">
          <img src={profile.photo} alt={profile.name} width={720} height={720} decoding="async" />
          <figcaption className="pill pill--live">
            <i aria-hidden="true" />
            {profile.statusShort}
          </figcaption>
        </figure>
        <div className="pf-intro">
          <p className="eyebrow">Player 01 · {profile.studio}</p>
          <h2 className="pf-name">{profile.name}</h2>
          <p className="pf-role">{profile.role}</p>
          <p className="pf-headline">{profile.headline}</p>
          <div className="actions">
            <a className="btn btn--gold" href={email.href}>
              Email me
            </a>
            <a className="btn" href={profile.resume} download="JayMark_DelValle_Resume.pdf">
              Resume (PDF)
            </a>
            <a className="btn" href={github.href} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </section>

      <section className="stat-grid" aria-label="At a glance">
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <span className="stat__label">{s.label}</span>
            <strong className="stat__value">{s.value}</strong>
            <span className="stat__note">{s.note}</span>
          </div>
        ))}
      </section>

      <section className="pf-about">
        <div>
          <h2 className="block-title">About</h2>
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="pf-side">
          <blockquote className="goal">
            <span className="eyebrow">Goal</span>
            <p>{profile.goal}</p>
          </blockquote>
          <dl className="kv">
            {now.map((n) => (
              <div key={n.label}>
                <dt>{n.label}</dt>
                <dd>{n.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section>
        <h2 className="block-title">Experience</h2>
        <div className="xp">
          {experience.map((x) => (
            <article key={x.org} className="xp__item">
              <div className="xp__head">
                <div>
                  <h3>{x.role}</h3>
                  <span className="xp__org">{x.org}</span>
                </div>
                <span className={`tag ${x.when.includes('Present') ? 'tag--live' : ''}`}>{x.when}</span>
              </div>
              <p>{x.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="block-title">What I do</h2>
        <div className="cards">
          {services.map((s, i) => (
            <article key={s.title} className="card">
              <span className="card__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <p className="chips">
                {s.tags.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </p>
            </article>
          ))}
        </div>
        {characterCredit && <p className="credit">{characterCredit}</p>}
      </section>
    </div>
  )
}
