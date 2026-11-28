import React from 'react'
import { RotateCcw, Volume2, VolumeX } from 'lucide-react'
import { VICE_FM_TRACKS } from '../audio/viceFmCatalog'
import { useViceFmSnapshot, viceFmEngine } from '../audio/viceFmEngine'

/**
 * Shared modular Mixer & Track Selector embedded inside the Experience dropdown & Settings modal.
 */
export const ViceFmSettingsPanel: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const snap = useViceFmSnapshot()
  const { prefs } = snap

  const channelSliders: Array<{
    label: string
    enabledKey: 'musicEnabled' | 'ambienceEnabled' | 'sfxEnabled' | 'transitionsEnabled'
    volKey: 'musicVolume' | 'ambienceVolume' | 'sfxVolume' | 'transitionsVolume'
    color: string
  }> = [
    { label: 'Radio Music', enabledKey: 'musicEnabled', volKey: 'musicVolume', color: '#FFAC60' },
    { label: 'Ambience', enabledKey: 'ambienceEnabled', volKey: 'ambienceVolume', color: '#50E3D1' },
    { label: 'Interface SFX', enabledKey: 'sfxEnabled', volKey: 'sfxVolume', color: '#FF72B6' },
    { label: 'Transitions', enabledKey: 'transitionsEnabled', volKey: 'transitionsVolume', color: '#C79DFF' },
  ]

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-extrabold tracking-widest text-[#FFAC60] uppercase">
          VICE FM — 86.6 Audio Mixer
        </span>
        {!snap.activated ? (
          <button
            type="button"
            onClick={() => viceFmEngine.enableViceFm()}
            className="rounded-md bg-gradient-to-r from-[#FF72B6] to-[#FFAC60] px-2 py-0.5 text-[10px] font-extrabold text-[#151020]"
          >
            ENABLE VICE FM
          </button>
        ) : (
          <button
            type="button"
            onClick={() => viceFmEngine.setMuted(!prefs.muted)}
            className="inline-flex items-center gap-1 rounded-md bg-white/8 px-2 py-0.5 text-[10px] font-bold text-[#50E3D1]"
          >
            {prefs.muted ? <VolumeX className="h-3 w-3 text-[#FF72B6]" /> : <Volume2 className="h-3 w-3" />}
            {prefs.muted ? 'Muted' : 'Live'}
          </button>
        )}
      </div>

      {/* Global Audio Enable + Master Volume */}
      <label className="flex cursor-pointer items-center justify-between text-[11px] text-[#FFF4E6]">
        <span>Enable All Audio</span>
        <input
          type="checkbox"
          checked={prefs.enabled}
          onChange={(e) => {
            const on = e.target.checked
            if (on && !snap.activated) {
              viceFmEngine.enableViceFm()
            } else {
              viceFmEngine.updatePrefs({ enabled: on })
            }
          }}
          className="h-3.5 w-3.5 accent-[#50E3D1]"
        />
      </label>

      <div className="flex items-center justify-between gap-2 text-[10.5px] text-[#d5c7df]">
        <span>Master</span>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(prefs.masterVolume * 100)}
          onChange={(e) =>
            viceFmEngine.updatePrefs({ masterVolume: Number(e.target.value) / 100, muted: false })
          }
          aria-label="Master audio volume"
          className="h-1 flex-1 cursor-pointer accent-[#FFAC60]"
        />
        <span className="w-8 text-right font-mono text-[10px]">
          {Math.round(prefs.masterVolume * 100)}%
        </span>
      </div>

      {/* Per-Channel Toggles & Independent Volumes */}
      <div className="space-y-1.5 border-t border-white/10 pt-1.5">
        {channelSliders.map((ch) => (
          <div key={ch.label} className="space-y-1">
            <div className="flex items-center justify-between gap-2 text-[10.5px] text-[#FFF4E6]/90">
              <label className="flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={prefs[ch.enabledKey]}
                  onChange={(e) =>
                    viceFmEngine.updatePrefs({ [ch.enabledKey]: e.target.checked })
                  }
                  className="h-3 w-3 accent-[#50E3D1]"
                />
                <span>{ch.label}</span>
              </label>
              <span className="font-mono text-[9.5px] text-[#d5c7df]">
                {Math.round(prefs[ch.volKey] * 100)}%
              </span>
            </div>
            {!compact && (
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(prefs[ch.volKey] * 100)}
                onChange={(e) =>
                  viceFmEngine.updatePrefs({ [ch.volKey]: Number(e.target.value) / 100 })
                }
                aria-label={`${ch.label} volume`}
                className="h-1 w-full cursor-pointer accent-[#50E3D1]"
              />
            )}
          </div>
        ))}
      </div>

      {/* Track Selector */}
      <div className="border-t border-white/10 pt-1.5">
        <div className="mb-1 text-[9.5px] font-bold tracking-wider text-[#d5c7df] uppercase">
          Radio Station Track
        </div>
        <div className="grid grid-cols-1 gap-1">
          {VICE_FM_TRACKS.map((trk, idx) => (
            <button
              key={trk.id}
              type="button"
              onClick={() => viceFmEngine.selectTrack(idx)}
              className={`flex items-center justify-between rounded-lg px-2 py-1 text-left text-[10.5px] transition ${
                idx === snap.trackIndex
                  ? 'bg-[#50E3D1]/20 font-bold text-[#50E3D1]'
                  : 'bg-white/5 text-[#d5c7df] hover:bg-white/10'
              }`}
            >
              <span className="truncate">{trk.title}</span>
              <span className="font-mono text-[9px]">{trk.bpm} BPM</span>
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => viceFmEngine.resetPrefs()}
        className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/10 py-1 text-[10px] font-semibold text-[#d5c7df] hover:border-[#FF72B6] hover:text-[#FFF4E6]"
      >
        <RotateCcw className="h-3 w-3" />
        Reset Audio Settings
      </button>
    </div>
  )
}
