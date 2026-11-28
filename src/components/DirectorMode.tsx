import React, { useEffect, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  X,
} from 'lucide-react'
import { DIRECTOR_SEQUENCE } from '../data/portfolioData'
import { useApp } from '../context/AppContext'

export const DirectorMode: React.FC = () => {
  const { directorOpen, setDirectorOpen, navigateToSection } = useApp()
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [elapsedInSlide, setElapsedInSlide] = useState(0)

  const current = DIRECTOR_SEQUENCE[index] || DIRECTOR_SEQUENCE[0]

  useEffect(() => {
    if (!directorOpen) return
    if (current.sectionId !== 'hero' && current.sectionId !== 'closing') {
      navigateToSection(current.sectionId, {
        projectId: current.projectId,
        withCameraCue: true,
      })
    }
  }, [directorOpen, current, navigateToSection])

  useEffect(() => {
    if (!directorOpen || !playing) return
    const interval = window.setInterval(() => {
      setElapsedInSlide((prev) => {
        const next = prev + 0.25
        if (next >= current.durationSec) {
          if (index < DIRECTOR_SEQUENCE.length - 1) {
            setIndex((i) => i + 1)
            return 0
          } else {
            setPlaying(false)
            return current.durationSec
          }
        }
        return next
      })
    }, 250)
    return () => window.clearInterval(interval)
  }, [directorOpen, playing, index, current.durationSec])

  if (!directorOpen) return null

  const totalSec = DIRECTOR_SEQUENCE.reduce((acc, s) => acc + s.durationSec, 0)
  const completedBefore = DIRECTOR_SEQUENCE.slice(0, index).reduce(
    (acc, s) => acc + s.durationSec,
    0,
  )
  const totalProgress = Math.min(
    100,
    Math.round(((completedBefore + elapsedInSlide) / totalSec) * 100),
  )

  const goPrev = () => {
    setElapsedInSlide(0)
    setIndex((i) => Math.max(0, i - 1))
  }

  const goNext = () => {
    setElapsedInSlide(0)
    setIndex((i) => Math.min(DIRECTOR_SEQUENCE.length - 1, i + 1))
  }

  const replay = () => {
    setIndex(0)
    setElapsedInSlide(0)
    setPlaying(true)
  }

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Director Mode Guided Presentation"
      className="fixed inset-x-0 bottom-4 z-50 mx-auto w-[calc(100%-1.5rem)] max-w-3xl px-2"
    >
      <div className="overflow-hidden rounded-3xl border border-white/20 bg-[#151020]/95 shadow-2xl backdrop-blur-lg">
        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-white/10">
          <div
            className="h-full transition-all duration-200"
            style={{
              width: `${totalProgress}%`,
              backgroundColor: current.accent,
            }}
          />
        </div>

        <div className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className="rounded-full px-3 py-0.5 text-[10px] font-extrabold tracking-[0.22em] uppercase"
              style={{
                backgroundColor: `${current.accent}22`,
                color: current.accent,
              }}
            >
              DIRECTOR MODE · CHAPTER {index + 1} / {DIRECTOR_SEQUENCE.length} · ~{totalSec}S TOUR
            </span>

            <button
              type="button"
              onClick={() => setDirectorOpen(false)}
              className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-semibold text-[#FFF4E6]/85 hover:text-[#FF72B6]"
            >
              <X className="h-3.5 w-3.5" />
              Exit
            </button>
          </div>

          <h3 className="mt-3 font-display text-2xl tracking-wide text-[#FFF4E6] sm:text-3xl">
            {current.title}
          </h3>
          <p className="text-xs font-bold tracking-wider text-[#50E3D1] uppercase">
            {current.subtitle}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#FFF4E6]/90 sm:text-sm">
            {current.caption}
          </p>

          {/* Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                disabled={index === 0}
                className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#FFF4E6] disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </button>

              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-1.5 text-xs font-extrabold text-[#151020]"
                style={{ backgroundColor: current.accent }}
              >
                {playing ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    Play
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={goNext}
                disabled={index === DIRECTOR_SEQUENCE.length - 1}
                className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#FFF4E6] disabled:opacity-40"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] text-[#d5c7df]">{totalProgress}%</span>
              <button
                type="button"
                onClick={replay}
                className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#FFF4E6] hover:border-[#50E3D1]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Replay
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
