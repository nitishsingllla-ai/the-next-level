import React, { useEffect, useRef, useState } from 'react'
import { Activity, X } from 'lucide-react'
import { useApp } from '../context/AppContext'

interface PerfSnapshot {
  fps: number
  avgFrameMs: number
  slowFramePct: number
}

/**
 * Lightweight Development-Only Performance Monitor.
 * - Never enabled in production by default (only available in DEV or when toggled manually).
 * - Samples frame deltas in a ref buffer and flushes UI every 600ms to avoid causing overhead.
 */
export const DevPerfMonitor: React.FC = () => {
  const { resolvedQuality, mode } = useApp()
  const [open, setOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.location.search.includes('perf=1')
  })
  const [stats, setStats] = useState<PerfSnapshot>({
    fps: 60,
    avgFrameMs: 16.7,
    slowFramePct: 0,
  })

  const framesRef = useRef<number[]>([])
  const lastTimeRef = useRef<number>(0)

  useEffect(() => {
    if (!open) return
    lastTimeRef.current = performance.now()
    framesRef.current = []
    let rafId = 0
    let lastFlush = performance.now()

    const tick = (now: number) => {
      if (!document.hidden) {
        const dt = now - lastTimeRef.current
        if (dt > 0 && dt < 250) {
          framesRef.current.push(dt)
          if (framesRef.current.length > 120) {
            framesRef.current.shift()
          }
        }
        lastTimeRef.current = now

        if (now - lastFlush >= 600 && framesRef.current.length > 4) {
          const arr = framesRef.current
          const sum = arr.reduce((a, b) => a + b, 0)
          const avg = sum / arr.length
          const slow = arr.filter((ms) => ms > 20).length
          setStats({
            fps: Math.round(1000 / avg),
            avgFrameMs: Number(avg.toFixed(1)),
            slowFramePct: Math.round((slow / arr.length) * 100),
          })
          lastFlush = now
        }
      } else {
        lastTimeRef.current = now
      }
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [open])

  if (!import.meta.env.DEV && !open) return null

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-16 left-4 z-40 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#151020]/90 px-3 py-1.5 font-mono text-[11px] font-semibold text-[#50E3D1] shadow-lg backdrop-blur-md hover:border-[#50E3D1]"
      >
        <Activity className="h-3.5 w-3.5" />
        PERF
      </button>
    )
  }

  return (
    <aside
      aria-label="Development Performance Monitor"
      className="fixed bottom-4 left-4 z-50 w-56 rounded-2xl border border-[#50E3D1]/40 bg-[#151020]/95 p-3.5 font-mono text-[11px] text-[#FFF4E6] shadow-2xl backdrop-blur-md"
    >
      <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5">
        <span className="font-bold text-[#50E3D1]">DEV PERF MONITOR</span>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close Performance Monitor"
          className="text-[#d5c7df] hover:text-[#FF72B6]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="space-y-1">
        <div className="flex justify-between">
          <span className="text-[#d5c7df]">Est. FPS</span>
          <strong className={stats.fps >= 55 ? 'text-[#50E3D1]' : 'text-[#FFAC60]'}>
            {stats.fps} fps
          </strong>
        </div>
        <div className="flex justify-between">
          <span className="text-[#d5c7df]">Avg Frame</span>
          <strong>{stats.avgFrameMs} ms</strong>
        </div>
        <div className="flex justify-between">
          <span className="text-[#d5c7df]">Slow (&gt;20ms)</span>
          <strong className={stats.slowFramePct < 10 ? 'text-[#50E3D1]' : 'text-[#FF72B6]'}>
            {stats.slowFramePct}%
          </strong>
        </div>
        <div className="flex justify-between">
          <span className="text-[#d5c7df]">Quality</span>
          <strong className="uppercase text-[#FFAC60]">{resolvedQuality}</strong>
        </div>
        <div className="flex justify-between">
          <span className="text-[#d5c7df]">Mode</span>
          <strong className="uppercase">{mode}</strong>
        </div>
      </div>
    </aside>
  )
}
