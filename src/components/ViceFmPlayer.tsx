import React, { memo, useEffect, useRef, useState } from 'react'
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Pause,
  Play,
  Radio,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { VICE_FM_STATION, VICE_FM_TRACKS } from '../audio/viceFmCatalog'
import { useViceFmSnapshot, viceFmEngine } from '../audio/viceFmEngine'
import { useAppCore } from '../context/AppContext'

const BAR_COUNT = 14

export const ViceFmPlayer: React.FC = memo(() => {
  const { mode } = useAppCore()
  const snap = useViceFmSnapshot()
  const [expanded, setExpanded] = useState(false)
  const waveCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const barsBufRef = useRef<Float32Array>(new Float32Array(BAR_COUNT))

  const isActuallyPlaying =
    snap.activated && snap.status === 'playing' && !snap.prefs.muted && !snap.facultySilenced

  // Lightweight live FFT canvas — freezes/flattens strictly when paused, muted, or blocked
  useEffect(() => {
    const canvas = waveCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const drawStaticIdle = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const w = canvas.width
      const h = canvas.height
      const gap = 2
      const barW = (w - gap * (BAR_COUNT - 1)) / BAR_COUNT
      ctx.fillStyle = 'rgba(255,244,230,0.22)'
      for (let i = 0; i < BAR_COUNT; i++) {
        ctx.fillRect(i * (barW + gap), h - 2, barW, 2)
      }
    }

    if (!isActuallyPlaying) {
      drawStaticIdle()
      return
    }

    let rafId = 0
    let lastDraw = 0

    const renderWave = (now: number) => {
      if (now - lastDraw >= 34) {
        lastDraw = now
        viceFmEngine.readAnalyserBars(barsBufRef.current)
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        const w = canvas.width
        const h = canvas.height
        const gap = 2
        const barW = (w - gap * (BAR_COUNT - 1)) / BAR_COUNT
        for (let i = 0; i < BAR_COUNT; i++) {
          const val = barsBufRef.current[i]
          const bh = Math.max(2, Math.round(val * h))
          ctx.fillStyle = i % 3 === 0 ? '#FF72B6' : i % 3 === 1 ? '#FFAC60' : '#50E3D1'
          ctx.fillRect(i * (barW + gap), h - bh, barW, bh)
        }
      }
      rafId = window.requestAnimationFrame(renderWave)
    }

    rafId = window.requestAnimationFrame(renderWave)
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [isActuallyPlaying, snap.activated, expanded])

  if (mode === 'faculty') return null

  // Pre-activation / Blocked / Error Card
  if (!snap.activated) {
    return (
      <div className="fixed bottom-4 left-4 z-30 flex flex-col gap-2">
        {snap.status === 'error' || snap.status === 'blocked' ? (
          <div className="flex max-w-xs items-center gap-3 rounded-2xl border border-[#FF72B6]/55 bg-[#151020]/96 px-3.5 py-2.5 shadow-2xl">
            <AlertTriangle className="h-4 w-4 shrink-0 text-[#FFAC60]" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[11px] font-bold text-[#FFF4E6]">
                {snap.lastError || 'Audio playback paused by browser policy'}
              </div>
            </div>
            <button
              type="button"
              onClick={() => viceFmEngine.enableViceFm()}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#FFAC60] px-2.5 py-1 text-[10px] font-extrabold text-[#151020]"
            >
              <RotateCcw className="h-3 w-3" />
              Retry Audio
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => viceFmEngine.enableViceFm()}
            aria-label="Enable Vice FM 86.6 Audio Experience"
            className="hero-cta group inline-flex items-center gap-2.5 rounded-2xl border border-[#FF72B6]/45 bg-[#151020]/96 px-4 py-2.5 text-left shadow-2xl transition hover:border-[#FFAC60]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF72B6] to-[#FFAC60] text-[#151020]">
              <Radio className="h-3.5 w-3.5" />
            </span>
            <span>
              <span className="block text-[11px] font-extrabold tracking-wider text-[#FFF4E6] uppercase">
                ENABLE VICE FM
              </span>
              <span className="block text-[9.5px] font-semibold tracking-wider text-[#50E3D1]">
                86.6 · {VICE_FM_STATION.tagline}
              </span>
            </span>
          </button>
        )}
      </div>
    )
  }

  const statusLabel = snap.prefs.muted
    ? 'MUTED'
    : snap.status === 'playing'
      ? 'ON AIR'
      : snap.status === 'loading'
        ? 'TUNING'
        : snap.status === 'error'
          ? 'ERROR'
          : 'PAUSED'

  return (
    <aside
      aria-label="Vice FM 86.6 Radio Player"
      className="fixed bottom-4 left-4 z-30 w-[290px] max-w-[calc(100vw-2rem)] rounded-2xl border border-white/15 bg-[#151020]/96 p-3 text-[#FFF4E6] shadow-2xl sm:w-[320px]"
    >
      {/* Compact Header Strip */}
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold tracking-[0.2em] text-[#FF72B6] uppercase">
              <Radio className="h-3 w-3 text-[#FFAC60]" />
              {VICE_FM_STATION.name}
            </span>
            <span
              className={`rounded-full px-1.5 py-0.5 font-mono text-[8.5px] font-bold tracking-wider uppercase ${
                isActuallyPlaying
                  ? 'bg-[#50E3D1]/20 text-[#50E3D1]'
                  : 'bg-white/10 text-[#d5c7df]'
              }`}
            >
              {statusLabel}
            </span>
          </div>
          <div className="mt-0.5 truncate font-heading text-xs font-bold text-[#FFF4E6]">
            Now Playing: <span className="text-[#FFAC60]">{snap.trackTitle}</span>
          </div>
        </div>

        {/* Real Audio Analyser Waveform */}
        <div className="flex shrink-0 items-center gap-2">
          <canvas
            ref={waveCanvasRef}
            width={56}
            height={22}
            aria-hidden="true"
            className="rounded bg-[#1e1733]/70 px-1 py-0.5"
          />
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-label={expanded ? 'Collapse Vice FM deck' : 'Expand Vice FM tracks'}
            className="rounded-lg border border-white/12 p-1 text-[#d5c7df] hover:text-[#FFF4E6]"
          >
            {expanded ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Primary Transport Controls */}
      <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-white/10 pt-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => viceFmEngine.prevTrack()}
            aria-label="Previous Vice FM track"
            className="rounded-lg p-1.5 text-[#d5c7df] hover:bg-white/10 hover:text-[#FFF4E6]"
          >
            <SkipBack className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => viceFmEngine.togglePlay()}
            aria-label={isActuallyPlaying ? 'Pause Vice FM' : 'Play Vice FM'}
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-r from-[#FF72B6] to-[#FFAC60] text-[#151020]"
          >
            {snap.status === 'playing' ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => viceFmEngine.nextTrack()}
            aria-label="Next Vice FM track"
            className="rounded-lg p-1.5 text-[#d5c7df] hover:bg-white/10 hover:text-[#FFF4E6]"
          >
            <SkipForward className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Master Volume Slider + Mute */}
        <div className="flex flex-1 items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => viceFmEngine.setMuted(!snap.prefs.muted)}
            aria-label={snap.prefs.muted ? 'Unmute Vice FM' : 'Mute Vice FM'}
            className="rounded-lg p-1.5 text-[#d5c7df] hover:bg-white/10 hover:text-[#50E3D1]"
          >
            {snap.prefs.muted ? (
              <VolumeX className="h-3.5 w-3.5 text-[#FF72B6]" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#50E3D1]" />
            )}
          </button>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(snap.prefs.masterVolume * 100)}
            onChange={(e) =>
              viceFmEngine.updatePrefs({
                masterVolume: Number(e.target.value) / 100,
                muted: false,
              })
            }
            aria-label="Master Volume"
            className="h-1.5 w-24 cursor-pointer accent-[#50E3D1]"
          />
          <span className="w-8 text-right font-mono text-[10px] text-[#d5c7df]">
            {snap.prefs.muted ? '0%' : `${Math.round(snap.prefs.masterVolume * 100)}%`}
          </span>
        </div>
      </div>

      {/* Expandable Station Selector & Error Retry */}
      {expanded && (
        <div className="mt-2.5 space-y-1.5 border-t border-white/10 pt-2">
          <div className="flex items-center justify-between text-[10px] text-[#d5c7df]">
            <span>{VICE_FM_STATION.tagline}</span>
            <span className="font-mono text-[#50E3D1]">
              {snap.activeAmbience ? snap.activeAmbience.replace('-', ' ') : 'ambient idle'}
            </span>
          </div>
          {VICE_FM_TRACKS.map((trk, idx) => {
            const active = idx === snap.trackIndex
            return (
              <button
                key={trk.id}
                type="button"
                onClick={() => viceFmEngine.selectTrack(idx)}
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[11px] transition ${
                  active
                    ? 'bg-[#252044] font-bold text-[#FFAC60] ring-1 ring-[#FFAC60]/50'
                    : 'bg-white/5 text-[#d5c7df] hover:bg-white/10'
                }`}
              >
                <span>
                  0{idx + 1} · {trk.title}
                </span>
                <span className="text-[9.5px] text-[#50E3D1]">{trk.bpm} BPM</span>
              </button>
            )
          })}
          {snap.lastError && (
            <div className="flex items-center justify-between gap-2 rounded-lg bg-[#FF72B6]/15 px-2.5 py-1.5 text-[10px] text-[#FF72B6]">
              <span className="truncate">{snap.lastError}</span>
              <button
                type="button"
                onClick={() => viceFmEngine.enableViceFm()}
                className="shrink-0 font-bold underline"
              >
                Retry Audio
              </button>
            </div>
          )}
        </div>
      )}
    </aside>
  )
})
