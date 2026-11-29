import { journey, profile, skills } from '../../content/profile'

const education = journey.filter((j) => j.kind === 'Education')
const design = skills.find((g) => g.group === 'Design')!.items.map((i) => i.name)
const core = ['React', 'TypeScript', 'Laravel (PHP)', 'Flutter (Dart)', 'MySQL', 'Git & GitHub']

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
          <p className="rs__role">Web Developer · IT Student</p>
          <p className="rs__summary">
            Information Technology student with a strong base in coding and growing skills in web development and graphic design.
            Builds user-focused apps through school and personal projects.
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
          <h2 className="eyebrow">Education</h2>
          <ul className="edu">
            {education.map((e) => (
              <li key={e.title}>
                <span className="edu__year">{e.year}</span>
                <div>
                  <strong>{e.title.replace('Started IT at LSPU', profile.school)}</strong>
                  <span>{e.note}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel">
          <h2 className="eyebrow">Core skills</h2>
          <p className="chips">
            {[...core, ...design].map((s) => (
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
