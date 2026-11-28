import React, { memo } from 'react'
import { Clock, Moon, Sparkles, Sun, Sunset, X } from 'lucide-react'
import { useAppCore } from '../context/AppContext'
import { useNCityClock } from '../time/timeEngine'

/**
 * N-CITY LIVE — Subtle Live City Clock & Automatic Time Notification.
 * - Subscribes independently to nCityTimeEngine (re-renders only once per minute).
 * - Never crowds the primary navigation bar or plays inside Faculty Mode.
 */
export const LiveCityClock: React.FC = memo(() => {
  const { mode, introActive, theme, resolvedTheme, themeNotification, dismissThemeNotification } =
    useAppCore()
  const clock = useNCityClock()

  if (mode === 'faculty') return null

  const Icon = resolvedTheme === 'day' ? Sun : resolvedTheme === 'sunset' ? Sunset : Moon
  const accentColor =
    resolvedTheme === 'day' ? '#50E3D1' : resolvedTheme === 'sunset' ? '#FFAC60' : '#C79DFF'
  const modeLabel =
    resolvedTheme === 'day' ? 'DAY MODE' : resolvedTheme === 'sunset' ? 'SUNSET MODE' : 'NIGHT MODE'

  return (
    <>
      {/* Subtle Live City Clock HUD */}
      {!introActive && (
        <aside
          aria-label="N-City Live Local Clock"
          className="fixed top-20 right-3 z-20 hidden rounded-2xl border border-white/12 bg-[#151020]/90 px-3.5 py-2 shadow-xl sm:right-6 md:block"
        >
          <div className="flex items-center gap-2">
            <Icon className="h-3.5 w-3.5 shrink-0" style={{ color: accentColor }} />
            <div className="leading-tight">
              <div className="flex items-center gap-1.5 text-[9.5px] font-extrabold tracking-[0.2em] text-[#d5c7df] uppercase">
                <span>N-CITY LIVE</span>
                {clock.isSimulated && (
                  <span className="rounded bg-[#FF72B6]/20 px-1 text-[#FF72B6]">SIM</span>
                )}
              </div>
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#FFF4E6]">
                <span>{clock.formattedTime}</span>
                <span className="text-[10px]" style={{ color: accentColor }}>
                  {modeLabel}
                </span>
              </div>
              <div className="mt-0.5 flex items-center gap-1 text-[9px] font-semibold tracking-wider text-[#50E3D1] uppercase">
                <Clock className="h-2.5 w-2.5" />
                <span>
                  {theme === 'auto' ? `AUTO • ${resolvedTheme.toUpperCase()} · LOCAL TIME SYNC ACTIVE` : `MANUAL • ${resolvedTheme.toUpperCase()}`}
                </span>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Automatic Theme Transition Toast (auto-dismissed after ~3.3s, never repeats) */}
      {themeNotification && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-[#50E3D1]/45 bg-[#151020]/95 px-4 py-2 text-xs font-bold tracking-wider text-[#FFF4E6] shadow-2xl"
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0" style={{ color: accentColor }} />
          <span>{themeNotification}</span>
          <button
            type="button"
            onClick={dismissThemeNotification}
            aria-label="Dismiss theme notification"
            className="text-[#d5c7df] hover:text-[#FFF4E6]"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}
    </>
  )
})
