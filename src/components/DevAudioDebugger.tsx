import React, { useEffect, useState } from 'react'
import { Volume2, X } from 'lucide-react'
import { useViceFmSnapshot, viceFmEngine } from '../audio/viceFmEngine'

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s < 10 ? '0' : ''}${s}`
}

/**
 * Development-only Audio Diagnostics Debugger (disabled by default in production).
 */
export const DevAudioDebugger: React.FC = () => {
  const [open, setOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.location.search.includes('audioDebug=1')
  })
  const snap = useViceFmSnapshot()
  const [liveSignal, setLiveSignal] = useState(0)

  useEffect(() => {
    if (!open) return
    const id = window.setInterval(() => {
      setLiveSignal(viceFmEngine.getAnalyserLevel())
    }, 180)
    return () => window.clearInterval(id)
  }, [open])

  if (!import.meta.env.DEV && !open) return null

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-4 left-24 z-40 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#151020]/90 px-3 py-1.5 font-mono text-[11px] font-semibold text-[#FFAC60] shadow-lg backdrop-blur-md hover:border-[#FFAC60]"
      >
        <Volume2 className="h-3.5 w-3.5" />
        AUDIO
      </button>
    )
  }

  return (
    <aside
      aria-label="Development Audio Diagnostics"
      className="fixed bottom-24 left-4 z-50 w-72 rounded-2xl border border-[#FFAC60]/45 bg-[#151020]/96 p-3.5 font-mono text-[11px] text-[#FFF4E6] shadow-2xl backdrop-blur-md"
    >
      <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5">
        <span className="font-bold text-[#FFAC60]">AUDIO DIAGNOSTICS</span>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close Audio Diagnostics"
          className="text-[#d5c7df] hover:text-[#FF72B6]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <dl className="space-y-1 text-[10.5px]">
        <div className="flex justify-between">
          <dt className="text-[#d5c7df]">AudioContext</dt>
          <dd className="text-[#50E3D1]">{snap.contextState}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#d5c7df]">Playback State</dt>
          <dd className="text-[#FFF4E6]">{snap.status}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#d5c7df]">Music Track</dt>
          <dd className="truncate max-w-[140px] text-[#FFAC60]">{snap.trackTitle}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#d5c7df]">Ambience</dt>
          <dd className="truncate max-w-[140px] text-[#50E3D1]">{snap.activeAmbience || 'none'}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#d5c7df]">File Loading</dt>
          <dd className="text-[#50E3D1]">{snap.loadingStatus}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#d5c7df]">Position</dt>
          <dd>
            {formatTime(snap.currentTime)} / {formatTime(snap.duration)}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#d5c7df]">Master Volume</dt>
          <dd>{snap.prefs.muted ? 'MUTED' : `${Math.round(snap.prefs.masterVolume * 100)}%`}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#d5c7df]">Analyser Signal</dt>
          <dd className="text-[#FF72B6]">{liveSignal.toFixed(4)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#d5c7df]">Active Channels</dt>
          <dd>{snap.activeChannels}</dd>
        </div>
        {snap.lastError && (
          <div className="rounded bg-[#FF72B6]/15 p-1.5 text-[10px] text-[#FF72B6]">
            Error: {snap.lastError}
          </div>
        )}
      </dl>

      <button
        type="button"
        onClick={() => viceFmEngine.playDiagnosticTestTone()}
        className="mt-2.5 w-full rounded-lg bg-[#50E3D1] py-1.5 text-[10.5px] font-extrabold text-[#151020]"
      >
        Test Sound
      </button>
    </aside>
  )
}
