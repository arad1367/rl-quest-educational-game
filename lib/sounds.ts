let audioCtx: AudioContext | null = null

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
  }
  return audioCtx
}

function tone(freq: number, dur: number, type: OscillatorType = 'square', vol = 0.2, delay = 0) {
  try {
    const ctx = getCtx()
    if (!ctx) return
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.type = type
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay)
    gain.gain.setValueAtTime(0, ctx.currentTime + delay)
    gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + delay + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + dur)
    osc.start(ctx.currentTime + delay)
    osc.stop(ctx.currentTime + delay + dur + 0.05)
  } catch {
    // Ignore audio errors (autoplay policy, etc.)
  }
}

export function playCorrect() {
  tone(523, 0.08, 'square', 0.18)
  tone(659, 0.08, 'square', 0.18, 0.08)
  tone(784, 0.12, 'square', 0.18, 0.16)
}

export function playWrong() {
  tone(250, 0.08, 'sawtooth', 0.22)
  tone(210, 0.1, 'sawtooth', 0.22, 0.09)
  tone(170, 0.2, 'sawtooth', 0.22, 0.18)
}

export function playCombo() {
  ;[523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.1, 'square', 0.15, i * 0.07))
}

export function playWin() {
  ;[523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone(f, 0.18, 'square', 0.2, i * 0.09))
}

export function playGameOver() {
  ;[440, 370, 311, 262, 220].forEach((f, i) => tone(f, 0.15, 'sawtooth', 0.25, i * 0.13))
}

export function playTick() {
  tone(880, 0.04, 'square', 0.08)
}

export function playPowerUp() {
  ;[440, 554, 659, 880].forEach((f, i) => tone(f, 0.08, 'square', 0.15, i * 0.06))
}

export function playShield() {
  tone(330, 0.15, 'sine', 0.2)
  tone(440, 0.15, 'sine', 0.2, 0.12)
}
