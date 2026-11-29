// Background music player (one shared <audio>). Started by the main menu, never before it.
import { music } from '../content/music'

const VOLUME = 0.4
let audio: HTMLAudioElement | null = null
let started = false
let muted = localStorage.getItem('jmdv-music-muted') === '1'
const listeners = new Set<() => void>()

function element() {
  if (!audio && music.src) {
    audio = new Audio(music.src)
    audio.loop = true
    audio.preload = 'auto'
    audio.volume = 0
    audio.hidden = true
    document.body.appendChild(audio)
    // Pause while the tab is hidden, pick up again when it's back.
    document.addEventListener('visibilitychange', () => {
      if (!audio || !started || muted) return
      if (document.hidden) audio.pause()
      else void audio.play().catch(() => {})
    })
  }
  return audio
}

let fadeId = 0

function fadeTo(target: number, ms: number) {
  const a = element()
  if (!a) return
  const id = ++fadeId // a newer fade cancels this one
  const from = a.volume
  const t0 = performance.now()
  const step = (now: number) => {
    if (id !== fadeId) return
    // rAF's timestamp can be a hair earlier than t0, so clamp k (a negative volume throws and kills the fade).
    const k = Math.max(0, Math.min(1, (now - t0) / ms))
    a.volume = Math.max(0, Math.min(1, from + (target - from) * k))
    if (k < 1) requestAnimationFrame(step)
    else if (target === 0) a.pause()
  }
  requestAnimationFrame(step)
}

export const bgm = {
  available: () => !!music.src,
  /** Called when the main menu has loaded. Does nothing on later calls. */
  start() {
    if (started) return
    started = true
    listeners.forEach((fn) => fn())
    const a = element()
    if (!a || muted) return
    // On a slow connection play() resolves late; skip the fade-in if the visitor muted it meanwhile.
    void a.play().then(() => !muted && fadeTo(VOLUME, 1600)).catch(() => {})
  },
  isMuted: () => muted,
  setMuted(value: boolean) {
    muted = value
    localStorage.setItem('jmdv-music-muted', value ? '1' : '0')
    const a = element()
    if (a && started) {
      if (value) fadeTo(0, 400)
      else void a.play().then(() => !muted && fadeTo(VOLUME, 800)).catch(() => {})
    }
    listeners.forEach((fn) => fn())
  },
  isStarted: () => started,
  subscribe(fn: () => void) {
    listeners.add(fn)
    return () => void listeners.delete(fn)
  },
}
