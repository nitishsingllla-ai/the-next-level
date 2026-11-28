/**
 * Centralized GSAP Motion Engine for THE NEXT LEVEL 2.0.
 * - Single source of truth for timing tokens, easing curves, and interruptible timelines.
 * - Uses GPU-composited properties only (x, y, scale, opacity, clipPath).
 * - Never stores frame-level coordinates in React state.
 */
export interface InterruptibleTimeline {
  kill: () => void
}

export const MOTION_TIMING = {
  micro: 0.16, // 160ms button/hover micro-interactions
  ui: 0.28, // 280ms UI panels & modals
  reveal: 0.48, // 480ms section/editorial reveals
  world: 0.78, // 780ms project world & camera transitions
  cinematicMax: 1.25, // 1250ms optional intro/camera sweep
} as const

export const MOTION_EASE = {
  smoothOut: 'power3.out',
  camera: 'power3.inOut',
  crisp: 'power2.out',
} as const

let activeCameraTimeline: InterruptibleTimeline | null = null
let activeWorldTimeline: InterruptibleTimeline | null = null

export function killCameraTimeline(): void {
  if (activeCameraTimeline) {
    activeCameraTimeline.kill()
    activeCameraTimeline = null
  }
}

export function killWorldTimeline(): void {
  if (activeWorldTimeline) {
    activeWorldTimeline.kill()
    activeWorldTimeline = null
  }
}

export function setActiveCameraTimeline(tl: InterruptibleTimeline): void {
  killCameraTimeline()
  activeCameraTimeline = tl
}

export function setActiveWorldTimeline(tl: InterruptibleTimeline): void {
  killWorldTimeline()
  activeWorldTimeline = tl
}

/**
 * Binds pointer parallax directly to CSS variables (--px, --py) on a target DOM element
 * without triggering React re-renders. Automatically pauses on hidden tabs, touch devices,
 * or reduced-motion/lite modes.
 */
export function attachCssParallax(
  el: HTMLElement | null,
  enabled: boolean,
): () => void {
  if (!el || !enabled || typeof window === 'undefined') {
    return () => {}
  }
  if (window.matchMedia('(pointer: coarse)').matches) {
    return () => {}
  }

  let rafId = 0
  let targetX = 0
  let targetY = 0
  let currentX = 0
  let currentY = 0
  let active = false

  const update = () => {
    if (document.hidden) {
      active = false
      return
    }
    currentX += (targetX - currentX) * 0.08
    currentY += (targetY - currentY) * 0.08
    el.style.setProperty('--px', currentX.toFixed(4))
    el.style.setProperty('--py', currentY.toFixed(4))

    if (Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002) {
      rafId = window.requestAnimationFrame(update)
    } else {
      active = false
    }
  }

  const onMove = (e: PointerEvent) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2
    targetY = (e.clientY / window.innerHeight - 0.5) * 2
    if (!active && !document.hidden) {
      active = true
      rafId = window.requestAnimationFrame(update)
    }
  }

  window.addEventListener('pointermove', onMove, { passive: true })
  return () => {
    window.removeEventListener('pointermove', onMove)
    if (rafId) window.cancelAnimationFrame(rafId)
  }
}
