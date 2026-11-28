import React from 'react'
import { RotateCcw, Volume2 } from 'lucide-react'
import { useViceFmSnapshot, viceFmEngine } from '../audio/viceFmEngine'

/**
 * Compact Sound Controls integrated strictly inside Experience Settings & Settings Modal.
 * Zero floating widget, zero radio branding, zero clutter.
 */
export const ViceFmSettingsPanel: React.FC = () => {
  const snap = useViceFmSnapshot()
  const { prefs } = snap

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-widest text-[#FFAC60] uppercase">
          <Volume2 className="h-3.5 w-3.5" />
          Sound Settings
        </span>

        {!snap.activated ? (
          <button
            type="button"
            onClick={() => viceFmEngine.enableViceFm()}
            className="rounded-lg bg-gradient-to-r from-[#FF72B6] to-[#FFAC60] px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-[#151020]"
          >
            Enable Sound
          </button>
        ) : (
          <span className="text-[10px] font-bold text-[#50E3D1]">
            {snap.lastError
              ? 'Error'
              : prefs.muted || !prefs.enabled
                ? 'Muted'
                : snap.status === 'playing'
                  ? 'Active'
                  : 'Ready'}
          </span>
        )}
      </div>

      {snap.lastError && (
        <div className="flex items-center justify-between gap-2 rounded-lg bg-[#FF72B6]/15 px-2.5 py-1.5 text-[10px] text-[#FF72B6]">
          <span className="truncate">{snap.lastError}</span>
          <button
            type="button"
            onClick={() => viceFmEngine.enableViceFm()}
            className="inline-flex shrink-0 items-center gap-1 font-bold underline"
          >
            <RotateCcw className="h-2.5 w-2.5" />
            Retry
          </button>
        </div>
      )}

      <label className="flex cursor-pointer items-center justify-between text-[11px] text-[#FFF4E6]">
        <span>Sound On / Off</span>
        <input
          type="checkbox"
          checked={snap.activated && prefs.enabled && !prefs.muted}
          onChange={(e) => {
            if (e.target.checked) {
              if (!snap.activated) {
                viceFmEngine.enableViceFm()
              } else {
                viceFmEngine.updatePrefs({ enabled: true, muted: false })
              }
            } else {
              viceFmEngine.setMuted(true)
            }
          }}
          className="h-3.5 w-3.5 accent-[#50E3D1]"
        />
      </label>

      <label className="flex cursor-pointer items-center justify-between text-[11px] text-[#FFF4E6]/90">
        <span>Background Music</span>
        <input
          type="checkbox"
          checked={prefs.musicEnabled}
          onChange={(e) => viceFmEngine.updatePrefs({ musicEnabled: e.target.checked })}
          className="h-3.5 w-3.5 accent-[#50E3D1]"
        />
      </label>

      <label className="flex cursor-pointer items-center justify-between text-[11px] text-[#FFF4E6]/90">
        <span>Interaction Sounds</span>
        <input
          type="checkbox"
          checked={prefs.sfxEnabled}
          onChange={(e) => viceFmEngine.updatePrefs({ sfxEnabled: e.target.checked })}
          className="h-3.5 w-3.5 accent-[#50E3D1]"
        />
      </label>

      <label className="flex cursor-pointer items-center justify-between text-[11px] text-[#FFF4E6]/90">
        <span>Environmental Ambience</span>
        <input
          type="checkbox"
          checked={prefs.ambienceEnabled}
          onChange={(e) => viceFmEngine.updatePrefs({ ambienceEnabled: e.target.checked })}
          className="h-3.5 w-3.5 accent-[#50E3D1]"
        />
      </label>

      <label className="flex cursor-pointer items-center justify-between text-[11px] text-[#FFF4E6]/90">
        <span>Automatic Theme Soundtrack</span>
        <input
          type="checkbox"
          checked={prefs.autoThemeTrack}
          onChange={(e) => viceFmEngine.updatePrefs({ autoThemeTrack: e.target.checked })}
          className="h-3.5 w-3.5 accent-[#FFAC60]"
        />
      </label>

      <div className="flex items-center justify-between gap-2 pt-0.5 text-[11px] text-[#d5c7df]">
        <span>Master Volume</span>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(prefs.masterVolume * 100)}
          onChange={(e) =>
            viceFmEngine.updatePrefs({ masterVolume: Number(e.target.value) / 100, muted: false })
          }
          aria-label="Master Volume"
          className="h-1.5 w-28 cursor-pointer accent-[#50E3D1]"
        />
        <span className="w-8 text-right font-mono text-[10px]">
          {prefs.muted ? '0%' : `${Math.round(prefs.masterVolume * 100)}%`}
        </span>
      </div>
    </div>
  )
}
