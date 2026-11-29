import { useState } from 'react'
import { profile } from '../content/profile'
import { sfx } from '../lib/sfx'

export function Hud({ showBack, onBack }: { showBack: boolean; onBack: () => void }) {
  const [muted, setMuted] = useState(sfx.isMuted())

  return (
    <>
      <header className="hud hud--top">
        {showBack ? (
          <button className="hud__back" onClick={onBack}>
            <span className="key">Esc</span> Back
          </button>
        ) : (
          <div className="hud__id">
            <strong>{profile.name}</strong>
            <span>{profile.role}</span>
          </div>
        )}
        <button
          className="hud__sound"
          aria-pressed={!muted}
          onClick={() => {
            sfx.setMuted(!muted)
            setMuted(!muted)
          }}
        >
          Sound <span className="hud__sound-state">{muted ? 'Off' : 'On'}</span>
        </button>
      </header>
      <footer className="hud hud--bottom" aria-hidden="true">
        <span><span className="key">↑</span><span className="key">↓</span> Move</span>
        <span><span className="key">Enter</span> Select</span>
        <span><span className="key">Esc</span> Back</span>
      </footer>
    </>
  )
}
