// Zero-React-render external store powering the Vice Lens cursor engine at 60-120 FPS.
// Runs refresh-rate-independent exponential interpolation and automatically suspends rAF when idle.

import { playViceClickTone, playViceZoneEnterTone, type ViceToneKind } from '../utils/viceAudio'
import { type ResolvedTheme } from '../data/portfolioData'

export type CursorMode = 'vice-lens' | 'minimal' | 'native'

export type ViceLensZone =
  | 'default'
  | 'hero-art'
  | 'map-stage'
  | 'about-spotlight'
  | 'skills-gravity'
  | 'pr-card'
  | 'world-urbanpulse'
  | 'world-springsage'
  | 'world-nebula'
  | 'world-neuralverse'
  | 'project-card'
  | 'club-card'
  | 'contact-link'

export interface GpsPoint {
  x: number
  y: number
  t: number
}

export interface RippleEvent {
  x: number
  y: number
  t: number
  duration: number
  accent: string
  kind: 'click' | 'water' | 'signal'
}

export interface ViceLensFrame {
  x: number
  y: number
  sx: number
  sy: number
  vx: number
  vy: number
  speed: number
  angle: number
  lensRadius: number
  inside: boolean
  isTouch: boolean
  zone: ViceLensZone
  nativeFormOrText: boolean
  accent: string
  prNumber: string
  projectName: string
  projectCategory: string
  gpsTrail: GpsPoint[]
  ripples: RippleEvent[]
  now: number
}

export interface ViceLensRuntimeConfig {
  enabled: boolean
  mode: CursorMode
  resolvedTheme: ResolvedTheme
  contextEffects: boolean
  gpsTrail: boolean
  clickEffects: boolean
  soundEnabled: boolean
  reduceMotion: boolean
}

type FrameSubscriber = (frame: ViceLensFrame) => void

const MAX_GPS_POINTS = 14
const GPS_TTL_MS = 850
const RIPPLE_SLOTS = 4

class ViceLensController {
  private subscribers = new Set<FrameSubscriber>()
  private rafId = 0
  private lastTick = 0
  private lastMoveTime = 0
  private lastWaterRippleTime = 0
  private started = false

  private config: ViceLensRuntimeConfig = {
    enabled: true,
    mode: 'vice-lens',
    resolvedTheme: 'sunset',
    contextEffects: true,
    gpsTrail: true,
    clickEffects: true,
    soundEnabled: false,
    reduceMotion: false,
  }

  private frame: ViceLensFrame = {
    x: -200,
    y: -200,
    sx: -200,
    sy: -200,
    vx: 0,
    vy: 0,
    speed: 0,
    angle: 0,
    lensRadius: 0,
    inside: false,
    isTouch: false,
    zone: 'default',
    nativeFormOrText: false,
    accent: '#50E3D1',
    prNumber: '',
    projectName: '',
    projectCategory: '',
    gpsTrail: [],
    ripples: [],
    now: 0,
  }

  setConfig(next: ViceLensRuntimeConfig) {
    const prevEnabled = this.config.enabled && this.config.mode !== 'native'
    this.config = next
    const nowEnabled = next.enabled && next.mode !== 'native' && !next.reduceMotion
    if (!nowEnabled && prevEnabled) {
      this.frame.inside = false
      this.frame.zone = 'default'
      this.frame.gpsTrail = []
      this.notifyAll(performance.now())
    } else if (nowEnabled) {
      this.wake()
    }
  }

  getConfig(): ViceLensRuntimeConfig {
    return this.config
  }

  subscribe(cb: FrameSubscriber): () => void {
    this.subscribers.add(cb)
    this.ensureAttached()
    cb(this.frame)
    return () => {
      this.subscribers.delete(cb)
    }
  }

  private ensureAttached() {
    if (this.started || typeof window === 'undefined') return
    this.started = true

    if (window.matchMedia?.('(pointer: coarse)')?.matches && !window.matchMedia?.('(any-pointer: fine)')?.matches) {
      this.frame.isTouch = true
    }

    window.addEventListener('pointermove', this.onPointerMove, { passive: true })
    window.addEventListener('pointerdown', this.onPointerDown, { passive: true })
    window.addEventListener('pointerleave', this.onPointerLeave, { passive: true })
    window.addEventListener('blur', this.onPointerLeave)
  }

  private detectContext(target: EventTarget | null) {
    if (!(target instanceof Element)) {
      this.frame.zone = 'default'
      this.frame.nativeFormOrText = false
      return
    }

    const isFormOrEditable = Boolean(
      target.closest('input, textarea, select, [contenteditable="true"], [data-native-cursor]'),
    )
    if (isFormOrEditable) {
      this.frame.zone = 'default'
      this.frame.nativeFormOrText = true
      return
    }
    this.frame.nativeFormOrText = false

    const projectCard = target.closest<HTMLElement>('[data-vl-project]')
    if (projectCard) {
      this.frame.zone = 'project-card'
      this.frame.projectName = projectCard.dataset.vlProjectName || ''
      this.frame.projectCategory = projectCard.dataset.vlProjectCategory || ''
      this.frame.accent = projectCard.dataset.vlAccent || '#FFAC60'
      return
    }

    const prCard = target.closest<HTMLElement>('[data-vl-pr]')
    if (prCard) {
      this.frame.zone = 'pr-card'
      this.frame.prNumber = prCard.dataset.vlPr || ''
      this.frame.accent = '#50E3D1'
      return
    }

    const clubCard = target.closest<HTMLElement>('[data-vl-club]')
    if (clubCard) {
      this.frame.zone = 'club-card'
      this.frame.accent = clubCard.dataset.vlAccent || '#FFAC60'
      return
    }

    const contactLink = target.closest<HTMLElement>('[data-vl-contact]')
    if (contactLink) {
      this.frame.zone = 'contact-link'
      this.frame.accent = contactLink.dataset.vlAccent || '#50E3D1'
      return
    }

    const worldStage = target.closest<HTMLElement>('[data-vl-world]')
    if (worldStage) {
      const worldId = worldStage.dataset.vlWorld || 'urbanpulse'
      if (worldId === 'springsage') {
        this.frame.zone = 'world-springsage'
        this.frame.accent = '#50E3D1'
      } else if (worldId === 'nebula') {
        this.frame.zone = 'world-nebula'
        this.frame.accent = '#C79DFF'
      } else if (worldId === 'neuralverse') {
        this.frame.zone = 'world-neuralverse'
        this.frame.accent = '#FF72B6'
      } else {
        this.frame.zone = 'world-urbanpulse'
        this.frame.accent = '#FFAC60'
      }
      return
    }

    const mapStage = target.closest<HTMLElement>('[data-vl-map]')
    if (mapStage) {
      this.frame.zone = 'map-stage'
      this.frame.accent = '#50E3D1'
      return
    }

    // Hero Reality-Shifting Lens: active only over atmospheric backdrop, hides cleanly on text/nav/buttons
    const heroEl = target.closest('#hero-section')
    if (heroEl) {
      const overTextOrUi = Boolean(
        target.closest('a, button, h1, h2, h3, p, [data-hero-copy], [role="button"]'),
      )
      this.frame.zone = overTextOrUi ? 'default' : 'hero-art'
      this.frame.accent = '#FF72B6'
      return
    }

    if (target.closest('#section-about')) {
      this.frame.zone = 'about-spotlight'
      this.frame.accent = '#FFAC60'
      return
    }

    if (target.closest('#section-skills')) {
      this.frame.zone = 'skills-gravity'
      this.frame.accent = '#50E3D1'
      return
    }

    this.frame.zone = 'default'
    this.frame.accent = '#50E3D1'
  }

  private onPointerMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch') {
      this.frame.isTouch = true
      return
    }
    this.frame.isTouch = false

    const cfg = this.config
    if (!cfg.enabled || cfg.mode === 'native' || cfg.reduceMotion) return

    const now = performance.now()
    const prevX = this.frame.inside ? this.frame.x : e.clientX
    const prevY = this.frame.inside ? this.frame.y : e.clientY

    this.frame.x = e.clientX
    this.frame.y = e.clientY
    if (!this.frame.inside) {
      this.frame.sx = e.clientX
      this.frame.sy = e.clientY
      this.frame.inside = true
    }

    const dtMs = Math.max(4, now - this.lastMoveTime)
    this.frame.vx = ((e.clientX - prevX) / dtMs) * 16.67
    this.frame.vy = ((e.clientY - prevY) / dtMs) * 16.67
    this.lastMoveTime = now

    const prevZone = this.frame.zone
    this.detectContext(e.target)
    const nextZone = this.frame.zone

    if (cfg.contextEffects && cfg.mode === 'vice-lens' && nextZone !== prevZone) {
      if (nextZone === 'hero-art') playViceZoneEnterTone('lens')
      else if (nextZone === 'project-card') playViceZoneEnterTone('project')
      else if (nextZone === 'pr-card') playViceZoneEnterTone('pr')
    }

    // Append GPS trail breadcrumb strictly while pointer moves over the N-City Map
    if (cfg.gpsTrail && this.frame.zone === 'map-stage') {
      const pts = this.frame.gpsTrail
      const last = pts[pts.length - 1]
      if (!last || Math.hypot(e.clientX - last.x, e.clientY - last.y) >= 10) {
        pts.push({ x: e.clientX, y: e.clientY, t: now })
        if (pts.length > MAX_GPS_POINTS) pts.shift()
      }
    } else if (this.frame.gpsTrail.length > 0 && this.frame.zone !== 'map-stage') {
      this.frame.gpsTrail.length = 0
    }

    // Subtle localized water ripple emission on SpringSage artwork without screen distortion
    if (
      cfg.contextEffects &&
      this.frame.zone === 'world-springsage' &&
      now - this.lastWaterRippleTime > 125 &&
      Math.hypot(e.clientX - prevX, e.clientY - prevY) > 4
    ) {
      this.lastWaterRippleTime = now
      this.pushRipple(e.clientX, e.clientY, 520, '#50E3D1', 'water')
    }

    this.wake()
  }

  private onPointerDown = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return
    const cfg = this.config
    if (!cfg.enabled || cfg.mode === 'native' || cfg.reduceMotion) return

    const prevZone = this.frame.zone
    this.detectContext(e.target)
    const nextZone = this.frame.zone

    if (cfg.contextEffects && cfg.mode === 'vice-lens' && nextZone !== prevZone) {
      if (nextZone === 'hero-art') playViceZoneEnterTone('lens')
      else if (nextZone === 'project-card') playViceZoneEnterTone('project')
      else if (nextZone === 'pr-card') playViceZoneEnterTone('pr')
    }

    if (cfg.clickEffects) {
      const kind =
        this.frame.zone === 'contact-link'
          ? 'signal'
          : this.frame.zone === 'world-springsage'
            ? 'water'
            : 'click'
      this.pushRipple(e.clientX, e.clientY, 310, this.frame.accent, kind)
    }

    if (cfg.clickEffects) {
      let tone: ViceToneKind = 'lens'
      if (this.frame.zone === 'pr-card') tone = 'inspect'
      else if (this.frame.zone === 'project-card' || this.frame.zone.startsWith('world-'))
        tone = 'scan'
      else if (this.frame.zone === 'contact-link') tone = 'signal'
      playViceClickTone(tone)
    }

    this.wake()
  }

  private onPointerLeave = () => {
    this.frame.inside = false
    this.frame.zone = 'default'
    this.frame.gpsTrail.length = 0
    this.notifyAll(performance.now())
  }

  private pushRipple(
    x: number,
    y: number,
    duration: number,
    accent: string,
    kind: RippleEvent['kind'],
  ) {
    const list = this.frame.ripples
    list.push({ x, y, t: performance.now(), duration, accent, kind })
    if (list.length > RIPPLE_SLOTS) list.shift()
  }

  private wake() {
    if (this.rafId) return
    this.lastTick = performance.now()
    this.rafId = window.requestAnimationFrame(this.tick)
  }

  private notifyAll(now: number) {
    this.frame.now = now
    this.subscribers.forEach((cb) => cb(this.frame))
  }

  private tick = (now: number) => {
    this.rafId = 0
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTick) / 1000))
    this.lastTick = now

    const f = this.frame
    // Refresh-rate-independent smoothing (consistent at 60Hz, 90Hz, 120Hz)
    const posAlpha = 1 - Math.exp(-26 * dt)
    const velAlpha = 1 - Math.exp(-14 * dt)

    f.sx += (f.x - f.sx) * posAlpha
    f.sy += (f.y - f.sy) * posAlpha

    // Decay velocity naturally when pointer pauses
    if (now - this.lastMoveTime > 45) {
      f.vx *= Math.exp(-14 * dt)
      f.vy *= Math.exp(-14 * dt)
    } else {
      f.vx *= 1 - velAlpha * 0.25
      f.vy *= 1 - velAlpha * 0.25
    }

    f.speed = Math.hypot(f.vx, f.vy)
    if (f.speed > 0.35) {
      f.angle = Math.atan2(f.vy, f.vx)
    }

    // Unified Hero Night Reality Lens radius interpolation (prevents idle stop mid-shrink over buttons)
    const showLens =
      f.inside &&
      !f.isTouch &&
      !f.nativeFormOrText &&
      this.config.mode === 'vice-lens' &&
      this.config.contextEffects &&
      f.zone === 'hero-art'
    const targetLensR = showLens ? 130 : 0
    f.lensRadius += (targetLensR - f.lensRadius) * (1 - Math.exp(-18 * dt))
    if (Math.abs(targetLensR - f.lensRadius) < 0.35) {
      f.lensRadius = targetLensR
    }

    // Expire old GPS points cleanly
    if (f.gpsTrail.length > 0) {
      while (f.gpsTrail.length > 0 && now - f.gpsTrail[0].t > GPS_TTL_MS) {
        f.gpsTrail.shift()
      }
    }

    // Expire finished click / water ripples
    if (f.ripples.length > 0) {
      for (let i = f.ripples.length - 1; i >= 0; i--) {
        if (now - f.ripples[i].t > f.ripples[i].duration) {
          f.ripples.splice(i, 1)
        }
      }
    }

    this.notifyAll(now)

    const needsContinuousLoop =
      f.inside &&
      this.config.contextEffects &&
      this.config.mode === 'vice-lens' &&
      (f.zone === 'world-nebula' ||
        f.zone === 'world-neuralverse' ||
        f.zone === 'world-urbanpulse')

    const settling =
      Math.hypot(f.x - f.sx, f.y - f.sy) > 0.15 ||
      Math.abs(targetLensR - f.lensRadius) > 0.35 ||
      f.speed > 0.15 ||
      f.gpsTrail.length > 0 ||
      f.ripples.length > 0 ||
      needsContinuousLoop

    if (settling && f.inside && !this.config.reduceMotion && this.config.mode !== 'native') {
      this.rafId = window.requestAnimationFrame(this.tick)
    }
  }
}

export const viceLensStore = new ViceLensController()
