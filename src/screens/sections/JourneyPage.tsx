import { awards, journey, profile } from '../../content/profile'
import { quests } from '../../content/projects'

// Group the timeline by year, newest first (the order in profile.ts).
const years = [...new Set(journey.map((j) => j.year))]

export function JourneyPage() {
  return (
    <div className="jr">
      <ol className="jr__timeline">
        {years.map((year) => (
          <li key={year} className="jr__year">
            <span className="jr__label">{year}</span>
            <ul>
              {journey
                .filter((j) => j.year === year)
                .map((j) => (
                  <li key={j.title} className={`jr__entry jr__entry--${j.kind.toLowerCase()}`}>
                    <span className="jr__kind">{j.kind}</span>
                    <h2>{j.title}</h2>
                    <p>{j.note}</p>
                  </li>
                ))}
            </ul>
          </li>
        ))}
      </ol>

      <aside className="jr__side">
        <div className="panel">
          <h2 className="eyebrow">At a glance</h2>
          <dl className="kv kv--tight">
            <div>
              <dt>Now</dt>
              <dd>
                {profile.yearLevel}, {profile.degree}
              </dd>
            </div>
            <div>
              <dt>Expected</dt>
              <dd>Graduating in 2028</dd>
            </div>
            <div>
              <dt>Projects</dt>
              <dd>{quests.length} built or in progress</dd>
            </div>
            <div>
              <dt>Live</dt>
              <dd>{quests.filter((q) => q.status === 'live').map((q) => q.title).join(', ')}</dd>
            </div>
            <div>
              <dt>School</dt>
              <dd>
                {profile.school}, {profile.campus}
              </dd>
            </div>
          </dl>
        </div>

        <div className="panel">
          <h2 className="eyebrow">Achievements</h2>
          <ul className="awards">
            {awards.map((a) => (
              <li key={a.title}>
                <span className="awards__medal" aria-hidden="true" />
                <div>
                  <strong>{a.title}</strong>
                  <span>
                    {a.where} · {a.year}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  )
}
