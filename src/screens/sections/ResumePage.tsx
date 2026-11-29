import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { education, experience, profile, schoolSkills, topSkills } from '../../content/profile'
import { ResumeViewer } from '../../components/ResumeViewer'
import { sfx } from '../../lib/sfx'
import { dur } from '../../lib/motion'

const TABS = ['Experience', 'Education', 'Skills'] as const
type Tab = (typeof TABS)[number]

export function ResumePage() {
  const [tab, setTab] = useState<Tab>('Experience')
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!panel.current) return
    gsap.fromTo(panel.current.children, { x: 18, opacity: 0 }, { x: 0, opacity: 1, duration: dur(0.35), stagger: 0.05, ease: 'power3.out' })
  }, [tab])

  return (
    <div className="rv">
      <div className="rv__viewer">
        <ResumeViewer src={profile.resume} fileName="JayMark_DelValle_Resume.pdf" />
      </div>

      <aside className="rv__side">
        {/* ID card: who this resume belongs to, and the two things you can do with it. */}
        <div className="rv__id">
          <span className="rv__eyebrow">
            <i aria-hidden="true" />
            Resume
          </span>
          <h2 className="rv__name">{profile.name}</h2>
          <p className="rv__role">Web Developer · {profile.yearLevel} BS IT</p>
          <p className="rv__summary">
            BS Information Technology student at {profile.school} ({profile.campus}), with a strong base in coding and growing skills in web
            development, AI and graphic design.
          </p>
          <div className="rv__actions">
            <a className="rv__btn rv__btn--primary" href={profile.resume} download="JayMark_DelValle_Resume.pdf">
              <span>Download PDF</span>
              <i aria-hidden="true" />
            </a>
            <a className="rv__btn" href={profile.resume} target="_blank" rel="noreferrer">
              <span>Open in a new tab</span>
              <i aria-hidden="true" />
            </a>
          </div>
          <p className="rv__meta">PDF · read it here or keep a copy</p>
        </div>

        {/* The short version, one topic at a time. */}
        <div className="rv__tabs">
          <div className="rv__tablist" role="tablist" aria-label="Resume sections">
            {TABS.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                className={`rv__tab ${tab === t ? 'is-active' : ''}`}
                onClick={() => {
                  if (t === tab) return
                  sfx.move()
                  setTab(t)
                }}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="rv__panel" role="tabpanel" aria-label={tab} ref={panel}>
            {tab === 'Experience' &&
              experience.map((x) => (
                <article key={x.org} className="rv__item">
                  <span className="rv__year">{x.year}</span>
                  <div>
                    <h3>{x.role}</h3>
                    <span className="rv__org">{x.org}</span>
                    <p>{x.text}</p>
                    <span className="rv__when">{x.when}</span>
                  </div>
                </article>
              ))}

            {tab === 'Education' &&
              education.map((e) => (
                <article key={e.school} className="rv__item">
                  <span className="rv__year">{e.years.slice(0, 4)}</span>
                  <div>
                    <h3>{e.school}</h3>
                    <p>{e.detail}</p>
                    <span className="rv__when">{e.years}</span>
                  </div>
                </article>
              ))}

            {tab === 'Skills' && (
              <>
                <div className="rv__skillset">
                  <span className="rv__org">Main focus</span>
                  <p className="chips">
                    {topSkills.map((s) => (
                      <span key={s} className="chip chip--gold">
                        {s}
                      </span>
                    ))}
                  </p>
                </div>
                <div className="rv__skillset">
                  <span className="rv__org">Built up at LSPU</span>
                  <p className="chips">
                    {schoolSkills.map((s) => (
                      <span key={s} className="chip chip--big">
                        {s}
                      </span>
                    ))}
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </aside>
    </div>
  )
}
