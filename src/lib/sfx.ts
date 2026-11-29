// Small menu sounds made in the browser (no audio files to download).
// Browsers only allow sound after the visitor clicks or presses a key,
// so the title screen's "press any key" is what wakes the audio up.

let ctx: AudioContext | null = null
let muted = localStorage.getItem('jmdv-muted') === '1'

function audio() {
  if (!ctx) ctx = new AudioContext()
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

function tone(freq: number, start: number, length: number, type: OscillatorType, volume: number, slideTo?: number) {
  if (muted) return
  const a = audio()
  const t = a.currentTime + start
  const osc = a.createOscillator()
  const gain = a.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t)
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + length)
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(volume, t + 0.006)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length)
  osc.connect(gain).connect(a.destination)
  osc.start(t)
  osc.stop(t + length + 0.02)
}

export const sfx = {
  move: () => tone(1320, 0, 0.045, 'square', 0.025),
  select: () => {
    tone(880, 0, 0.09, 'triangle', 0.09)
    tone(1320, 0.07, 0.16, 'triangle', 0.08)
  },
  back: () => tone(520, 0, 0.14, 'triangle', 0.08, 300),
  start: () => {
    tone(660, 0, 0.1, 'triangle', 0.08)
    tone(990, 0.08, 0.1, 'triangle', 0.08)
    tone(1320, 0.16, 0.28, 'triangle', 0.07)
  },
  isMuted: () => muted,
  setMuted: (value: boolean) => {
    muted = value
    localStorage.setItem('jmdv-muted', value ? '1' : '0')
  },
}
