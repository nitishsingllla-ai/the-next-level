import { useSyncExternalStore } from 'react'
import {
  AMBIENCE_PATHS,
  AUDIO_PREFS_STORAGE_KEY,
  type AmbienceId,
  DEFAULT_AUDIO_PREFS,
  SFX_PATHS,
  type SfxId,
  VICE_FM_TRACKS,
  type ViceFmPreferences,
} from './viceFmCatalog'

export type PlaybackStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'blocked' | 'error'

export interface ViceFmSnapshot {
  activated: boolean
  contextState: AudioContextState | 'uninitialized'
  status: PlaybackStatus
  trackIndex: number
  trackTitle: string
  trackStyle: string
  currentTime: number
  duration: number
  loadingStatus: 'idle' | 'loading' | 'ready' | 'error'
  activeAmbience: AmbienceId | null
  activeChannels: number
  analyserSignal: number
  lastError: string | null
  facultySilenced: boolean
  prefs: ViceFmPreferences
}

type StateListener = () => void

const MAX_CONCURRENT_SFX = 8
const SFX_COOLDOWNS_MS: Partial<Record<SfxId, number>> = {
  'hover-tick': 80,
  'click-confirm': 45,
  'nav-whoosh': 220,
  'project-select': 180,
  'world-transform': 350,
  'pr-scan': 180,
  'map-nav': 160,
  'phone-open': 220,
  'theme-shift': 280,
  'vice-lens': 950,
  achievement: 1200,
  'merged-pr': 600,
  'intro-sequence': 1000,
}

const TRANSITION_SFX = new Set<SfxId>([
  'nav-whoosh',
  'world-transform',
  'theme-shift',
  'achievement',
  'intro-sequence',
])

function readPrefs(): ViceFmPreferences {
  if (typeof window === 'undefined') return { ...DEFAULT_AUDIO_PREFS }
  try {
    const raw = window.localStorage.getItem(AUDIO_PREFS_STORAGE_KEY)
    if (!raw) return { ...DEFAULT_AUDIO_PREFS }
    const parsed = JSON.parse(raw) as Partial<ViceFmPreferences>
    return {
      ...DEFAULT_AUDIO_PREFS,
      ...parsed,
      trackIndex: Math.max(0, Math.min(VICE_FM_TRACKS.length - 1, parsed.trackIndex ?? 0)),
    }
  } catch {
    return { ...DEFAULT_AUDIO_PREFS }
  }
}

class ViceFmAudioEngine {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private musicGain: GainNode | null = null
  private trackGain: GainNode | null = null
  private ambienceGain: GainNode | null = null
  private sfxGain: GainNode | null = null
  private transitionsGain: GainNode | null = null
  private analyser: AnalyserNode | null = null
  private freqBins: Uint8Array<ArrayBuffer> | null = null

  private musicEl: HTMLAudioElement | null = null

  private ambienceCache = new Map<AmbienceId, AudioBuffer>()
  private ambienceFetches = new Map<AmbienceId, Promise<AudioBuffer | null>>()
  private activeAmbienceSlot: {
    id: AmbienceId
    source: AudioBufferSourceNode
    gain: GainNode
  } | null = null
  private desiredAmbience: AmbienceId | null = 'hero-coastline'

  private sfxCache = new Map<SfxId, AudioBuffer>()
  private sfxFetches = new Map<SfxId, Promise<AudioBuffer | null>>()
  private sfxCooldowns = new Map<SfxId, number>()
  private activeOneShots = new Set<AudioBufferSourceNode>()
  private introSource: AudioBufferSourceNode | null = null

  private prefs: ViceFmPreferences = readPrefs()
  private activated = false
  private status: PlaybackStatus = 'idle'
  private loadingStatus: ViceFmSnapshot['loadingStatus'] = 'idle'
  private lastError: string | null = null
  private facultySilenced = false
  private wasPlayingBeforeHidden = false
  private trackRequestSeq = 0
  private progressTimer = 0
  private manualTrackOverride = false
  private listeners = new Set<StateListener>()
  private visibilityBound = false
  private cachedSnapshot: ViceFmSnapshot

  constructor() {
    this.cachedSnapshot = this.buildSnapshot()
    this.bindVisibilityHandler()
  }

  private bindVisibilityHandler() {
    if (this.visibilityBound || typeof document === 'undefined') return
    this.visibilityBound = true
    document.addEventListener('visibilitychange', () => {
      if (!this.activated || !this.ctx || !this.musicEl) return
      if (document.hidden) {
        this.wasPlayingBeforeHidden = !this.musicEl.paused && this.status === 'playing'
        if (this.wasPlayingBeforeHidden) {
          this.musicEl.pause()
          this.stopAmbienceImmediate()
          if (this.ctx.state === 'running') {
            this.ctx.suspend().catch(() => {})
          }
          this.status = 'paused'
          this.emit()
        }
      } else if (this.wasPlayingBeforeHidden && !this.facultySilenced && this.prefs.enabled) {
        this.wasPlayingBeforeHidden = false
        this.resumePlayback().catch(() => {})
      }
    })
  }

  subscribe(listener: StateListener): () => void {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  private emit() {
    this.cachedSnapshot = this.buildSnapshot()
    this.listeners.forEach((l) => l())
  }

  private savePrefs() {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.setItem(AUDIO_PREFS_STORAGE_KEY, JSON.stringify(this.prefs))
    } catch {
      // Ignore quota errors
    }
  }

  private ensureGraph(): AudioContext | null {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!AudioCtor) {
        this.lastError = 'Web Audio API unavailable in this browser'
        return null
      }

      const ctx = new AudioCtor()
      const master = ctx.createGain()
      const music = ctx.createGain()
      const track = ctx.createGain()
      const ambience = ctx.createGain()
      const sfx = ctx.createGain()
      const transitions = ctx.createGain()
      const limiter = ctx.createDynamicsCompressor()
      const analyser = ctx.createAnalyser()

      // Smooth soft-knee broadcast limiter prevents clipping & sudden volume jumps
      limiter.threshold.value = -10
      limiter.knee.value = 12
      limiter.ratio.value = 8
      limiter.attack.value = 0.003
      limiter.release.value = 0.16

      analyser.fftSize = 128
      analyser.smoothingTimeConstant = 0.78
      this.freqBins = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount))

      track.gain.value = 1
      master.gain.value = 0.0001 // fade in only on successful activation

      track.connect(music)
      music.connect(master)
      ambience.connect(master)
      sfx.connect(master)
      transitions.connect(master)

      master.connect(limiter)
      limiter.connect(analyser)
      analyser.connect(ctx.destination)

      const audioEl = new Audio()
      audioEl.loop = true
      audioEl.preload = 'auto'
      audioEl.crossOrigin = 'anonymous'
      audioEl.addEventListener('timeupdate', () => this.emitThrottledProgress())
      audioEl.addEventListener('error', () => {
        this.loadingStatus = 'error'
        this.lastError = `Failed to load audio stream (${VICE_FM_TRACKS[this.prefs.trackIndex]?.title})`
        this.status = 'error'
        this.emit()
      })
      audioEl.addEventListener('canplaythrough', () => {
        if (this.loadingStatus === 'loading') {
          this.loadingStatus = 'ready'
          this.emit()
        }
      })

      const mediaSrc = ctx.createMediaElementSource(audioEl)
      mediaSrc.connect(track)

      this.ctx = ctx
      this.masterGain = master
      this.musicGain = music
      this.trackGain = track
      this.ambienceGain = ambience
      this.sfxGain = sfx
      this.transitionsGain = transitions
      this.analyser = analyser
      this.musicEl = audioEl

      this.applyGains(0.01)
    }
    return this.ctx
  }

  private lastProgressEmit = 0
  private emitThrottledProgress() {
    const now = performance.now()
    if (now - this.lastProgressEmit > 450) {
      this.lastProgressEmit = now
      this.emit()
    }
  }

  private applyGains(rampSec = 0.08) {
    if (!this.ctx || !this.masterGain || !this.musicGain || !this.ambienceGain || !this.sfxGain || !this.transitionsGain) {
      return
    }
    const now = this.ctx.currentTime
    const silenced = !this.activated || !this.prefs.enabled || this.prefs.muted || this.facultySilenced
    const targetMaster = silenced ? 0 : this.prefs.masterVolume
    const targetMusic = silenced || !this.prefs.musicEnabled ? 0 : this.prefs.musicVolume
    const targetAmb = silenced || !this.prefs.ambienceEnabled ? 0 : this.prefs.ambienceVolume
    const targetSfx = silenced || !this.prefs.sfxEnabled ? 0 : this.prefs.sfxVolume
    const targetTrans = silenced || !this.prefs.transitionsEnabled ? 0 : this.prefs.transitionsVolume

    this.masterGain.gain.setTargetAtTime(targetMaster, now, rampSec)
    this.musicGain.gain.setTargetAtTime(targetMusic, now, rampSec)
    this.ambienceGain.gain.setTargetAtTime(targetAmb, now, rampSec)
    this.sfxGain.gain.setTargetAtTime(targetSfx, now, rampSec)
    this.transitionsGain.gain.setTargetAtTime(targetTrans, now, rampSec)
  }

  /**
   * Must be invoked directly from a user interaction handler (ENABLE VICE FM button).
   * Never marks playback as Playing unless resume() + play() actually succeed.
   */
  async enableViceFm(): Promise<boolean> {
    this.lastError = null
    this.status = 'loading'
    this.loadingStatus = 'loading'
    this.emit()

    const ctx = this.ensureGraph()
    if (!ctx || !this.musicEl || !this.trackGain) {
      this.status = 'error'
      this.loadingStatus = 'error'
      this.emit()
      return false
    }

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume()
      }

      const track = VICE_FM_TRACKS[this.prefs.trackIndex] || VICE_FM_TRACKS[0]
      if (this.musicEl.getAttribute('data-track-id') !== track.id) {
        this.musicEl.src = track.src
        this.musicEl.setAttribute('data-track-id', track.id)
      }

      this.prefs.enabled = true
      this.prefs.muted = false
      this.facultySilenced = false
      this.activated = true
      this.trackGain.gain.setValueAtTime(1, ctx.currentTime)
      this.applyGains(0.35)

      await this.musicEl.play()

      this.status = 'playing'
      this.loadingStatus = 'ready'
      this.savePrefs()
      this.startProgressHeartbeat()
      this.emit()

      // Warm core short SFX & current section ambience asynchronously AFTER music succeeds
      this.prefetchCoreAssets()
      if (this.desiredAmbience) {
        this.setSectionAmbience(this.desiredAmbience)
      }
      return true
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Audio playback was blocked or failed to decode'
      this.lastError = msg
      this.status = msg.toLowerCase().includes('allowed') || msg.toLowerCase().includes('gesture') ? 'blocked' : 'error'
      this.loadingStatus = 'error'
      this.activated = false
      this.emit()
      return false
    }
  }

  private startProgressHeartbeat() {
    if (this.progressTimer || typeof window === 'undefined') return
    this.progressTimer = window.setInterval(() => {
      if (this.status === 'playing' && !document.hidden) {
        this.emit()
      }
    }, 500)
  }

  private prefetchCoreAssets() {
    ;(['click-confirm', 'hover-tick', 'nav-whoosh', 'project-select', 'vice-lens'] as SfxId[]).forEach((id) => {
      this.loadSfxBuffer(id).catch(() => {})
    })
  }

  async togglePlay(): Promise<void> {
    if (!this.activated) {
      await this.enableViceFm()
      return
    }
    if (!this.musicEl || !this.ctx) return

    if (this.status === 'playing' && !this.musicEl.paused) {
      this.musicEl.pause()
      this.stopAmbienceImmediate()
      this.status = 'paused'
      this.emit()
    } else {
      await this.resumePlayback()
    }
  }

  private async resumePlayback() {
    if (!this.ctx || !this.musicEl) return
    try {
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume()
      }
      this.applyGains(0.18)
      await this.musicEl.play()
      this.status = 'playing'
      if (this.desiredAmbience) {
        this.setSectionAmbience(this.desiredAmbience)
      }
      this.emit()
    } catch (err) {
      this.lastError = err instanceof Error ? err.message : 'Failed to resume audio'
      this.status = 'error'
      this.emit()
    }
  }

  async selectTrack(index: number, isManual = true, fadeMs = 170): Promise<void> {
    const safeIdx = ((index % VICE_FM_TRACKS.length) + VICE_FM_TRACKS.length) % VICE_FM_TRACKS.length
    if (isManual) this.manualTrackOverride = true
    this.prefs.trackIndex = safeIdx
    this.savePrefs()

    if (!this.activated || !this.musicEl || !this.ctx || !this.trackGain) {
      this.emit()
      return
    }

    const seq = ++this.trackRequestSeq
    const track = VICE_FM_TRACKS[safeIdx]
    const wasPlaying = this.status === 'playing' || !this.musicEl.paused

    this.loadingStatus = 'loading'
    this.lastError = null
    this.emit()

    try {
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume()
      }
      const now = this.ctx.currentTime
      const downTau = Math.max(0.06, fadeMs / 2400)
      this.trackGain.gain.cancelScheduledValues(now)
      this.trackGain.gain.setTargetAtTime(0.001, now, downTau)
      await new Promise((r) => window.setTimeout(r, fadeMs))
      if (seq !== this.trackRequestSeq) return

      this.musicEl.src = track.src
      this.musicEl.setAttribute('data-track-id', track.id)
      this.musicEl.currentTime = 0

      if (wasPlaying || !this.prefs.muted) {
        await this.musicEl.play()
        this.status = 'playing'
      } else {
        this.status = 'paused'
      }

      this.loadingStatus = 'ready'
      this.trackGain.gain.setTargetAtTime(1, this.ctx.currentTime, fadeMs > 600 ? 0.85 : 0.14)
      this.emit()
    } catch (err) {
      this.lastError = err instanceof Error ? err.message : `Failed switching to ${track.title}`
      this.loadingStatus = 'error'
      this.status = 'error'
      this.trackGain.gain.setTargetAtTime(1, this.ctx.currentTime, 0.08)
      this.emit()
    }
  }

  async syncTimeThemeTrack(resolvedTheme: 'day' | 'sunset' | 'night', isAutoTransition = false): Promise<void> {
    if (this.manualTrackOverride) return
    const targetIdx = resolvedTheme === 'sunset' ? 0 : resolvedTheme === 'night' ? 1 : 2
    if (this.prefs.trackIndex === targetIdx) return
    // Always store synced track index; crossfade only if audio is actively unlocked and enabled
    if (!this.activated || !this.prefs.musicEnabled || this.prefs.muted || this.facultySilenced) {
      this.prefs.trackIndex = targetIdx
      this.savePrefs()
      this.emit()
      return
    }
    await this.selectTrack(targetIdx, false, isAutoTransition ? 1600 : 250)
  }

  clearManualTrackOverride() {
    this.manualTrackOverride = false
  }

  async nextTrack(): Promise<void> {
    await this.selectTrack(this.prefs.trackIndex + 1)
  }

  async prevTrack(): Promise<void> {
    await this.selectTrack(this.prefs.trackIndex - 1)
  }

  setMuted(muted: boolean) {
    this.prefs.muted = muted
    this.savePrefs()
    this.applyGains(0.02)
    this.emit()
  }

  updatePrefs(partial: Partial<ViceFmPreferences>) {
    this.prefs = { ...this.prefs, ...partial }
    this.savePrefs()
    this.applyGains(0.05)

    if (partial.ambienceEnabled === false) {
      this.stopAmbienceImmediate()
    } else if (partial.ambienceEnabled === true && this.activated && this.desiredAmbience) {
      this.setSectionAmbience(this.desiredAmbience)
    }
    this.emit()
  }

  resetPrefs() {
    this.prefs = { ...DEFAULT_AUDIO_PREFS }
    this.savePrefs()
    this.applyGains(0.08)
    this.emit()
  }

  setFacultyMode(isFaculty: boolean) {
    this.facultySilenced = isFaculty
    this.applyGains(0.03)
    if (isFaculty) {
      this.stopAmbienceImmediate()
      if (this.musicEl && !this.musicEl.paused) {
        this.musicEl.pause()
        this.status = 'paused'
      }
    }
    this.emit()
  }

  // ---- Environmental Section Ambience (Smooth 2-3s Crossfade, Music Keeps Playing) ----
  private async loadAmbienceBuffer(id: AmbienceId): Promise<AudioBuffer | null> {
    const existing = this.ambienceCache.get(id)
    if (existing) return existing
    const inflight = this.ambienceFetches.get(id)
    if (inflight) return inflight

    const ctx = this.ctx
    if (!ctx) return null

    const task = fetch(AMBIENCE_PATHS[id])
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status} for ambience ${id}`)
        return res.arrayBuffer()
      })
      .then((buf) => ctx.decodeAudioData(buf))
      .then((decoded) => {
        this.ambienceCache.set(id, decoded)
        this.ambienceFetches.delete(id)
        return decoded
      })
      .catch(() => {
        this.ambienceFetches.delete(id)
        return null
      })

    this.ambienceFetches.set(id, task)
    return task
  }

  async setSectionAmbience(id: AmbienceId) {
    this.desiredAmbience = id
    if (
      !this.activated ||
      !this.ctx ||
      !this.ambienceGain ||
      !this.prefs.enabled ||
      !this.prefs.ambienceEnabled ||
      this.facultySilenced ||
      this.status === 'paused'
    ) {
      return
    }

    if (this.activeAmbienceSlot?.id === id) return

    const buffer = await this.loadAmbienceBuffer(id)
    if (!buffer || !this.ctx || !this.ambienceGain || this.desiredAmbience !== id || this.facultySilenced) {
      return
    }

    const now = this.ctx.currentTime
    const fadeSec = 2.4

    // Crossfade previous section ambience cleanly out over 2.4s
    const prev = this.activeAmbienceSlot
    if (prev) {
      try {
        prev.gain.gain.cancelScheduledValues(now)
        prev.gain.gain.setValueAtTime(prev.gain.gain.value, now)
        prev.gain.gain.linearRampToValueAtTime(0.0001, now + fadeSec)
        prev.source.stop(now + fadeSec + 0.08)
      } catch {
        // Ignore stopped source errors
      }
    }

    const nextSource = this.ctx.createBufferSource()
    nextSource.buffer = buffer
    nextSource.loop = true
    const nextGain = this.ctx.createGain()
    nextGain.gain.setValueAtTime(0.0001, now)
    nextGain.gain.linearRampToValueAtTime(1.0, now + fadeSec)

    nextSource.connect(nextGain)
    nextGain.connect(this.ambienceGain)
    nextSource.start(now)

    this.activeAmbienceSlot = { id, source: nextSource, gain: nextGain }
    this.emit()
  }

  private stopAmbienceImmediate() {
    if (!this.activeAmbienceSlot || !this.ctx) return
    const prev = this.activeAmbienceSlot
    this.activeAmbienceSlot = null
    try {
      prev.source.stop()
      prev.source.disconnect()
      prev.gain.disconnect()
    } catch {
      // Ignore
    }
  }

  // ---- Reusable Buffered SFX + Cooldowns & Polyphony Cap ----
  private async loadSfxBuffer(id: SfxId): Promise<AudioBuffer | null> {
    const existing = this.sfxCache.get(id)
    if (existing) return existing
    const inflight = this.sfxFetches.get(id)
    if (inflight) return inflight

    const ctx = this.ctx
    if (!ctx) return null

    const task = fetch(SFX_PATHS[id])
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status} for sfx ${id}`)
        return res.arrayBuffer()
      })
      .then((buf) => ctx.decodeAudioData(buf))
      .then((decoded) => {
        this.sfxCache.set(id, decoded)
        this.sfxFetches.delete(id)
        return decoded
      })
      .catch(() => {
        this.sfxFetches.delete(id)
        return null
      })

    this.sfxFetches.set(id, task)
    return task
  }

  async playSfx(id: SfxId, volumeScale = 1.0): Promise<void> {
    if (
      !this.activated ||
      !this.ctx ||
      this.ctx.state !== 'running' ||
      !this.prefs.enabled ||
      this.prefs.muted ||
      this.facultySilenced
    ) {
      return
    }
    const isTransition = TRANSITION_SFX.has(id)
    if (isTransition && !this.prefs.transitionsEnabled) return
    if (!isTransition && !this.prefs.sfxEnabled) return

    const nowMs = performance.now()
    const cooldown = SFX_COOLDOWNS_MS[id] ?? 60
    const prevMs = this.sfxCooldowns.get(id) ?? 0
    if (nowMs - prevMs < cooldown) return
    this.sfxCooldowns.set(id, nowMs)

    if (this.activeOneShots.size >= MAX_CONCURRENT_SFX) return

    const buffer = await this.loadSfxBuffer(id)
    if (!buffer || !this.ctx || !this.sfxGain || !this.transitionsGain) return
    if (this.prefs.muted || this.facultySilenced) return

    const src = this.ctx.createBufferSource()
    src.buffer = buffer
    const gain = this.ctx.createGain()
    gain.gain.value = Math.max(0.05, Math.min(1.2, volumeScale))

    src.connect(gain)
    gain.connect(isTransition ? this.transitionsGain : this.sfxGain)

    this.activeOneShots.add(src)
    src.onended = () => {
      this.activeOneShots.delete(src)
      try {
        src.disconnect()
        gain.disconnect()
      } catch {
        // Ignore
      }
    }
    src.start(this.ctx.currentTime)
  }

  async playIntroSequence(): Promise<void> {
    if (!this.activated || !this.ctx || !this.prefs.enabled || this.prefs.muted || this.facultySilenced) {
      return
    }
    this.stopIntroSequence()
    const buffer = await this.loadSfxBuffer('intro-sequence')
    if (!buffer || !this.ctx || !this.transitionsGain) return

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume().catch(() => {})
    }

    // Gently duck background radio during the 5.5s trailer sequence, then crossfade back up!
    if (this.trackGain && this.ctx) {
      const t = this.ctx.currentTime
      this.trackGain.gain.cancelScheduledValues(t)
      this.trackGain.gain.setTargetAtTime(0.18, t, 0.12)
      this.trackGain.gain.setTargetAtTime(1.0, t + 4.3, 0.55)
    }

    const src = this.ctx.createBufferSource()
    src.buffer = buffer
    const g = this.ctx.createGain()
    g.gain.value = 1.05
    src.connect(g)
    g.connect(this.transitionsGain)
    src.onended = () => {
      if (this.introSource === src) this.introSource = null
    }
    this.introSource = src
    src.start(this.ctx.currentTime)
  }

  stopIntroSequence() {
    if (!this.introSource) return
    try {
      this.introSource.stop()
      this.introSource.disconnect()
    } catch {
      // Ignore
    }
    this.introSource = null
    if (this.trackGain && this.ctx) {
      this.trackGain.gain.setTargetAtTime(1.0, this.ctx.currentTime, 0.25)
    }
  }

  /**
   * Diagnostic / interactive confirmation test tone (safe post-user-gesture check)
   */
  async playDiagnosticTestTone(): Promise<boolean> {
    const ok = await this.enableViceFm().catch(() => false)
    if (this.ctx && this.sfxGain) {
      const t = this.ctx.currentTime
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(523.25, t)
      osc.frequency.exponentialRampToValueAtTime(783.99, t + 0.14)
      gain.gain.setValueAtTime(0.001, t)
      gain.gain.exponentialRampToValueAtTime(0.8, t + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.35)
      osc.connect(gain)
      gain.connect(this.masterGain || this.ctx.destination)
      osc.start(t)
      osc.stop(t + 0.36)
      return true
    }
    return ok
  }

  /**
   * Samples real Web Audio AnalyserNode FFT bins into a pre-allocated buffer (zero GC per frame).
   * Returns overall normalized amplitude (0 when silent/paused/muted).
   */
  readAnalyserBars(outBars: Float32Array): number {
    if (
      !this.activated ||
      !this.analyser ||
      !this.freqBins ||
      this.status !== 'playing' ||
      this.prefs.muted ||
      this.facultySilenced ||
      !this.ctx ||
      this.ctx.state !== 'running'
    ) {
      outBars.fill(0)
      return 0
    }
    this.analyser.getByteFrequencyData(this.freqBins)
    const count = outBars.length
    const usable = Math.min(this.freqBins.length, 28)
    let sum = 0
    for (let i = 0; i < count; i++) {
      const idx = Math.floor((i / count) * usable)
      const norm = this.freqBins[idx] / 255
      outBars[i] = norm
      sum += norm
    }
    return sum / count
  }

  getAnalyserLevel(): number {
    if (!this.analyser || !this.freqBins || this.status !== 'playing' || this.prefs.muted || !this.ctx || this.ctx.state !== 'running') {
      return 0
    }
    this.analyser.getByteFrequencyData(this.freqBins)
    let sum = 0
    for (let i = 0; i < this.freqBins.length; i++) {
      sum += this.freqBins[i]
    }
    return Number((sum / (this.freqBins.length * 255)).toFixed(4))
  }

  private buildSnapshot(): ViceFmSnapshot {
    const track = VICE_FM_TRACKS[this.prefs.trackIndex] || VICE_FM_TRACKS[0]
    let channels = 0
    if (this.status === 'playing' && !this.prefs.muted && !this.facultySilenced) channels += 1
    if (this.activeAmbienceSlot) channels += 1
    channels += this.activeOneShots.size
    if (this.introSource) channels += 1

    return {
      activated: this.activated,
      contextState: this.ctx ? this.ctx.state : 'uninitialized',
      status: this.status,
      trackIndex: this.prefs.trackIndex,
      trackTitle: track.title,
      trackStyle: track.style,
      currentTime: this.musicEl?.currentTime || 0,
      duration: Number.isFinite(this.musicEl?.duration) ? this.musicEl!.duration : 0,
      loadingStatus: this.loadingStatus,
      activeAmbience: this.activeAmbienceSlot?.id || null,
      activeChannels: channels,
      analyserSignal: this.getAnalyserLevel(),
      lastError: this.lastError,
      facultySilenced: this.facultySilenced,
      prefs: { ...this.prefs },
    }
  }

  getSnapshot = (): ViceFmSnapshot => {
    return this.cachedSnapshot
  }
}

export const viceFmEngine = new ViceFmAudioEngine()

export function useViceFmSnapshot(): ViceFmSnapshot {
  return useSyncExternalStore(
    (cb) => viceFmEngine.subscribe(cb),
    viceFmEngine.getSnapshot,
  )
}
