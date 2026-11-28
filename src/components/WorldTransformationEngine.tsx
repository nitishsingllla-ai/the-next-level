import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { type PersonalProject } from '../data/portfolioData'
import { useApp } from '../context/AppContext'

interface WorldTransformationEngineProps {
  project: PersonalProject
}

// Shared spline coordinates across 4 worlds so GSAP smoothly morphs one world into the next
const WORLD_SHAPES: Record<
  PersonalProject['id'],
  {
    splineA: string
    splineB: string
    splineC: string
    badge: string
    accent: string
    secondary: string
  }
> = {
  urbanpulse: {
    splineA: 'M 20 210 L 210 210 L 380 185 L 580 185 L 780 210',
    splineB: 'M 20 245 L 250 245 L 430 235 L 610 245 L 780 245',
    splineC: 'M 40 160 L 180 160 L 340 140 L 520 140 L 760 165',
    badge: 'CONCEPTUAL SMART-CITY SIMULATION · EDGE BUS MESH',
    accent: '#FFAC60',
    secondary: '#50E3D1',
  },
  springsage: {
    splineA: 'M 20 190 Q 170 80 340 155 T 620 120 T 780 175',
    splineB: 'M 20 235 Q 190 140 370 205 T 640 180 T 780 225',
    splineC: 'M 20 145 Q 150 45 310 115 T 590 85 T 780 135',
    badge: 'ILLUSTRATIVE WATERSHED DEMO · TOPOGRAPHIC RECHARGE',
    accent: '#50E3D1',
    secondary: '#FFAC60',
  },
  nebula: {
    splineA: 'M 20 140 C 180 140, 240 210, 400 180 C 560 150, 620 220, 780 140',
    splineB: 'M 20 200 C 180 240, 260 130, 400 180 C 540 230, 620 140, 780 200',
    splineC: 'M 20 95 C 210 95, 290 175, 400 175 C 510 175, 590 95, 780 95',
    badge: 'LIVE GROQ LPU TOKEN STREAM ARCHITECTURE',
    accent: '#9254DE',
    secondary: '#50E3D1',
  },
  neuralverse: {
    splineA: 'M 110 180 L 290 95 L 490 125 L 680 180',
    splineB: 'M 110 180 L 290 250 L 490 235 L 680 180',
    splineC: 'M 290 95 L 490 235 M 290 250 L 490 125',
    badge: 'INTERACTIVE TRANSFORMER MANIFOLD VISUALIZER',
    accent: '#FF72B6',
    secondary: '#9254DE',
  },
}

export const WorldTransformationEngine: React.FC<WorldTransformationEngineProps> = ({
  project,
}) => {
  const { reduceMotion, resolvedQuality } = useApp()
  const pathARef = useRef<SVGPathElement | null>(null)
  const pathBRef = useRef<SVGPathElement | null>(null)
  const pathCRef = useRef<SVGPathElement | null>(null)
  const sceneOverlayRef = useRef<SVGGElement | null>(null)

  const shape = WORLD_SHAPES[project.id]

  useEffect(() => {
    if (!pathARef.current || !pathBRef.current || !pathCRef.current) return
    const dur = reduceMotion ? 0 : 0.95

    gsap.to(pathARef.current, {
      attr: { d: shape.splineA },
      stroke: shape.accent,
      duration: dur,
      ease: 'power3.inOut',
    })
    gsap.to(pathBRef.current, {
      attr: { d: shape.splineB },
      stroke: shape.secondary,
      duration: dur,
      ease: 'power3.inOut',
    })
    gsap.to(pathCRef.current, {
      attr: { d: shape.splineC },
      stroke: shape.accent,
      duration: dur,
      ease: 'power3.inOut',
    })

    if (sceneOverlayRef.current && !reduceMotion) {
      gsap.fromTo(
        sceneOverlayRef.current,
        { opacity: 0, scale: 0.96, transformOrigin: '50% 50%' },
        { opacity: 1, scale: 1, duration: 0.65, ease: 'power2.out' },
      )
    }
  }, [project.id, shape, reduceMotion])

  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-white/15 shadow-2xl transition-colors duration-700"
      style={{
        background: `linear-gradient(135deg, ${project.palette.bgFrom} 0%, ${project.palette.bgTo} 100%)`,
      }}
    >
      {/* Top World Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#151020]/60 px-5 py-3 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: shape.accent }}
          />
          <span className="text-[11px] font-extrabold tracking-[0.2em] text-[#FFF4E6] uppercase">
            WORLD TRANSFORMATION ENGINE · {project.missionTitle}
          </span>
        </div>
        <span className="rounded-full border border-white/15 bg-[#151020]/80 px-3 py-0.5 text-[10px] font-bold tracking-wider text-[#50E3D1] uppercase">
          {shape.badge}
        </span>
      </div>

      {/* Morphing SVG Environmental Stage */}
      <div className="relative aspect-[16/7] min-h-[230px] w-full">
        <svg
          viewBox="0 0 800 300"
          className="h-full w-full"
          role="img"
          aria-label={`Interactive environmental visualization for ${project.name}`}
        >
          <defs>
            <radialGradient id="world-ambient" cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor={shape.accent} stopOpacity="0.24" />
              <stop offset="100%" stopColor="#151020" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="800" height="300" fill="url(#world-ambient)" />

          {/* Subtle Grid */}
          <g stroke="#FFF4E6" strokeOpacity="0.05">
            {[100, 200, 300, 400, 500, 600, 700].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="300" />
            ))}
            {[60, 120, 180, 240].map((y) => (
              <line key={y} x1="0" y1={y} x2="800" y2={y} />
            ))}
          </g>

          {/* Shared Morphing Splines */}
          <path
            ref={pathCRef}
            d={shape.splineC}
            fill="none"
            stroke={shape.accent}
            strokeOpacity="0.35"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <path
            ref={pathARef}
            d={shape.splineA}
            fill="none"
            stroke={shape.accent}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            ref={pathBRef}
            d={shape.splineB}
            fill="none"
            stroke={shape.secondary}
            strokeWidth="3"
            strokeOpacity="0.85"
            strokeLinecap="round"
          />

          {/* Flowing Signal Particle along Primary Spline (skipped in lite / reduced motion) */}
          {!reduceMotion && resolvedQuality !== 'lite' && (
            <circle r="5" fill="#FFF4E6">
              <animateMotion dur="3.4s" repeatCount="indefinite" path={shape.splineA} />
            </circle>
          )}

          {/* World-Specific Environmental Landmarks */}
          <g ref={sceneOverlayRef}>
            {project.id === 'urbanpulse' && (
              <g>
                {/* City Silhouette Blocks */}
                <g fill="#151020" fillOpacity="0.85" stroke="#FFAC60" strokeOpacity="0.25">
                  <rect x="65" y="75" width="52" height="80" rx="4" />
                  <rect x="132" y="52" width="44" height="103" rx="4" />
                  <rect x="290" y="65" width="58" height="75" rx="4" />
                  <rect x="605" y="55" width="66" height="90" rx="4" />
                </g>
                {/* Moving Transit Buses */}
                <g transform="translate(185, 194)">
                  <rect width="48" height="22" rx="5" fill="#FFAC60" />
                  <rect x="6" y="4" width="14" height="7" rx="1.5" fill="#151020" />
                  <rect x="24" y="4" width="16" height="7" rx="1.5" fill="#151020" />
                  <circle cx="11" cy="22" r="4" fill="#FFF4E6" />
                  <circle cx="37" cy="22" r="4" fill="#FFF4E6" />
                </g>
                <g transform="translate(505, 169)">
                  <rect width="48" height="22" rx="5" fill="#50E3D1" />
                  <rect x="6" y="4" width="14" height="7" rx="1.5" fill="#151020" />
                  <rect x="24" y="4" width="16" height="7" rx="1.5" fill="#151020" />
                </g>
                {/* Conceptual Vision Bounding Box */}
                <g transform="translate(360, 198)">
                  <rect
                    width="82"
                    height="36"
                    rx="4"
                    fill="#FF72B6"
                    fillOpacity="0.15"
                    stroke="#FF72B6"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                  />
                  <text x="41" y="-6" textAnchor="middle" fill="#FF72B6" fontSize="9.5" fontWeight="700">
                    [CONCEPT] POTHOLE 0.91
                  </text>
                </g>
              </g>
            )}

            {project.id === 'springsage' && (
              <g>
                {/* Mountain Peaks */}
                <polygon
                  points="30,220 165,65 305,220"
                  fill="#17383b"
                  fillOpacity="0.8"
                  stroke="#50E3D1"
                  strokeOpacity="0.3"
                />
                <polygon
                  points="230,235 415,50 610,235"
                  fill="#122d33"
                  fillOpacity="0.85"
                  stroke="#50E3D1"
                  strokeOpacity="0.35"
                />
                <polygon
                  points="495,225 655,75 785,225"
                  fill="#17383b"
                  fillOpacity="0.8"
                  stroke="#FFAC60"
                  strokeOpacity="0.3"
                />
                {/* Conceptual Recharge Zone Halo */}
                <circle
                  cx="415"
                  cy="165"
                  r="34"
                  fill="#50E3D1"
                  fillOpacity="0.16"
                  stroke="#50E3D1"
                  strokeDasharray="5 4"
                />
                <text x="415" y="168" textAnchor="middle" fill="#FFF4E6" fontSize="9.5" fontWeight="700">
                  RECHARGE ZONE (DEMO)
                </text>
              </g>
            )}

            {project.id === 'nebula' && (
              <g>
                {/* Holographic LPU Core */}
                <g transform="translate(400, 175)">
                  <circle r="46" fill="#9254DE" fillOpacity="0.2" stroke="#9254DE" strokeWidth="2" />
                  <circle r="28" fill="#151020" stroke="#50E3D1" strokeWidth="2" />
                  <text y="4" textAnchor="middle" fill="#FFF4E6" fontSize="11" fontWeight="700">
                    GROQ LPU
                  </text>
                </g>
                {/* Token Stream Pills */}
                <g>
                  <rect x="115" y="124" width="66" height="22" rx="6" fill="#151020" stroke="#50E3D1" />
                  <text x="148" y="139" textAnchor="middle" fill="#50E3D1" fontSize="10" fontWeight="700">
                    Prompt
                  </text>
                  <rect x="595" y="124" width="110" height="22" rx="6" fill="#151020" stroke="#9254DE" />
                  <text x="650" y="139" textAnchor="middle" fill="#FFF4E6" fontSize="10" fontWeight="700">
                    Live Tokens/s
                  </text>
                </g>
              </g>
            )}

            {project.id === 'neuralverse' && (
              <g>
                {[
                  { x: 110, y: 180, label: 'TOKENS', color: '#FF72B6' },
                  { x: 290, y: 95, label: 'EMBEDDINGS', color: '#9254DE' },
                  { x: 290, y: 250, label: 'POSITION', color: '#50E3D1' },
                  { x: 490, y: 125, label: 'ATTENTION', color: '#FFAC60' },
                  { x: 490, y: 235, label: 'SOFTMAX', color: '#FF72B6' },
                  { x: 680, y: 180, label: 'NEXT TOKEN', color: '#50E3D1' },
                ].map((n) => (
                  <g key={n.label} transform={`translate(${n.x}, ${n.y})`}>
                    <circle r="20" fill="#151020" stroke={n.color} strokeWidth="2.5" />
                    <circle r="7" fill={n.color} />
                    <text y="34" textAnchor="middle" fill="#FFF4E6" fontSize="9.5" fontWeight="700">
                      {n.label}
                    </text>
                  </g>
                ))}
              </g>
            )}
          </g>
        </svg>
      </div>
    </div>
  )
}
