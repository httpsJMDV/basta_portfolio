import { useState } from 'react'
import { contacts, profile, services } from '../../content/profile'

export function ContactPage() {
  const email = contacts.find((c) => c.label === 'Email')!
  const [copied, setCopied] = useState(false)

  const channels = [
    ...contacts.map((c) => ({ ...c, download: false })),
    { label: 'Resume', value: 'Download the PDF', href: profile.resume, note: 'Education, skills and projects', download: true },
  ]

  return (
    <div className="cx">
      <section className="cx__hero">
        <span className="cx__status">
          <i aria-hidden="true" />
          {profile.status}
        </span>
        <p className="cx__big">
          Let's build
          <br />
          <span>something.</span>
        </p>
        <p className="cx__text">
          Whether you have a project in mind or just want to connect, send me a message and tell me what you're working on.
        </p>

        <div className="cx__cta">
          <a className="cx__mail" href={email.href}>
            <span className="cx__mail-label">Email me</span>
            <span className="cx__mail-value">{email.value}</span>
            <i aria-hidden="true" />
          </a>
          <button
            className="cx__copy"
            onClick={() => {
              void navigator.clipboard?.writeText(email.value).then(() => {
                setCopied(true)
                setTimeout(() => setCopied(false), 1800)
              })
            }}
          >
            {copied ? 'Copied' : 'Copy address'}
          </button>
        </div>

        <dl className="cx__facts">
          <div>
            <dt>Based in</dt>
            <dd>{profile.location}</dd>
          </div>
          <div>
            <dt>Time zone</dt>
            <dd>{profile.timezone}</dd>
          </div>
          <div>
            <dt>Work setup</dt>
            <dd>{profile.workSetup}</dd>
          </div>
        </dl>

        <div className="cx__help">
          <span className="eyebrow">I can help with</span>
          <p className="chips">
            {services.map((s) => (
              <span key={s.title} className="chip chip--big">
                {s.title}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* Channels, styled like the main menu: number, big label, value, arrow. */}
      <nav className="cx__channels" aria-label="Contact channels">
        <span className="eyebrow">Channels</span>
        <ul>
          {channels.map((c, i) => (
            <li key={c.label}>
              <a
                className="cx__row"
                href={c.href}
                target={c.href.startsWith('mailto:') || c.download ? undefined : '_blank'}
                rel="noreferrer"
                download={c.download ? 'JayMark_DelValle_Resume.pdf' : undefined}
              >
                <span className="cx__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="cx__label">{c.label}</span>
                <span className="cx__value">
                  {c.value}
                  <small>{c.note}</small>
                </span>
                <i className="cx__arrow" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
