import { awards, journey, profile } from '../../content/profile'
import { quests } from '../../content/projects'

// Group the timeline by year, newest first (the order in profile.ts).
const years = [...new Set(journey.map((j) => j.year))]
const kinds = ['Milestone', 'Work', 'Project', 'Education'] as const

export function JourneyPage() {
  return (
    <div className="jr">
      <div className="jr__main">
        <ul className="tl-legend" aria-label="Legend">
          {kinds.map((k) => (
            <li key={k} className={`tl-legend__item tl--${k.toLowerCase()}`}>
              <i aria-hidden="true" />
              {k}
            </li>
          ))}
        </ul>

        <ol className="tl">
          {years.map((year) => (
            <li key={year} className="tl__year">
              <div className="tl__marker">
                <span>{year}</span>
              </div>
              <ul className="tl__entries">
                {journey
                  .filter((j) => j.year === year)
                  .map((j) => (
                    <li key={j.title} className={`tl__entry tl--${j.kind.toLowerCase()}`}>
                      <i className="tl__node" aria-hidden="true" />
                      <div className="tl__body">
                        <span className="tl__kind">{j.kind}</span>
                        <h2>{j.title}</h2>
                        <p>{j.note}</p>
                      </div>
                    </li>
                  ))}
              </ul>
            </li>
          ))}
          <li className="tl__start" aria-hidden="true">
            <span>Start</span>
          </li>
        </ol>
      </div>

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
          <ul className="trophies">
            {awards.map((a) => (
              <li key={a.title} className="trophy">
                <span className="trophy__year">{a.year}</span>
                <div className="trophy__text">
                  <strong>{a.title}</strong>
                  <span>{a.where}</span>
                </div>
                <i className="trophy__star" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  )
}
