import { education, experience, profile, schoolSkills, topSkills } from '../../content/profile'
import { ResumeViewer } from '../../components/ResumeViewer'

export function ResumePage() {
  return (
    <div className="rs">
      {/* Top row: viewer and summary stretch to the same height, so neither leaves a gap. */}
      <div className="rs__top">
        <div className="rs__doc">
          <ResumeViewer src={profile.resume} fileName="JayMark_DelValle_Resume.pdf" />
        </div>

        <aside className="rs__aside">
          <div className="panel">
            <h2 className="rs__name">{profile.name}</h2>
            <p className="rs__role">Web Developer · {profile.yearLevel} BS IT</p>
            <p className="rs__summary">
              {profile.yearLevel[0].toUpperCase() + profile.yearLevel.slice(1)} BS Information Technology student at {profile.school} ({profile.campus}),
              with a strong base in coding and growing skills in web development, AI and graphic design.
            </p>
            <div className="actions actions--stack">
              <a className="btn btn--gold" href={profile.resume} download="JayMark_DelValle_Resume.pdf">
                Download PDF
              </a>
              <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">
                Open in a new tab
              </a>
            </div>
          </div>

          <div className="panel rs__grow">
            <h2 className="eyebrow">Experience</h2>
            <ul className="rs-list">
              {experience.map((x) => (
                <li key={x.org}>
                  <span className="rs-list__year">{x.year}</span>
                  <div>
                    <strong>{x.role}</strong>
                    <span className="rs-list__org">{x.org}</span>
                    <span>{x.when}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <div className="rs__bottom">
        <div className="panel">
          <h2 className="eyebrow">Education</h2>
          <ul className="rs-list">
            {education.map((e) => (
              <li key={e.school}>
                <span className="rs-list__year">{e.years.slice(0, 4)}</span>
                <div>
                  <strong>{e.school}</strong>
                  <span>
                    {e.years} · {e.detail}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel">
          <h2 className="eyebrow">Skills on the resume</h2>
          <p className="chips">
            {[...new Set([...topSkills, ...schoolSkills])].map((s) => (
              <span key={s} className="chip chip--big">
                {s}
              </span>
            ))}
          </p>
        </div>
      </div>
    </div>
  )
}
