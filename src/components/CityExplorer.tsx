import React, { useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Navigation, X } from 'lucide-react'
import { CITY_LOCATIONS, type CityLocation } from '../data/portfolioData'
import { useApp } from '../context/AppContext'

export const CityExplorer: React.FC = () => {
  const { explorerOpen, setExplorerOpen, navigateToSection, visitedLocations } = useApp()

  const [pos, setPos] = useState({ x: 465, y: 245 })
  const [heading, setHeading] = useState(0)
  const [targetId, setTargetId] = useState<CityLocation['id']>('contributions')

  const targetLoc = useMemo(
    () => CITY_LOCATIONS.find((l) => l.id === targetId) || CITY_LOCATIONS[0],
    [targetId],
  )

  const nearestLoc = useMemo(() => {
    let best: { loc: CityLocation; dist: number } | null = null
    for (const loc of CITY_LOCATIONS) {
      const dx = pos.x - loc.coordinates.x
      const dy = pos.y - loc.coordinates.y
      const dist = Math.hypot(dx, dy)
      if (!best || dist < best.dist) {
        best = { loc, dist }
      }
    }
    return best
  }, [pos])

  const moveBy = (dx: number, dy: number) => {
    setPos((prev) => ({
      x: Math.max(85, Math.min(835, prev.x + dx)),
      y: Math.max(85, Math.min(415, prev.y + dy)),
    }))
    if (dx !== 0 || dy !== 0) {
      setHeading(Math.round((Math.atan2(dy, dx) * 180) / Math.PI))
    }
  }

  useEffect(() => {
    if (!explorerOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      const step = 18
      if (e.key === 'Escape') {
        setExplorerOpen(false)
        return
      }
      if (e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') {
        e.preventDefault()
        moveBy(0, -step)
      } else if (e.key === 'ArrowDown' || e.key.toLowerCase() === 's') {
        e.preventDefault()
        moveBy(0, step)
      } else if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
        e.preventDefault()
        moveBy(-step, 0)
      } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        e.preventDefault()
        moveBy(step, 0)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [explorerOpen, setExplorerOpen])

  if (!explorerOpen) return null

  const insideZone = nearestLoc && nearestLoc.dist < 42 ? nearestLoc.loc : null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="N-City Interactive Explorer"
      className="fixed inset-0 z-50 flex flex-col bg-[#0e0a18]/95 p-3 backdrop-blur-md sm:p-6"
    >
      {/* Top Bar */}
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#1b142d] px-4 py-3">
        <div>
          <p className="text-[10px] font-bold tracking-[0.24em] text-[#50E3D1] uppercase">
            OPTIONAL EXPLORATION MODE · N-CITY
          </p>
          <h2 className="font-display text-xl tracking-wide text-[#FFF4E6] sm:text-2xl">
            CRUISE TO ANY PORTFOLIO DISTRICT
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setExplorerOpen(false)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-bold text-[#FFF4E6] transition hover:border-[#FF72B6] hover:text-[#FF72B6]"
        >
          <X className="h-4 w-4" />
          Exit Exploration
        </button>
      </div>

      {/* Interactive Map Stage */}
      <div className="relative mx-auto mt-3 flex w-full max-w-6xl flex-1 flex-col gap-3 lg:flex-row">
        <div className="relative flex-1 overflow-hidden rounded-2xl border border-white/15 bg-[#141732]">
          <svg viewBox="0 0 920 480" className="h-full w-full">
            <rect width="920" height="480" fill="#12162f" />
            <path
              d="M75 215 Q120 110 265 95 Q420 75 595 110 Q745 135 835 210 Q865 295 775 375 Q660 445 505 420 Q365 400 225 360 Q95 315 75 215 Z"
              fill="#241b3f"
              stroke="#FFAC60"
              strokeOpacity="0.4"
              strokeWidth="3"
            />
            <path
              d="M165 215 L355 145 L560 185 L745 260 L645 385 L430 345 L165 215"
              fill="none"
              stroke="#3b2e61"
              strokeWidth="14"
            />

            {/* Animated GPS Route Guidance */}
            <line
              x1={pos.x}
              y1={pos.y}
              x2={targetLoc.coordinates.x}
              y2={targetLoc.coordinates.y}
              stroke={targetLoc.accent}
              strokeWidth="3"
              strokeDasharray="8 6"
            />

            {/* Destination Markers */}
            {CITY_LOCATIONS.map((loc) => {
              const isSelected = loc.id === targetId
              return (
                <g
                  key={loc.id}
                  transform={`translate(${loc.coordinates.x}, ${loc.coordinates.y})`}
                  className="cursor-pointer"
                  onClick={() => {
                    setTargetId(loc.id)
                    setPos({ x: loc.coordinates.x, y: loc.coordinates.y })
                  }}
                >
                  <circle
                    r={isSelected ? 26 : 19}
                    fill={loc.accent}
                    fillOpacity="0.18"
                    stroke={loc.accent}
                    strokeWidth="2"
                  />
                  <circle r="7" fill={loc.accent} />
                  <text
                    y="30"
                    textAnchor="middle"
                    fill="#FFF4E6"
                    fontSize="10"
                    fontWeight="700"
                  >
                    {loc.navLabel}
                  </text>
                </g>
              )
            })}

            {/* Stylized Cruiser Marker */}
            <g transform={`translate(${pos.x}, ${pos.y}) rotate(${heading})`}>
              <circle r="15" fill="#50E3D1" fillOpacity="0.2" />
              <polygon
                points="14,0 -10,-8 -6,0 -10,8"
                fill="#FF72B6"
                stroke="#FFF4E6"
                strokeWidth="1.5"
              />
            </g>
          </svg>

          {/* Mini-map & Arrival Prompt */}
          {insideZone && (
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#50E3D1]/60 bg-[#151020]/95 p-4 shadow-xl sm:right-auto sm:max-w-md">
              <div>
                <div className="text-[10px] font-bold tracking-widest text-[#50E3D1] uppercase">
                  ARRIVED AT {insideZone.code}
                </div>
                <div className="font-display text-xl text-[#FFF4E6]">
                  {insideZone.districtName}
                </div>
                <div className="text-xs text-[#d5c7df]">{insideZone.academicLabel}</div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setExplorerOpen(false)
                  navigateToSection(insideZone.id)
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#50E3D1] px-4 py-2.5 text-xs font-extrabold text-[#151020]"
              >
                <Navigation className="h-3.5 w-3.5" />
                OPEN SECTION
              </button>
            </div>
          )}
        </div>

        {/* Right Controls & Instant Destination Selector */}
        <div className="flex w-full flex-col justify-between gap-4 rounded-2xl border border-white/15 bg-[#1b142d] p-4 lg:w-80">
          <div>
            <p className="text-[11px] font-bold tracking-widest text-[#FFAC60] uppercase">
              Controls · Keyboard (WASD/Arrows) or Touch
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div />
              <button
                type="button"
                onClick={() => moveBy(0, -24)}
                className="flex h-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#FFF4E6] active:bg-[#50E3D1]/30"
                aria-label="Move North"
              >
                <ArrowUp className="h-5 w-5" />
              </button>
              <div />
              <button
                type="button"
                onClick={() => moveBy(-24, 0)}
                className="flex h-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#FFF4E6] active:bg-[#50E3D1]/30"
                aria-label="Move West"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => moveBy(0, 24)}
                className="flex h-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#FFF4E6] active:bg-[#50E3D1]/30"
                aria-label="Move South"
              >
                <ArrowDown className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => moveBy(24, 0)}
                className="flex h-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#FFF4E6] active:bg-[#50E3D1]/30"
                aria-label="Move East"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div>
            <p className="mb-2 text-[11px] font-bold tracking-widest text-[#50E3D1] uppercase">
              Instant Warp ({visitedLocations.length}/6 Visited)
            </p>
            <div className="space-y-1.5">
              {CITY_LOCATIONS.map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => {
                    setTargetId(loc.id)
                    setPos({ x: loc.coordinates.x, y: loc.coordinates.y })
                  }}
                  className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition ${
                    targetId === loc.id
                      ? 'border-[#50E3D1] bg-[#50E3D1]/15 text-[#FFF4E6]'
                      : 'border-white/10 bg-white/5 text-[#d5c7df]'
                  }`}
                >
                  <span className="font-semibold">{loc.navLabel}</span>
                  <span className="text-[10px]" style={{ color: loc.accent }}>
                    GO
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
