// Restrained Web Audio synthesizer for synchronized tactile UI clicks (opt-in)

let sharedCtx: AudioContext | null = null

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!sharedCtx) {
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtor) return null
    sharedCtx = new AudioCtor()
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {
      // Ignore autoplay gesture restrictions
    })
  }
  return sharedCtx
}

export type ViceToneKind = 'lens' | 'inspect' | 'scan' | 'signal'

export function playViceClickTone(kind: ViceToneKind = 'lens'): void {
  const ctx = getAudioContext()
  if (!ctx) return

  const now = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  // Distinct, understated AAA UI frequencies (no harsh buzzes or loud beeps)
  const baseFreq =
    kind === 'inspect' ? 540 : kind === 'scan' ? 460 : kind === 'signal' ? 620 : 390
  const endFreq = kind === 'signal' ? 780 : kind === 'inspect' ? 680 : baseFreq * 1.15

  osc.type = 'sine'
  osc.frequency.setValueAtTime(baseFreq, now)
  osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.055)

  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(0.045, now + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085)

  osc.connect(gain)
  gain.connect(ctx.destination)

  osc.start(now)
  osc.stop(now + 0.095)
}
