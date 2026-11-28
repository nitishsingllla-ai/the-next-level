import React, { memo, useMemo, useState } from 'react'
import {
  CheckCircle2,
  Compass,
  Crosshair,
  Navigation,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { BRAND, CITY_LOCATIONS, type CityLocation } from '../data/portfolioData'
import { useAppActions, useVisitedLocations } from '../context/AppContext'
import { viceFmEngine } from '../audio/viceFmEngine'

export const PortfolioCity: React.FC = memo(() => {
  const { navigateToSection, setExplorerOpen } = useAppActions()
  const visitedLocations = useVisitedLocations()

  const [selectedId, setSelectedId] = useState<CityLocation['id']>('contributions')
  const [hoveredId, setHoveredId] = useState<CityLocation['id'] | null>(null)
  const [zoom, setZoom] = useState<number>(1)

  const focusId = hoveredId || selectedId
  const focusedLoc = useMemo(
    () => CITY_LOCATIONS.find((l) => l.id === focusId) || CITY_LOCATIONS[0],
    [focusId],
  )

  // Downtown Island Plaza hub matching ncity-map-1600.jpg center bridge interchange
  const hub = { x: 525, y: 295 }

  const handleSelectMarker = (loc: CityLocation, travel = false) => {
    setSelectedId(loc.id)
    viceFmEngine.playSfx('map-nav').catch(() => {})
    if (travel) {
      navigateToSection(loc.id, { withCameraCue: true })
    }
  }

  return (
    <section
      id="city-map-section"
      aria-label="N-City Illustrated Coastal Island Map"
      className="perf-section scroll-mt-20 border-b border-white/10 bg-[#151020]/28 py-16 lg:py-24"
    >
      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.26em] text-[#50E3D1] uppercase">
              INTERACTIVE COASTAL WORLD · {BRAND.cityName}
            </p>
            <h2 className="mt-1 font-display text-4xl tracking-wide text-[#FFF4E6] sm:text-5xl">
              NAVIGATE THE SIX DISTRICTS
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold text-[#d5c7df]">
              Explored:{' '}
              <strong className="text-[#50E3D1]">
                {visitedLocations.length}/{CITY_LOCATIONS.length}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => setExplorerOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#FFAC60]/50 bg-[#FFAC60]/12 px-4 py-2 text-xs font-bold tracking-wider text-[#FFAC60] transition hover:bg-[#FFAC60]/20"
            >
              <Compass className="h-4 w-4" />
              DRIVE N-CITY
            </button>
          </div>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Illustrated 2.5D Island Map + Interactive Route Overlay */}
          <div className="relative self-start overflow-hidden rounded-3xl border border-white/12 bg-[#12162e] shadow-2xl lg:col-span-8">
            <div className="absolute top-4 right-4 z-10 flex items-center gap-1 rounded-xl border border-white/15 bg-[#151020]/85 p-1 backdrop-blur-md">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))))}
                className="rounded-lg p-1.5 text-[#FFF4E6]/85 hover:bg-white/10 hover:text-[#50E3D1]"
                aria-label="Zoom in map"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(1, Number((z - 0.15).toFixed(2))))}
                className="rounded-lg p-1.5 text-[#FFF4E6]/85 hover:bg-white/10 hover:text-[#50E3D1]"
                aria-label="Zoom out map"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                className="rounded-lg p-1.5 text-[#FFF4E6]/85 hover:bg-white/10 hover:text-[#FFAC60]"
                aria-label="Reset map zoom"
              >
                <Crosshair className="h-4 w-4" />
              </button>
            </div>

            <div data-vl-map="true" className="relative aspect-[16/9] w-full overflow-hidden">
              <div
                className="relative h-full w-full transition-transform duration-500 ease-out will-change-transform"
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: `${(focusedLoc.coordinates.x / 1000) * 100}% ${(focusedLoc.coordinates.y / 562) * 100}%`,
                }}
              >
                {/* Illustrated Base Map */}
                <img
                  src="/assets/art/ncity-map-1600.jpg"
                  srcSet="/assets/art/ncity-map-800.jpg 800w, /assets/art/ncity-map-1600.jpg 1600w"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  alt="Illustrated coastal island map of N-City with six portfolio districts"
                  width={1600}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />

                {/* Subtle contrast vignette for marker legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151020]/55 via-transparent to-[#151020]/25"
                />

                {/* Lightweight SVG Interactive Overlay */}
                <svg
                  viewBox="0 0 1000 562"
                  className="absolute inset-0 h-full w-full"
                  aria-label="Interactive N-City district markers"
                >
                  {/* Highlighted Bridge / Route Guidance */}
                  <path
                    d={`M ${hub.x} ${hub.y} Q ${(hub.x + focusedLoc.coordinates.x) / 2} ${
                      Math.min(hub.y, focusedLoc.coordinates.y) - 42
                    } ${focusedLoc.coordinates.x} ${focusedLoc.coordinates.y}`}
                    fill="none"
                    stroke={focusedLoc.accent}
                    strokeWidth="4"
                    strokeDasharray="10 6"
                    strokeLinecap="round"
                  />

                  {/* Central Plaza Anchor */}
                  <circle cx={hub.x} cy={hub.y} r="7" fill="#151020" stroke="#FFF4E6" strokeWidth="2" />

                  {/* 6 District Landmarks */}
                  {CITY_LOCATIONS.map((loc) => {
                    const isFocused = loc.id === focusId
                    const isVisited = visitedLocations.includes(loc.id)
                    return (
                      <g
                        key={loc.id}
                        transform={`translate(${loc.coordinates.x}, ${loc.coordinates.y})`}
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredId(loc.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onClick={() => handleSelectMarker(loc, true)}
                        role="button"
                        tabIndex={0}
                        aria-label={`${loc.code} ${loc.navLabel}`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            handleSelectMarker(loc, true)
                          }
                        }}
                      >
                        {isFocused && (
                          <circle
                            r="28"
                            fill={loc.accent}
                            fillOpacity="0.24"
                            stroke={loc.accent}
                            strokeWidth="2"
                          />
                        )}
                        <circle
                          r={isFocused ? 17 : 14}
                          fill="#151020"
                          stroke={loc.accent}
                          strokeWidth="3"
                        />
                        <circle r="5.5" fill={loc.accent} />
                        {isVisited && (
                          <circle
                            cx="12"
                            cy="-12"
                            r="5"
                            fill="#50E3D1"
                            stroke="#151020"
                            strokeWidth="1.5"
                          />
                        )}

                        <g transform="translate(0, 27)">
                          <rect
                            x="-70"
                            y="-10"
                            width="140"
                            height="20"
                            rx="6"
                            fill="#151020"
                            fillOpacity="0.9"
                            stroke={isFocused ? loc.accent : 'rgba(255,244,230,0.2)'}
                            strokeWidth="1"
                          />
                          <text
                            y="3.5"
                            textAnchor="middle"
                            fill="#FFF4E6"
                            fontSize="9.5"
                            fontWeight="700"
                            letterSpacing="0.8"
                          >
                            {loc.code} · {loc.navLabel}
                          </text>
                        </g>
                      </g>
                    )
                  })}
                </svg>
              </div>
            </div>
          </div>

          {/* Right Preview & Fast-Travel Panel */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-4">
            <div className="rounded-3xl border border-white/12 bg-[#1c1630]/85 p-6">
              <div className="flex items-center justify-between">
                <span
                  className="text-xs font-extrabold tracking-widest uppercase"
                  style={{ color: focusedLoc.accent }}
                >
                  {focusedLoc.code}
                </span>
                {visitedLocations.includes(focusedLoc.id) && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#50E3D1]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Explored
                  </span>
                )}
              </div>

              <h3 className="mt-2 font-display text-3xl tracking-wide text-[#FFF4E6]">
                {focusedLoc.districtName}
              </h3>
              <p className="text-xs font-semibold tracking-wider text-[#50E3D1] uppercase">
                {focusedLoc.academicLabel}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#d5c7df]">
                {focusedLoc.shortSummary}
              </p>

              <button
                type="button"
                onClick={() => navigateToSection(focusedLoc.id, { withCameraCue: true })}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold tracking-wider text-[#151020] transition hover:brightness-110"
                style={{ backgroundColor: focusedLoc.accent }}
              >
                <Navigation className="h-4 w-4" />
                TRAVEL TO {focusedLoc.navLabel}
              </button>
            </div>

            {/* Clean District Selector List */}
            <div className="space-y-1.5 rounded-3xl border border-white/10 bg-[#19132b] p-3">
              {CITY_LOCATIONS.map((loc) => {
                const selected = loc.id === focusedLoc.id
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onMouseEnter={() => setHoveredId(loc.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => navigateToSection(loc.id, { withCameraCue: true })}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition ${
                      selected
                        ? 'bg-white/10 font-bold text-[#FFF4E6]'
                        : 'text-[#d5c7df] hover:bg-white/5'
                    }`}
                  >
                    <span>
                      <span style={{ color: loc.accent }}>{loc.code}</span> · {loc.districtName}
                    </span>
                    <span className="text-[11px] text-[#50E3D1]">{loc.navLabel}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
})
