import { education, experience, profile, schoolSkills, topSkills } from '../../content/profile'

export function ResumePage() {
  return (
    <div className="rs">
      <div className="rs__doc">
        <div className="rs__bar">
          <span className="eyebrow">JayMark_DelValle_Resume.pdf</span>
          <span className="rs__meta">PDF · 3 pages</span>
        </div>
        <iframe className="rs__frame" src={`${profile.resume}#view=FitH`} title="Resume preview" loading="lazy" />
        <p className="rs__mobile">The preview works best on a computer. Use the buttons to open or save the PDF.</p>
      </div>

      <aside className="rs__side">
        <div className="panel">
          <h2 className="rs__name">{profile.name}</h2>
          <p className="rs__role">Web Developer · {profile.yearLevel} BS IT</p>
          <p className="rs__summary">
            {profile.yearLevel[0].toUpperCase() + profile.yearLevel.slice(1)} BS Information Technology student at {profile.school} ({profile.campus}), with a
            strong base in coding and growing skills in web development, AI and graphic design.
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

        <div className="panel">
          <h2 className="eyebrow">Experience</h2>
          <ul className="edu">
            {experience.map((x) => (
              <li key={x.org}>
                <span className="edu__year">{x.year}</span>
                <div>
                  <strong>
                    {x.role}, {x.org}
                  </strong>
                  <span>{x.when}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel">
          <h2 className="eyebrow">Education</h2>
          <ul className="edu">
            {education.map((e) => (
              <li key={e.school}>
                <span className="edu__year">{e.years.slice(0, 4)}</span>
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
          <h2 className="eyebrow">Skills</h2>
          <p className="chips">
            {[...new Set([...topSkills, ...schoolSkills])].map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </p>
        </div>
      </aside>
    </div>
  )
}
