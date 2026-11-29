import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import type { SectionId } from './content/menu'
import { TitleScreen } from './screens/TitleScreen'
import { MenuScreen } from './screens/MenuScreen'
import { SectionScreen } from './screens/SectionScreen'
import { Hud } from './components/Hud'
import { sfx } from './lib/sfx'
import { motionOK } from './lib/motion'

type Screen = 'title' | 'menu' | SectionId

export default function App() {
  const [screen, setScreen] = useState<Screen>('title')
  const [lastSection, setLastSection] = useState<SectionId | null>(null)
  const wipe = useRef<HTMLDivElement>(null)
  const busy = useRef(false)
  const pending = useRef<Screen | null>(null)

  // Swap screens. The last opened page is saved in the same update (not on the key press),
  // so the page being left doesn't redraw itself right as the sweep starts.
  const show = useCallback((next: Screen) => {
    setScreen(next)
    if (next !== 'title' && next !== 'menu') setLastSection(next)
  }, [])

  // Gold sweep that covers the screen, swaps it, then uncovers it.
  // A request made mid-sweep (a quick click on the menu) runs right after it.
  const go = useCallback(function run(next: Screen) {
    if (busy.current) {
      pending.current = next
      return
    }
    if (!motionOK || !wipe.current) {
      show(next)
      return
    }
    busy.current = true
    const tl = gsap.timeline({
      onComplete: () => {
        busy.current = false
        const queued = pending.current
        pending.current = null
        if (queued) run(queued)
      },
    })
    tl.set(wipe.current, { display: 'block', xPercent: -130 })
      .to(wipe.current, { xPercent: 0, duration: 0.34, ease: 'power3.in' })
      .add(() => {
        show(next)
        // Stay covered until the new screen has been built and drawn once. Building it is the
        // heavy moment; done behind the sweep, the reveal that follows runs smoothly.
        tl.pause()
        requestAnimationFrame(() => requestAnimationFrame(() => tl.resume()))
      })
      .to(wipe.current, { xPercent: 130, duration: 0.46, ease: 'power3.out' }, '+=0.04')
      .set(wipe.current, { display: 'none' })
  }, [show])

  const start = useCallback(() => {
    if (busy.current) return
    sfx.start()
    go('menu')
  }, [go])

  // The menu plays its own select sound and animation before calling this.
  const open = useCallback(
    (id: SectionId) => go(id),
    [go],
  )

  // Tabs / left-right arrows on a section page.
  const navigate = useCallback(
    (id: SectionId) => {
      if (busy.current) return
      sfx.move()
      go(id)
    },
    [go],
  )

  const back = useCallback(() => {
    if (busy.current) return
    sfx.back()
    go(screen === 'menu' ? 'title' : 'menu')
  }, [go, screen])

  useEffect(() => {
    if (screen === 'title') return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Backspace') {
        e.preventDefault()
        back()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [screen, back])

  return (
    <div className="app">
      {screen === 'title' && <TitleScreen onStart={start} />}
      {screen === 'menu' && <MenuScreen initial={lastSection} onSelect={open} />}
      {screen !== 'title' && screen !== 'menu' && <SectionScreen key={screen} id={screen} onNavigate={navigate} />}
      {screen !== 'title' && <Hud showBack={screen !== 'menu'} onBack={back} />}
      <div className="wipe" ref={wipe} aria-hidden="true">
        <span className="wipe__ink" />
      </div>
    </div>
  )
}
