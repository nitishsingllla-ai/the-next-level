import React from 'react'
import { Monitor, Shield, Sparkles, Sun, X } from 'lucide-react'
import { type GraphicsQuality, type ThemeMode } from '../data/portfolioData'
import { useApp } from '../context/AppContext'
import { ViceFmSettingsPanel } from './ViceFmSettingsPanel'

export const SettingsModal: React.FC = () => {
  const {
    settingsOpen,
    setSettingsOpen,
    theme,
    resolvedTheme,
    setTheme,
    graphicsQuality,
    setGraphicsQuality,
    resolvedQuality,
    reduceMotion,
    setReduceMotion,
    pauseBackground,
    setPauseBackground,
    cursorMode,
    setCursorMode,
    cursorContextEffects,
    setCursorContextEffects,
    cursorGpsTrail,
    setCursorGpsTrail,
    cursorClickEffects,
    setCursorClickEffects,
    privacy,
    setPrivacy,
    resetExploration,
  } = useApp()

  if (!settingsOpen) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Graphics Quality, Theme, Accessibility and Privacy Settings"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c0814]/85 p-4 backdrop-blur-md"
    >
      <div className="relative w-full max-w-lg rounded-3xl border border-white/15 bg-[#1b142d] p-6 shadow-2xl">
        <button
          type="button"
          onClick={() => setSettingsOpen(false)}
          className="absolute top-4 right-4 rounded-lg border border-white/15 bg-white/5 p-2 text-[#FFF4E6] hover:text-[#FF72B6]"
          aria-label="Close Settings"
        >
          <X className="h-4 w-4" />
        </button>

        <h2 className="font-display text-3xl tracking-wide text-[#FFF4E6]">
          WORLD &amp; PRIVACY SETTINGS
        </h2>
        <p className="mt-1 text-xs text-[#d5c7df]">
          Preferences are saved locally in your browser.
        </p>

        {/* Atmospheric Time of Day */}
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-xs font-bold tracking-widest text-[#FFAC60] uppercase">
            <span className="inline-flex items-center gap-1.5">
              <Sun className="h-3.5 w-3.5" />
              N-City Dynamic Time Engine
            </span>
            <span className="text-[10px] text-[#50E3D1]">
              {theme === 'auto' ? `AUTO • ${resolvedTheme.toUpperCase()} · LOCAL SYNC` : `MANUAL • ${resolvedTheme.toUpperCase()}`}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {(['auto', 'day', 'sunset', 'night'] as ThemeMode[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTheme(t)}
                className={`rounded-xl border py-2.5 text-xs font-bold uppercase transition ${
                  theme === t
                    ? 'border-[#FFAC60] bg-[#FFAC60] text-[#151020]'
                    : 'border-white/15 bg-[#151020] text-[#FFF4E6]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Adaptive Graphics Quality */}
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-xs font-bold tracking-widest text-[#50E3D1] uppercase">
            <span className="inline-flex items-center gap-1.5">
              <Monitor className="h-3.5 w-3.5" />
              Adaptive Graphics Quality
            </span>
            <span className="text-[10px] text-[#d5c7df]">Active: {resolvedQuality}</span>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {(['auto', 'ultra', 'balanced', 'lite'] as GraphicsQuality[]).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setGraphicsQuality(q)}
                className={`rounded-xl border py-2 text-xs font-bold uppercase transition ${
                  graphicsQuality === q
                    ? 'border-[#50E3D1] bg-[#50E3D1] text-[#151020]'
                    : 'border-white/15 bg-[#151020] text-[#FFF4E6]'
                }`}
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Accessibility & Motion */}
        <div className="mt-5 space-y-2.5 rounded-2xl border border-white/10 bg-[#151020] p-4">
          <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-[#FF72B6] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Accessibility &amp; Motion
          </div>
          <label className="flex cursor-pointer items-center justify-between text-xs text-[#FFF4E6]">
            <span>Pause Background Animations (keep scene crisp &amp; still)</span>
            <input
              type="checkbox"
              checked={pauseBackground}
              onChange={(e) => setPauseBackground(e.target.checked)}
              className="h-4 w-4 accent-[#50E3D1]"
            />
          </label>
          <label className="flex cursor-pointer items-center justify-between text-xs text-[#FFF4E6]">
            <span>Reduce Animations (minimal motion across site)</span>
            <input
              type="checkbox"
              checked={reduceMotion}
              onChange={(e) => setReduceMotion(e.target.checked)}
              className="h-4 w-4 accent-[#50E3D1]"
            />
          </label>
          <div className="border-t border-white/10 pt-2.5">
            <div className="mb-2 text-[11px] font-bold tracking-widest text-[#50E3D1] uppercase">
              Vice Lens Cursor Mode
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  ['vice-lens', 'Vice Lens'],
                  ['minimal', 'Minimal Cursor'],
                  ['native', 'Native Cursor'],
                ] as const
              ).map(([modeKey, label]) => (
                <button
                  key={modeKey}
                  type="button"
                  onClick={() => setCursorMode(modeKey)}
                  className={`rounded-xl border py-1.5 text-[11px] font-bold transition ${
                    cursorMode === modeKey
                      ? 'border-[#50E3D1] bg-[#50E3D1] text-[#151020]'
                      : 'border-white/15 bg-[#1b142d] text-[#FFF4E6]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
              <label className="flex cursor-pointer items-center justify-between text-xs text-[#FFF4E6]">
                <span>Context-Aware Effects</span>
                <input
                  type="checkbox"
                  checked={cursorContextEffects}
                  onChange={(e) => setCursorContextEffects(e.target.checked)}
                  className="h-4 w-4 accent-[#50E3D1]"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between text-xs text-[#FFF4E6]">
                <span>GPS Trail</span>
                <input
                  type="checkbox"
                  checked={cursorGpsTrail}
                  onChange={(e) => setCursorGpsTrail(e.target.checked)}
                  className="h-4 w-4 accent-[#50E3D1]"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between text-xs text-[#FFF4E6]">
                <span>Click Effects</span>
                <input
                  type="checkbox"
                  checked={cursorClickEffects}
                  onChange={(e) => setCursorClickEffects(e.target.checked)}
                  className="h-4 w-4 accent-[#50E3D1]"
                />
              </label>
            </div>
          </div>
          <div className="border-t border-white/10 pt-2.5">
            <ViceFmSettingsPanel />
          </div>
        </div>

        {/* Deployment Privacy Controls */}
        <div className="mt-4 space-y-2.5 rounded-2xl border border-white/10 bg-[#151020] p-4">
          <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-[#FFAC60] uppercase">
            <Shield className="h-3.5 w-3.5" />
            Public Deployment Privacy Controls
          </div>
          <label className="flex cursor-pointer items-center justify-between text-xs text-[#FFF4E6]">
            <span>Hide Email Address</span>
            <input
              type="checkbox"
              checked={privacy.hideEmail}
              onChange={(e) => setPrivacy((p) => ({ ...p, hideEmail: e.target.checked }))}
              className="h-4 w-4 accent-[#FFAC60]"
            />
          </label>
          <label className="flex cursor-pointer items-center justify-between text-xs text-[#FFF4E6]">
            <span>Hide Hometown</span>
            <input
              type="checkbox"
              checked={privacy.hideHometown}
              onChange={(e) => setPrivacy((p) => ({ ...p, hideHometown: e.target.checked }))}
              className="h-4 w-4 accent-[#FFAC60]"
            />
          </label>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <button
            type="button"
            onClick={resetExploration}
            className="text-xs font-semibold text-[#d5c7df] underline hover:text-[#FF72B6]"
          >
            Reset Exploration Tracker
          </button>
          <button
            type="button"
            onClick={() => setSettingsOpen(false)}
            className="rounded-xl bg-[#FFF4E6] px-5 py-2 text-xs font-extrabold text-[#151020]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  )
}
