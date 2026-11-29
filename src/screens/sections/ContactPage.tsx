import { useState } from 'react'
import { contacts, profile, services } from '../../content/profile'

export function ContactPage() {
  const email = contacts.find((c) => c.label === 'Email')!
  const [copied, setCopied] = useState(false)

  return (
    <div className="ct">
      <section className="ct__hero">
        <p className="ct__big">Let's build something.</p>
        <p className="ct__text">
          I'm open to opportunities and collaborations. Whether you have a project in mind or just want to connect, send me a message and
          tell me what you're working on.
        </p>
        <div className="actions">
          <a className="btn btn--gold" href={email.href}>
            Email me
          </a>
          <button
            className="btn"
            onClick={() => {
              void navigator.clipboard?.writeText(email.value).then(() => {
                setCopied(true)
                setTimeout(() => setCopied(false), 1800)
              })
            }}
          >
            {copied ? 'Copied' : 'Copy email address'}
          </button>
        </div>
      </section>

      <section className="ct__cards">
        {contacts.map((c) => (
          <a key={c.label} className="ct__card" href={c.href} target={c.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
            <span className="eyebrow">{c.label}</span>
            <strong>{c.value}</strong>
            <span className="ct__note">{c.note}</span>
            <span className="ct__arrow" aria-hidden="true" />
          </a>
        ))}
        <a className="ct__card ct__card--wide" href={profile.resume} download="JayMark_DelValle_Resume.pdf">
          <span className="eyebrow">Resume</span>
          <strong>Download the PDF</strong>
          <span className="ct__note">Education, skills and projects</span>
          <span className="ct__arrow" aria-hidden="true" />
        </a>
      </section>

      <section className="ct__info">
        <dl className="kv">
          <div>
            <dt>Based in</dt>
            <dd>{profile.location}</dd>
          </div>
          <div>
            <dt>Time zone</dt>
            <dd>{profile.timezone}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{profile.status}</dd>
          </div>
          <div>
            <dt>Work setup</dt>
            <dd>{profile.workSetup}</dd>
          </div>
        </dl>
        <div>
          <h2 className="eyebrow">I can help with</h2>
          <p className="chips">
            {services.map((s) => (
              <span key={s.title} className="chip chip--big">
                {s.title}
              </span>
            ))}
          </p>
        </div>
      </section>
    </div>
  )
}
