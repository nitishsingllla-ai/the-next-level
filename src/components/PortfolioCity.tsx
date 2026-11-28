import React, { useMemo, useState } from 'react'
import {
  CheckCircle2,
  Compass,
  Crosshair,
  MapPin,
  Navigation,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { BRAND, CITY_LOCATIONS, type CityLocation } from '../data/portfolioData'
import { useApp } from '../context/AppContext'

export const PortfolioCity: React.FC = () => {
  const {
    visitedLocations,
    activeLocation,
    navigateToSection,
    setExplorerOpen,
    theme,
  } = useApp()

  const [selectedId, setSelectedId] = useState<CityLocation['id']>(
    activeLocation || 'contributions',
  )
  const [hoveredId, setHoveredId] = useState<CityLocation['id'] | null>(null)
  const [zoom, setZoom] = useState<number>(1)

  const focusId = hoveredId || selectedId
  const focusedLoc = useMemo(
    () => CITY_LOCATIONS.find((l) => l.id === focusId) || CITY_LOCATIONS[0],
    [focusId],
  )

  // Origin hub in center of N-CITY coastal plaza
  const hub = { x: 465, y: 245 }

  const handleSelectMarker = (loc: CityLocation, jumpImmediately = false) => {
    setSelectedId(loc.id)
    if (jumpImmediately) {
      navigateToSection(loc.id)
    }
  }

  return (
    <section
      id="city-map-section"
      aria-label="N-City Interactive Open-World Portfolio Map"
      className="relative border-b border-white/10 bg-[#151020] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.26em] text-[#50E3D1] uppercase">
              INTERACTIVE OPEN-WORLD NAVIGATION · {BRAND.cityName}
            </p>
            <h2 className="mt-1 font-display text-4xl tracking-wide text-[#FFF4E6] sm:text-5xl">
              EXPLORE THE SIX DISTRICTS OF N-CITY
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#d5c7df]">
              Select any landmark on the tropical city map to trace your navigation route and open that academic section—or launch optional City Exploration mode.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-xl border border-white/15 bg-[#252044]/70 px-3.5 py-2 text-xs font-semibold text-[#FFF4E6]">
              Visited:{' '}
              <strong className="text-[#50E3D1]">
                {visitedLocations.length}/{CITY_LOCATIONS.length}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => setExplorerOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#FFAC60]/50 bg-[#FFAC60]/15 px-4 py-2 text-xs font-bold tracking-wider text-[#FFAC60] transition hover:bg-[#FFAC60]/25"
            >
              <Compass className="h-4 w-4" />
              LAUNCH CITY EXPLORER
            </button>
          </div>
        </div>

        {/* Main Map + Landmark Inspector Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Interactive Illustrated SVG Map */}
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#1b142d] shadow-2xl lg:col-span-8">
            {/* Map Controls Overlay */}
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2 rounded-xl border border-white/15 bg-[#151020]/85 px-3 py-1.5 backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5 text-[#FF72B6]" />
              <span className="text-[11px] font-bold tracking-widest text-[#FFF4E6] uppercase">
                N-CITY RADAR · {theme.toUpperCase()}
              </span>
            </div>

            <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#151020]/85 p-1 backdrop-blur-md">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.35, Number((z + 0.15).toFixed(2))))}
                className="rounded-lg p-1.5 text-[#FFF4E6]/85 hover:bg-white/10 hover:text-[#50E3D1]"
                aria-label="Zoom in map"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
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

            <div className="aspect-[16/9] min-h-[340px] w-full overflow-hidden">
              <svg
                viewBox="0 0 920 480"
                className="h-full w-full transition-transform duration-500 ease-out"
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: `${(focusedLoc.coordinates.x / 920) * 100}% ${(focusedLoc.coordinates.y / 480) * 100}%`,
                }}
                role="img"
                aria-label="Interactive illustrated map of N-City showing six portfolio districts"
              >
                <defs>
                  <linearGradient id="ncity-ocean" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#141732" />
                    <stop offset="100%" stopColor="#0f2336" />
                  </linearGradient>
                  <linearGradient id="ncity-island" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#261d42" />
                    <stop offset="100%" stopColor="#1c1532" />
                  </linearGradient>
                  <filter id="glow-pin" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Tropical Bay Water */}
                <rect width="920" height="480" fill="url(#ncity-ocean)" />

                {/* Subtle Grid Coordinates */}
                <g stroke="#50E3D1" strokeOpacity="0.06" strokeWidth="1">
                  {[120, 240, 360, 480, 600, 720, 840].map((x) => (
                    <line key={`vx-${x}`} x1={x} y1="0" x2={x} y2="480" />
                  ))}
                  {[96, 192, 288, 384].map((y) => (
                    <line key={`hy-${y}`} x1="0" y1={y} x2="920" y2={y} />
                  ))}
                </g>

                {/* Main N-City Coastal Peninsula & East Island */}
                <path
                  d="M75 215 Q120 110 265 95 Q420 75 595 110 Q745 135 835 210 Q865 295 775 375 Q660 445 505 420 Q365 400 225 360 Q95 315 75 215 Z"
                  fill="url(#ncity-island)"
                  stroke="#FFAC60"
                  strokeOpacity="0.35"
                  strokeWidth="3"
                />

                {/* Sandy Coastal Shoreline Strip */}
                <path
                  d="M92 225 Q138 130 275 112 Q420 94 585 125 Q725 148 815 218 Q842 290 760 360 Q655 425 505 405 Q375 388 240 345 Q118 302 92 225 Z"
                  fill="none"
                  stroke="#50E3D1"
                  strokeOpacity="0.18"
                  strokeWidth="8"
                />

                {/* City Avenues & Coastal Highway */}
                <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path
                    d="M165 215 L355 145 L560 185 L745 260 L645 385 L430 345 L165 215"
                    stroke="#3c3063"
                    strokeWidth="12"
                  />
                  <path
                    d="M165 215 L465 245 L745 260 M355 145 L465 245 L430 345 M560 185 L465 245 L645 385"
                    stroke="#4e3f7f"
                    strokeWidth="6"
                    strokeDasharray="8 8"
                  />
                </g>

                {/* Decorative City Blocks */}
                <g fill="#2f2454" stroke="#ffffff" strokeOpacity="0.06">
                  <rect x="235" y="165" width="44" height="28" rx="4" />
                  <rect x="295" y="215" width="52" height="32" rx="4" />
                  <rect x="495" y="215" width="48" height="36" rx="4" />
                  <rect x="595" y="255" width="56" height="34" rx="4" />
                  <rect x="335" y="290" width="45" height="26" rx="4" />
                </g>

                {/* Animated Active Route Path from Central Hub to Focused District */}
                <path
                  d={`M ${hub.x} ${hub.y} Q ${(hub.x + focusedLoc.coordinates.x) / 2} ${
                    Math.min(hub.y, focusedLoc.coordinates.y) - 38
                  } ${focusedLoc.coordinates.x} ${focusedLoc.coordinates.y}`}
                  fill="none"
                  stroke={focusedLoc.accent}
                  strokeWidth="4"
                  strokeDasharray="10 6"
                  filter="url(#glow-pin)"
                />

                {/* Central Hub Marker */}
                <g transform={`translate(${hub.x}, ${hub.y})`}>
                  <circle r="10" fill="#151020" stroke="#FFF4E6" strokeWidth="2.5" />
                  <circle r="4" fill="#50E3D1" />
                  <text
                    y="24"
                    textAnchor="middle"
                    fill="#FFF4E6"
                    fillOpacity="0.7"
                    fontSize="10"
                    fontWeight="700"
                    letterSpacing="1.5"
                  >
                    N-CITY PLAZA
                  </text>
                </g>

                {/* 6 Interactive Landmark Nodes */}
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
                      aria-label={`${loc.districtName} — ${loc.academicLabel}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          handleSelectMarker(loc, true)
                        }
                      }}
                    >
                      {/* Pulse Halo on Focused */}
                      {isFocused && (
                        <circle
                          r="28"
                          fill={loc.accent}
                          fillOpacity="0.22"
                          stroke={loc.accent}
                          strokeWidth="1.5"
                        />
                      )}

                      {/* Landmark Base */}
                      <circle
                        r={isFocused ? 18 : 15}
                        fill="#151020"
                        stroke={loc.accent}
                        strokeWidth={isFocused ? 3.5 : 2.5}
                      />

                      {/* Landmark Mini Silhouette */}
                      <circle r="6" fill={loc.accent} />

                      {/* Visited Check Dot */}
                      {isVisited && (
                        <circle cx="13" cy="-13" r="5.5" fill="#50E3D1" stroke="#151020" strokeWidth="1.5" />
                      )}

                      {/* Label Plate */}
                      <g transform="translate(0, 29)">
                        <rect
                          x="-74"
                          y="-10"
                          width="148"
                          height="20"
                          rx="6"
                          fill="#151020"
                          fillOpacity="0.88"
                          stroke={isFocused ? loc.accent : 'rgba(255,244,230,0.16)'}
                          strokeWidth="1"
                        />
                        <text
                          y="3"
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

          {/* Right Destination Inspector & Fast Travel Shortcuts */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-4">
            {/* Active Landmark Preview Card */}
            <div
              className="rounded-3xl border bg-[#252044]/65 p-6 backdrop-blur-md transition-all duration-300"
              style={{ borderColor: `${focusedLoc.accent}66` }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="rounded-full px-3 py-1 text-[11px] font-bold tracking-widest uppercase"
                  style={{
                    backgroundColor: `${focusedLoc.accent}22`,
                    color: focusedLoc.accent,
                  }}
                >
                  {focusedLoc.code} · {focusedLoc.rubricMarks}
                </span>
                {visitedLocations.includes(focusedLoc.id) && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#50E3D1]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Visited
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-display text-3xl tracking-wide text-[#FFF4E6]">
                {focusedLoc.districtName}
              </h3>
              <p className="text-xs font-bold tracking-[0.2em] text-[#50E3D1] uppercase">
                Academic Section: {focusedLoc.academicLabel}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#d5c7df]">
                {focusedLoc.shortSummary}
              </p>

              <button
                type="button"
                onClick={() => navigateToSection(focusedLoc.id)}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold tracking-wider text-[#151020] transition hover:brightness-110"
                style={{ backgroundColor: focusedLoc.accent }}
              >
                <Navigation className="h-4 w-4" />
                ENTER {focusedLoc.navLabel}
              </button>
            </div>

            {/* Direct Fast-Travel Directory */}
            <div className="rounded-3xl border border-white/12 bg-[#1e1736]/80 p-4">
              <div className="mb-2.5 px-1 text-[11px] font-bold tracking-[0.2em] text-[#FFF4E6]/70 uppercase">
                Direct District Shortcuts
              </div>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
                {CITY_LOCATIONS.map((loc) => {
                  const visited = visitedLocations.includes(loc.id)
                  const selected = loc.id === focusedLoc.id
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onMouseEnter={() => setHoveredId(loc.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => navigateToSection(loc.id)}
                      className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition ${
                        selected
                          ? 'border-white/30 bg-white/10 text-[#FFF4E6]'
                          : 'border-white/5 bg-white/[0.03] text-[#d5c7df] hover:border-white/20'
                      }`}
                    >
                      <span className="font-bold tracking-wide">
                        <span style={{ color: loc.accent }}>{loc.code}</span> · {loc.navLabel}
                      </span>
                      <span className="text-[10px] font-semibold text-[#50E3D1]">
                        {visited ? 'VISITED' : loc.rubricMarks}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
