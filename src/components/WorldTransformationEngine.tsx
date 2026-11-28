import React, { memo, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { type PersonalProject } from '../data/portfolioData'
import { MOTION_EASE, MOTION_TIMING, setActiveWorldTimeline } from '../motion/motionEngine'
import { useAppCore } from '../context/AppContext'

interface WorldTransformationEngineProps {
  project: PersonalProject
}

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
    splineA: 'M 10 235 L 240 235 L 440 218 L 660 218 L 990 235',
    splineB: 'M 10 270 L 290 270 L 490 258 L 710 270 L 990 270',
    splineC: 'M 40 185 L 220 185 L 420 165 L 650 165 L 950 190',
    badge: 'CONCEPTUAL SMART-CITY OVERLAY · BUS FLEET TELEMETRY',
    accent: '#FFAC60',
    secondary: '#50E3D1',
  },
  springsage: {
    splineA: 'M 10 210 Q 210 100 420 180 T 760 140 T 990 200',
    splineB: 'M 10 260 Q 240 165 450 230 T 790 200 T 990 250',
    splineC: 'M 10 160 Q 190 65 390 135 T 730 100 T 990 155',
    badge: 'ILLUSTRATIVE WATERSHED OVERLAY · TOPOGRAPHIC CONTOURS',
    accent: '#50E3D1',
    secondary: '#FFAC60',
  },
  nebula: {
    splineA: 'M 10 165 C 220 165, 310 235, 500 200 C 690 165, 780 235, 990 165',
    splineB: 'M 10 230 C 220 270, 320 150, 500 200 C 680 250, 780 150, 990 230',
    splineC: 'M 10 115 C 260 115, 350 195, 500 195 C 650 195, 740 115, 990 115',
    badge: 'GROQ LPU TOKEN STREAM VISUALIZATION',
    accent: '#C79DFF',
    secondary: '#50E3D1',
  },
  neuralverse: {
    splineA: 'M 140 200 L 360 110 L 630 145 L 850 200',
    splineB: 'M 140 200 L 360 275 L 630 255 L 850 200',
    splineC: 'M 360 110 L 630 255 M 360 275 L 630 145',
    badge: 'CONCEPTUAL TRANSFORMER PATHWAYS',
    accent: '#FF72B6',
    secondary: '#C79DFF',
  },
}

export const WorldTransformationEngine: React.FC<WorldTransformationEngineProps> = memo(({
  project,
}) => {
  const { reduceMotion, resolvedQuality } = useAppCore()
  const containerRef = useRef<HTMLDivElement | null>(null)
  const pathARef = useRef<SVGPathElement | null>(null)
  const pathBRef = useRef<SVGPathElement | null>(null)
  const pathCRef = useRef<SVGPathElement | null>(null)
  const imageRef = useRef<HTMLImageElement | null>(null)
  const overlayRef = useRef<SVGGElement | null>(null)
  const [offscreenPaused, setOffscreenPaused] = useState(false)

  const shape = WORLD_SHAPES[project.id]

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setOffscreenPaused(!entry.isIntersecting),
      { threshold: 0.02 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!pathARef.current || !pathBRef.current || !pathCRef.current) return

    if (reduceMotion) {
      pathARef.current.setAttribute('d', shape.splineA)
      pathBRef.current.setAttribute('d', shape.splineB)
      pathCRef.current.setAttribute('d', shape.splineC)
      return
    }

    const tl = gsap.timeline({
      defaults: { ease: MOTION_EASE.camera },
    })

    tl.to(
      pathARef.current,
      { attr: { d: shape.splineA }, stroke: shape.accent, duration: MOTION_TIMING.world },
      0,
    )
      .to(
        pathBRef.current,
        { attr: { d: shape.splineB }, stroke: shape.secondary, duration: MOTION_TIMING.world },
        0,
      )
      .to(
        pathCRef.current,
        { attr: { d: shape.splineC }, stroke: shape.accent, duration: MOTION_TIMING.world },
        0,
      )

    if (imageRef.current) {
      tl.fromTo(
        imageRef.current,
        { opacity: 0.55 },
        { opacity: 0.88, duration: 0.52, ease: MOTION_EASE.smoothOut },
        0,
      )
    }

    if (overlayRef.current) {
      tl.fromTo(
        overlayRef.current,
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.42, ease: MOTION_EASE.smoothOut },
        0.12,
      )
    }

    setActiveWorldTimeline(tl)
    return () => {
      tl.kill()
    }
  }, [project.id, shape, reduceMotion])

  return (
    <div
      ref={containerRef}
      data-paused={offscreenPaused ? 'true' : 'false'}
      className="relative overflow-hidden rounded-3xl ring-1 ring-white/15 shadow-lg"
      style={{
        background: `linear-gradient(135deg, ${project.palette.bgFrom} 0%, ${project.palette.bgTo} 100%)`,
      }}
    >
      {/* Top World Status Strip */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 bg-[#151020]/90 px-5 py-3">
        <div className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: shape.accent }}
          />
          <span className="text-[11px] font-extrabold tracking-[0.2em] text-[#FFF4E6] uppercase">
            WORLD TRANSFORMATION ENGINE · {project.missionTitle}
          </span>
        </div>
        <span className="text-[10px] font-bold tracking-wider text-[#50E3D1] uppercase">
          {shape.badge}
        </span>
      </div>

      {/* Layered Original World Artwork + Morphing Vector Stage */}
      <div className="relative aspect-[16/7] min-h-[250px] w-full overflow-hidden">
        <img
          ref={imageRef}
          src={project.artworkUrl}
          alt={`${project.name} environmental illustration`}
          width={1280}
          height={720}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-85"
        />

        {/* Editorial Legibility Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#151020]/90 via-[#151020]/35 to-[#151020]/50"
        />

        {/* Morphing SVG Vector Splines & World-Specific Conceptual Overlays */}
        <svg
          viewBox="0 0 1000 350"
          className="relative z-10 h-full w-full"
          role="img"
          aria-label={`Conceptual world overlay for ${project.name}`}
        >
          <path
            ref={pathCRef}
            d={shape.splineC}
            fill="none"
            stroke={shape.accent}
            strokeOpacity="0.4"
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
            strokeOpacity="0.88"
            strokeLinecap="round"
          />

          <g ref={overlayRef}>
            {project.id === 'urbanpulse' && (
              <g>
                {/* Animated Transit Bus moving smoothly via CSS transform */}
                <g
                  className={
                    reduceMotion || resolvedQuality === 'lite' ? '' : 'animate-bus-glide'
                  }
                  transform="translate(260, 212)"
                >
                  <rect width="64" height="26" rx="6" fill="#FFAC60" stroke="#151020" strokeWidth="2" />
                  <rect x="8" y="5" width="18" height="8" rx="1.5" fill="#151020" />
                  <rect x="31" y="5" width="22" height="8" rx="1.5" fill="#151020" />
                  <circle cx="14" cy="26" r="5" fill="#FFF4E6" />
                  <circle cx="50" cy="26" r="5" fill="#FFF4E6" />
                </g>

                {/* Conceptual Vision Detection Marker */}
                <g transform="translate(520, 198)">
                  <rect
                    width="110"
                    height="40"
                    rx="6"
                    fill="#151020"
                    fillOpacity="0.72"
                    stroke="#50E3D1"
                    strokeWidth="2"
                    strokeDasharray="5 3"
                  />
                  <text
                    x="55"
                    y="-7"
                    textAnchor="middle"
                    fill="#50E3D1"
                    fontSize="10"
                    fontWeight="700"
                  >
                    [CONCEPTUAL] EDGE AI PIN
                  </text>
                  <text
                    x="55"
                    y="24"
                    textAnchor="middle"
                    fill="#FFF4E6"
                    fontSize="10"
                    fontWeight="700"
                  >
                    GPS · TIMESTAMP
                  </text>
                </g>
              </g>
            )}

            {project.id === 'springsage' && (
              <g>
                <circle
                  cx="500"
                  cy="185"
                  r="42"
                  fill="#151020"
                  fillOpacity="0.55"
                  stroke="#50E3D1"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
                <text
                  x="500"
                  y="189"
                  textAnchor="middle"
                  fill="#FFF4E6"
                  fontSize="10.5"
                  fontWeight="700"
                >
                  RECHARGE ZONE (DEMO)
                </text>
              </g>
            )}

            {project.id === 'nebula' && (
              <g transform="translate(500, 195)">
                <circle r="48" fill="#151020" fillOpacity="0.78" stroke="#C79DFF" strokeWidth="2.5" />
                <text y="-4" textAnchor="middle" fill="#50E3D1" fontSize="11" fontWeight="700">
                  GROQ LPU
                </text>
                <text y="12" textAnchor="middle" fill="#FFF4E6" fontSize="9.5" fontWeight="600">
                  Live Streaming
                </text>
              </g>
            )}

            {project.id === 'neuralverse' && (
              <g>
                {[
                  { x: 140, y: 200, label: 'TOKENS', color: '#FF72B6' },
                  { x: 360, y: 110, label: 'EMBEDDINGS', color: '#C79DFF' },
                  { x: 360, y: 275, label: 'POSITION', color: '#50E3D1' },
                  { x: 630, y: 145, label: 'ATTENTION', color: '#FFAC60' },
                  { x: 630, y: 255, label: 'SOFTMAX', color: '#FF72B6' },
                  { x: 850, y: 200, label: 'OUTPUT', color: '#50E3D1' },
                ].map((n) => (
                  <g key={n.label} transform={`translate(${n.x}, ${n.y})`}>
                    <circle r="22" fill="#151020" fillOpacity="0.88" stroke={n.color} strokeWidth="2.5" />
                    <circle r="7" fill={n.color} />
                    <text y="36" textAnchor="middle" fill="#FFF4E6" fontSize="10" fontWeight="700">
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
})
