import { useEffect, useState } from 'react'
import { profile } from '../content/profile'
import { music } from '../content/music'
import { sfx } from '../lib/sfx'
import { bgm } from '../lib/music'

export function Hud({ showBack, onBack }: { showBack: boolean; onBack: () => void }) {
  const [muted, setMuted] = useState(sfx.isMuted())
  const [musicOff, setMusicOff] = useState(bgm.isMuted())
  const [playing, setPlaying] = useState(bgm.isStarted())

  useEffect(() => {
    const sync = () => {
      setMusicOff(bgm.isMuted())
      setPlaying(bgm.isStarted())
    }
    // The menu may have started the music in the same render, before this subscribed.
    sync()
    return bgm.subscribe(sync)
  }, [])

  return (
    <>
      <header className={`hud hud--top ${showBack ? 'hud--section' : ''}`}>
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
        <div className="hud__toggles">
          {bgm.available() && (
            <button className="hud__toggle" aria-pressed={!musicOff} onClick={() => bgm.setMuted(!musicOff)}>
              Music <span className="hud__toggle-state">{musicOff ? 'Off' : 'On'}</span>
            </button>
          )}
          <button
            className="hud__toggle"
            aria-pressed={!muted}
            onClick={() => {
              sfx.setMuted(!muted)
              setMuted(!muted)
            }}
          >
            Sound <span className="hud__toggle-state">{muted ? 'Off' : 'On'}</span>
          </button>
        </div>
      </header>
      <footer className="hud hud--bottom">
        {bgm.available() && playing && !musicOff ? (
          <p className="hud__track">
            <span className="hud__eq" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>
              {music.title} <em>· {music.artist}</em>
            </span>
          </p>
        ) : (
          <span />
        )}
        <div className="hud__keys" aria-hidden="true">
          {showBack ? (
            <span>
              <span className="key">←</span>
              <span className="key">→</span> Pages
            </span>
          ) : (
            <>
              <span>
                <span className="key">↑</span>
                <span className="key">↓</span> Move
              </span>
              <span>
                <span className="key">Enter</span> Select
              </span>
            </>
          )}
          <span>
            <span className="key">Esc</span> Back
          </span>
        </div>
      </footer>
    </>
  )
}
