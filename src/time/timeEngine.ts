import { useSyncExternalStore } from 'react'
import { type ResolvedTheme } from '../data/portfolioData'

export interface CelestialMetrics {
  kind: 'sun' | 'moon'
  xPct: number
  yPct: number
  glowColor: string
  coreColor: string
  starsOpacity: number
}

export interface TimeSnapshot {
  now: Date
  formattedTime: string
  resolvedTheme: ResolvedTheme
  isSimulated: boolean
}

type Listener = () => void

/**
 * Pure schedule evaluator using browser local clock (zero hardcoded timezone).
 * - DAY MODE:    06:00 AM – 04:59 PM (hours 6..16)
 * - SUNSET MODE: 05:00 PM – 06:59 PM (hours 17..18)
 * - NIGHT MODE:  07:00 PM – 05:59 AM (hours 19..23 and 0..5)
 */
export function resolveThemeForDate(date: Date): ResolvedTheme {
  const hour = date.getHours()
  if (hour >= 6 && hour < 17) return 'day'
  if (hour >= 17 && hour < 19) return 'sunset'
  return 'night'
}

export function formatCityClock(date: Date): string {
  try {
    return date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })
  } catch {
    const h = date.getHours()
    const m = date.getMinutes()
    const ampm = h >= 12 ? 'PM' : 'AM'
    const h12 = h % 12 || 12
    return `${h12 < 10 ? '0' : ''}${h12}:${m < 10 ? '0' : ''}${m} ${ampm}`
  }
}

/**
 * Lightweight game-inspired celestial arc driven by local hour + minute.
 */
export function computeCelestialMetrics(date: Date, theme: ResolvedTheme): CelestialMetrics {
  const mins = date.getHours() * 60 + date.getMinutes()

  if (theme === 'day') {
    // 06:00 (360) -> 12:00 (720 peak) -> 16:59 (1019)
    const clamped = Math.max(360, Math.min(1019, mins))
    const p = (clamped - 360) / (1019 - 360) // 0..1 across daytime
    const arc = Math.sin(p * Math.PI) // 0 at edges -> 1 at midday
    return {
      kind: 'sun',
      xPct: 14 + p * 30,
      yPct: 44 - arc * 30,
      glowColor: 'rgba(130, 230, 255, 0.34)',
      coreColor: 'rgba(255, 250, 224, 0.92)',
      starsOpacity: 0,
    }
  }

  if (theme === 'sunset') {
    // 17:00 (1020) -> 18:59 (1139) descending softly toward horizon
    const clamped = Math.max(1020, Math.min(1139, mins))
    const p = (clamped - 1020) / 119
    return {
      kind: 'sun',
      xPct: 11 + (1 - p) * 4,
      yPct: 46 + p * 8,
      glowColor: 'rgba(255, 172, 96, 0.34)',
      coreColor: 'rgba(255, 226, 156, 0.9)',
      starsOpacity: p * 0.25,
    }
  }

  // Night (19:00..05:59) -> soft moon & subtle stars
  const nightOffset = mins >= 1140 ? mins - 1140 : mins + 300 // 0..660
  const np = Math.max(0, Math.min(1, nightOffset / 660))
  const narc = Math.sin(np * Math.PI)
  return {
    kind: 'moon',
    xPct: 16 + np * 24,
    yPct: 34 - narc * 16,
    glowColor: 'rgba(146, 84, 222, 0.26)',
    coreColor: 'rgba(232, 244, 255, 0.88)',
    starsOpacity: 0.72,
  }
}

class NCityTimeEngine {
  private simulatedDate: Date | null = null
  private timerId = 0
  private started = false
  private listeners = new Set<Listener>()
  private cached: TimeSnapshot

  constructor() {
    this.cached = this.computeSnapshot()
  }

  private getCurrentDate(): Date {
    return this.simulatedDate ? new Date(this.simulatedDate.getTime()) : new Date()
  }

  private computeSnapshot(): TimeSnapshot {
    const now = this.getCurrentDate()
    return {
      now,
      formattedTime: formatCityClock(now),
      resolvedTheme: resolveThemeForDate(now),
      isSimulated: this.simulatedDate !== null,
    }
  }

  private refreshIfChanged() {
    const next = this.computeSnapshot()
    if (
      next.formattedTime !== this.cached.formattedTime ||
      next.resolvedTheme !== this.cached.resolvedTheme ||
      next.isSimulated !== this.cached.isSimulated
    ) {
      this.cached = next
      this.listeners.forEach((l) => l())
    }
  }

  ensureRunning() {
    if (this.started || typeof window === 'undefined') return
    this.started = true

    // Efficient 30-second interval + visibility re-check (never 1s whole-app churn)
    this.timerId = window.setInterval(() => {
      if (!document.hidden && !this.simulatedDate) {
        this.refreshIfChanged()
      }
    }, 30000)

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        this.refreshIfChanged()
      }
    })
  }

  subscribe(listener: Listener): () => void {
    this.ensureRunning()
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  getSnapshot = (): TimeSnapshot => {
    return this.cached
  }

  /**
   * Development/QA simulated clock override for exact boundary testing.
   * Passing null clears the override back to real browser local time.
   */
  setSimulatedTime(hour: number | null, minute = 0) {
    if (hour === null) {
      this.simulatedDate = null
    } else {
      const d = new Date()
      d.setHours(hour, minute, 0, 0)
      this.simulatedDate = d
    }
    this.cached = this.computeSnapshot()
    this.listeners.forEach((l) => l())
  }

  stop() {
    if (this.timerId && typeof window !== 'undefined') {
      window.clearInterval(this.timerId)
      this.timerId = 0
    }
  }
}

export const nCityTimeEngine = new NCityTimeEngine()

export function useNCityClock(): TimeSnapshot {
  return useSyncExternalStore(
    (cb) => nCityTimeEngine.subscribe(cb),
    nCityTimeEngine.getSnapshot,
  )
}
