import React, { useEffect, useState } from 'react'
import { Clock, X } from 'lucide-react'
import { useAppCore } from '../context/AppContext'
import { nCityTimeEngine, useNCityClock } from '../time/timeEngine'

const TEST_TIMES: Array<{ label: string; hour: number; minute: number; expected: string }> = [
  { label: '05:59 AM', hour: 5, minute: 59, expected: 'Night' },
  { label: '06:00 AM', hour: 6, minute: 0, expected: 'Day' },
  { label: '12:00 PM', hour: 12, minute: 0, expected: 'Day' },
  { label: '04:59 PM', hour: 16, minute: 59, expected: 'Day' },
  { label: '05:00 PM', hour: 17, minute: 0, expected: 'Sunset' },
  { label: '06:59 PM', hour: 18, minute: 59, expected: 'Sunset' },
  { label: '07:00 PM', hour: 19, minute: 0, expected: 'Night' },
  { label: '11:59 PM', hour: 23, minute: 59, expected: 'Night' },
  { label: '12:00 AM', hour: 0, minute: 0, expected: 'Night' },
]

/**
 * Development-only Simulated Time Engine Panel.
 * Disabled by default in production; available in DEV or with ?timeDebug=1 for testing boundaries.
 */
export const DevTimeDebugger: React.FC = () => {
  const [open, setOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.location.search.includes('timeDebug=1')
  })
  const { theme, resolvedTheme } = useAppCore()
  const clock = useNCityClock()

  const enabled = import.meta.env.DEV || open

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return
    ;(
      window as unknown as {
        __NCITY_SIMULATE_TIME__?: (h: number | null, m?: number) => void
      }
    ).__NCITY_SIMULATE_TIME__ = (h: number | null, m = 0) => {
      nCityTimeEngine.setSimulatedTime(h, m)
    }
    return () => {
      delete (
        window as unknown as { __NCITY_SIMULATE_TIME__?: unknown }
      ).__NCITY_SIMULATE_TIME__
    }
  }, [enabled])

  if (!enabled) return null

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-16 left-44 z-40 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#151020]/90 px-3 py-1.5 font-mono text-[11px] font-semibold text-[#C79DFF] shadow-lg hover:border-[#C79DFF]"
      >
        <Clock className="h-3.5 w-3.5" />
        TIME
      </button>
    )
  }

  return (
    <aside
      aria-label="Development Time Engine Simulator"
      className="fixed bottom-24 right-4 z-50 w-72 rounded-2xl border border-[#C79DFF]/45 bg-[#151020]/96 p-3.5 font-mono text-[11px] text-[#FFF4E6] shadow-2xl"
    >
      <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5">
        <span className="font-bold text-[#C79DFF]">N-CITY SIMULATED CLOCK</span>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close Time Simulator"
          className="text-[#d5c7df] hover:text-[#FF72B6]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="mb-2 space-y-0.5 text-[10.5px]">
        <div>
          Clock: <strong className="text-[#50E3D1]">{clock.formattedTime}</strong>{' '}
          {clock.isSimulated ? '(Simulated)' : '(Real Local)'}
        </div>
        <div>
          Pref: <strong className="uppercase">{theme}</strong> · Active:{' '}
          <strong className="text-[#FFAC60] uppercase">{resolvedTheme}</strong>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1">
        {TEST_TIMES.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => nCityTimeEngine.setSimulatedTime(item.hour, item.minute)}
            className="rounded-lg border border-white/12 bg-white/5 px-1.5 py-1 text-[9.5px] font-bold hover:border-[#50E3D1] hover:text-[#50E3D1]"
            title={`Simulate ${item.label} (${item.expected})`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => nCityTimeEngine.setSimulatedTime(null)}
        className="mt-2 w-full rounded-lg bg-[#C79DFF] py-1 text-[10px] font-extrabold text-[#151020]"
      >
        Reset Real Local Clock
      </button>
    </aside>
  )
}
