import React, { memo, useEffect, useRef } from 'react'
import { useAppCore } from '../context/AppContext'
import { viceLensStore, type ViceLensFrame } from '../motion/viceLensStore'

const RIPPLE_SLOTS = [0, 1, 2, 3]
const NEURAL_ANCHORS = [
  { angle: 0.3, radius: 24 },
  { angle: 1.65, radius: 28 },
  { angle: 2.95, radius: 22 },
  { angle: 4.15, radius: 29 },
  { angle: 5.3, radius: 25 },
]

function buildSmoothSvgPath(pts: Array<{ x: number; y: number }>): string {
  if (pts.length < 2) return ''
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i].x + pts[i + 1].x) * 0.5
    const my = (pts[i].y + pts[i + 1].y) * 0.5
    d += ` Q ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`
  }
  const last = pts[pts.length - 1]
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`
  return d
}

/**
 * Vice Lens Viewport Overlay
 * Runs 100% outside React state via direct ref mutations synced to viceLensStore rAF frames.
 * - Minimal Cursor mode: crisp precision ring
 * - Vice Lens mode:
 *   - Thin optical portal bezel over Hero Night Reality Lens
 *   - Illuminated curved GPS navigation trail over N-City Map
 *   - Spotlight wash on About Me, orbital rings on Nebula Lab, neural pulses on Neuralverse,
 *     CV corner scan brackets on UrbanPulse AI, PR Mission Inspector pill, Project Scanner pill,
 *     and restrained click/water/signal ripples.
 */
export const ViceLensOverlay: React.FC = memo(() => {
  const {
    mode,
    introActive,
    resolvedTheme,
    cursorMode,
    cursorContextEffects,
    cursorGpsTrail,
    cursorClickEffects,
    reduceMotion,
  } = useAppCore()

  const active = mode === 'story' && !introActive && cursorMode !== 'native' && !reduceMotion

  const rigRef = useRef<HTMLDivElement | null>(null)
  const minimalRingRef = useRef<HTMLDivElement | null>(null)
  const streakRef = useRef<HTMLDivElement | null>(null)
  const realityRimRef = useRef<HTMLDivElement | null>(null)
  const spotlightRef = useRef<HTMLDivElement | null>(null)
  const cvFrameRef = useRef<HTMLDivElement | null>(null)
  const cvScanlineRef = useRef<HTMLDivElement | null>(null)
  const orbitalRef = useRef<SVGSVGElement | null>(null)
  const orbitOuterRef = useRef<SVGEllipseElement | null>(null)
  const orbitInnerRef = useRef<SVGEllipseElement | null>(null)
  const neuralRef = useRef<SVGSVGElement | null>(null)
  const neuralEdgesRef = useRef<Array<SVGLineElement | null>>([])
  const neuralNodesRef = useRef<Array<SVGCircleElement | null>>([])
  const neuralPulseARef = useRef<SVGCircleElement | null>(null)
  const neuralPulseBRef = useRef<SVGCircleElement | null>(null)
  const scannerRef = useRef<HTMLDivElement | null>(null)
  const scannerTagRef = useRef<HTMLDivElement | null>(null)
  const scannerTitleRef = useRef<HTMLDivElement | null>(null)
  const scannerCatRef = useRef<HTMLDivElement | null>(null)
  const gpsPathRef = useRef<SVGPathElement | null>(null)
  const gpsMarkerRef = useRef<SVGGElement | null>(null)
  const rippleRefs = useRef<Array<HTMLDivElement | null>>([])
  const lensTagRef = useRef<HTMLDivElement | null>(null)
  const rimStopARef = useRef<SVGStopElement | null>(null)
  const rimStopBRef = useRef<SVGStopElement | null>(null)
  const rimStopCRef = useRef<SVGStopElement | null>(null)

  useEffect(() => {
    if (!active) return

    const unsubscribe = viceLensStore.subscribe((f: ViceLensFrame) => {
      const rig = rigRef.current
      if (!rig) return

      if (!f.inside || f.isTouch || f.nativeFormOrText) {
        rig.style.opacity = '0'
        if (gpsPathRef.current) gpsPathRef.current.style.opacity = '0'
        if (gpsMarkerRef.current) gpsMarkerRef.current.style.opacity = '0'
        if (scannerRef.current) scannerRef.current.style.opacity = '0'
        return
      }

      rig.style.opacity = '1'
      rig.style.transform = `translate3d(${f.sx.toFixed(2)}px, ${f.sy.toFixed(2)}px, 0)`

      const isMinimal = cursorMode === 'minimal'
      const ctxOk = !isMinimal && cursorContextEffects

      // 1. Directional velocity light streak (appears only on brisk cursor motion)
      if (streakRef.current) {
        const stretch = Math.min(34, Math.max(0, (f.speed - 7) * 1.4))
        const streakOpacity = stretch > 2 ? Math.min(0.65, stretch / 34) : 0
        streakRef.current.style.opacity = streakOpacity.toFixed(3)
        if (streakOpacity > 0.01) {
          streakRef.current.style.width = `${12 + stretch}px`
          streakRef.current.style.transform = `translate3d(-100%, -50%, 0) rotate(${f.angle.toFixed(3)}rad)`
        }
      }

      // 2. Hero Reality-Shifting Portal Rim (pixel-synced with TropicalBackdrop Night clip-path)
      const lensScale = f.lensRadius / 130
      const wantHeroLens = !isMinimal && ctxOk && f.zone === 'hero-art' && f.lensRadius > 1
      if (realityRimRef.current) {
        if (lensScale > 0.02) {
          realityRimRef.current.style.opacity = Math.min(1, lensScale).toFixed(3)
          realityRimRef.current.style.transform = `translate3d(-50%, -50%, 0) scale(${lensScale.toFixed(3)})`
        } else {
          realityRimRef.current.style.opacity = '0'
        }
      }

      // 3. Minimal / Baseline Precision Halo (hides cleanly when a richer zone HUD is active)
      const hideBaseRing =
        wantHeroLens ||
        (ctxOk &&
          (f.zone === 'world-urbanpulse' ||
            f.zone === 'world-nebula' ||
            f.zone === 'world-neuralverse'))
      if (minimalRingRef.current) {
        minimalRingRef.current.style.opacity = hideBaseRing ? '0' : '1'
        const scale = 1 + Math.min(0.35, f.speed * 0.012)
        minimalRingRef.current.style.transform = `translate3d(-50%, -50%, 0) scale(${scale.toFixed(3)})`
        const defaultBorder =
          resolvedTheme === 'day'
            ? 'rgba(80,227,209,0.72)'
            : resolvedTheme === 'night'
              ? 'rgba(199,157,255,0.72)'
              : 'rgba(255,172,96,0.68)'
        minimalRingRef.current.style.borderColor =
          f.zone === 'contact-link' ? 'rgba(80,227,209,0.85)' : defaultBorder
      }

      // Dynamic cursor palette & Reality label synced to Day / Sunset / Night
      if (lensTagRef.current && rimStopARef.current && rimStopBRef.current && rimStopCRef.current) {
        if (resolvedTheme === 'day') {
          lensTagRef.current.textContent = 'VICE LENS · SUNSET REALITY'
          lensTagRef.current.style.color = '#FFF4E6'
          rimStopARef.current.setAttribute('stop-color', '#FFF4E6')
          rimStopBRef.current.setAttribute('stop-color', '#50E3D1')
          rimStopCRef.current.setAttribute('stop-color', '#FFAC60')
        } else if (resolvedTheme === 'night') {
          lensTagRef.current.textContent = 'VICE LENS · DAY REALITY'
          lensTagRef.current.style.color = '#C79DFF'
          rimStopARef.current.setAttribute('stop-color', '#C79DFF')
          rimStopBRef.current.setAttribute('stop-color', '#50E3D1')
          rimStopCRef.current.setAttribute('stop-color', '#FFF4E6')
        } else {
          lensTagRef.current.textContent = 'VICE LENS · NIGHT REALITY'
          lensTagRef.current.style.color = '#50E3D1'
          rimStopARef.current.setAttribute('stop-color', '#FF72B6')
          rimStopBRef.current.setAttribute('stop-color', '#FFAC60')
          rimStopCRef.current.setAttribute('stop-color', '#50E3D1')
        }
      }

      // 4. About Me: Restrained Photographic Warm Spotlight
      if (spotlightRef.current) {
        spotlightRef.current.style.opacity = ctxOk && f.zone === 'about-spotlight' ? '1' : '0'
      }

      // 5. UrbanPulse AI: Computer Vision Brackets & Vertical Scanline
      if (cvFrameRef.current) {
        const showCv = ctxOk && f.zone === 'world-urbanpulse'
        cvFrameRef.current.style.opacity = showCv ? '1' : '0'
        if (showCv && cvScanlineRef.current) {
          const yOffset = ((f.now * 0.045) % 44) - 22
          cvScanlineRef.current.style.transform = `translate3d(0, ${yOffset.toFixed(1)}px, 0)`
        }
      }

      // 6. Nebula Lab: Dual Rotating Holographic Orbital Rings
      if (orbitalRef.current) {
        const showOrbit = ctxOk && f.zone === 'world-nebula'
        orbitalRef.current.style.opacity = showOrbit ? '1' : '0'
        if (showOrbit) {
          const degA = (f.now * 0.042) % 360
          const degB = -((f.now * 0.031) % 360)
          if (orbitOuterRef.current) {
            orbitOuterRef.current.setAttribute('transform', `rotate(${degA.toFixed(1)} 45 45)`)
          }
          if (orbitInnerRef.current) {
            orbitInnerRef.current.setAttribute('transform', `rotate(${degB.toFixed(1)} 45 45)`)
          }
        }
      }

      // 7. Neuralverse: 5-Node Dynamic Neural Constellation + Signal Pulses
      if (neuralRef.current) {
        const showNeural = ctxOk && f.zone === 'world-neuralverse'
        neuralRef.current.style.opacity = showNeural ? '1' : '0'
        if (showNeural) {
          const t = f.now * 0.0018
          const lagX = Math.max(-10, Math.min(10, -f.vx * 0.7))
          const lagY = Math.max(-10, Math.min(10, -f.vy * 0.7))
          const coords = NEURAL_ANCHORS.map((node, i) => {
            const theta = node.angle + t * (i % 2 === 0 ? 0.55 : -0.45)
            return {
              x: 50 + Math.cos(theta) * node.radius + lagX * (0.4 + i * 0.1),
              y: 50 + Math.sin(theta) * node.radius + lagY * (0.4 + i * 0.1),
            }
          })
          coords.forEach((pt, i) => {
            const c = neuralNodesRef.current[i]
            if (c) {
              c.setAttribute('cx', pt.x.toFixed(1))
              c.setAttribute('cy', pt.y.toFixed(1))
            }
            const nextPt = coords[(i + 1) % coords.length]
            const edge = neuralEdgesRef.current[i]
            if (edge) {
              edge.setAttribute('x1', pt.x.toFixed(1))
              edge.setAttribute('y1', pt.y.toFixed(1))
              edge.setAttribute('x2', nextPt.x.toFixed(1))
              edge.setAttribute('y2', nextPt.y.toFixed(1))
            }
          })

          // Light signals racing smoothly between edges
          const phaseA = (f.now * 0.0022) % coords.length
          const idxA = Math.floor(phaseA)
          const fracA = phaseA - idxA
          const a1 = coords[idxA]
          const a2 = coords[(idxA + 1) % coords.length]
          if (neuralPulseARef.current) {
            neuralPulseARef.current.setAttribute('cx', (a1.x + (a2.x - a1.x) * fracA).toFixed(1))
            neuralPulseARef.current.setAttribute('cy', (a1.y + (a2.y - a1.y) * fracA).toFixed(1))
          }

          const phaseB = (phaseA + 2.5) % coords.length
          const idxB = Math.floor(phaseB)
          const fracB = phaseB - idxB
          const b1 = coords[idxB]
          const b2 = coords[(idxB + 1) % coords.length]
          if (neuralPulseBRef.current) {
            neuralPulseBRef.current.setAttribute('cx', (b1.x + (b2.x - b1.x) * fracB).toFixed(1))
            neuralPulseBRef.current.setAttribute('cy', (b1.y + (b2.y - b1.y) * fracB).toFixed(1))
          }
        }
      }

      // 8. Project Scanner & PR Mission Inspector contextual HUD (viewport-clamped, zero overflow)
      if (scannerRef.current && scannerTagRef.current && scannerTitleRef.current && scannerCatRef.current) {
        const isProject = ctxOk && f.zone === 'project-card' && f.projectName
        const isPr = ctxOk && f.zone === 'pr-card'
        if (isProject || isPr) {
          const vw = window.innerWidth
          const vh = window.innerHeight
          const cardW = 212
          const cardH = isProject ? 66 : 48
          const offsetX = f.sx + cardW + 26 > vw ? -(cardW + 18) : 20
          const offsetY = f.sy + cardH + 26 > vh ? -(cardH + 14) : 18
          const posX = Math.max(12, Math.min(vw - cardW - 12, f.sx + offsetX))
          const posY = Math.max(12, Math.min(vh - cardH - 12, f.sy + offsetY))

          scannerRef.current.style.opacity = '1'
          scannerRef.current.style.transform = `translate3d(${posX.toFixed(1)}px, ${posY.toFixed(1)}px, 0)`

          if (isProject) {
            scannerTagRef.current.textContent = 'VIEW PROJECT'
            scannerTagRef.current.style.color = f.accent
            scannerTitleRef.current.textContent = f.projectName.toUpperCase()
            scannerCatRef.current.textContent = f.projectCategory
            scannerCatRef.current.style.display = 'block'
          } else {
            scannerTagRef.current.textContent = 'INSPECT PR'
            scannerTagRef.current.style.color = '#50E3D1'
            scannerTitleRef.current.textContent = f.prNumber ? `MISSION LOG ${f.prNumber}` : 'VIEW DIFF & CHECKS'
            scannerCatRef.current.style.display = 'none'
          }
        } else {
          scannerRef.current.style.opacity = '0'
        }
      }

      // 9. GPS Route Trail over N-City Map
      if (gpsPathRef.current && gpsMarkerRef.current) {
        if (!isMinimal && cursorGpsTrail && f.zone === 'map-stage' && f.gpsTrail.length >= 2) {
          const newest = f.gpsTrail[f.gpsTrail.length - 1]
          const age = f.now - newest.t
          const alpha = Math.max(0, 1 - age / 850)
          gpsPathRef.current.setAttribute('d', buildSmoothSvgPath(f.gpsTrail))
          gpsPathRef.current.style.opacity = (alpha * 0.9).toFixed(3)

          const deg = (f.angle * 180) / Math.PI
          gpsMarkerRef.current.setAttribute(
            'transform',
            `translate(${f.sx.toFixed(1)}, ${f.sy.toFixed(1)}) rotate(${deg.toFixed(1)})`,
          )
          gpsMarkerRef.current.style.opacity = alpha.toFixed(3)
        } else {
          gpsPathRef.current.style.opacity = '0'
          gpsMarkerRef.current.style.opacity = '0'
        }
      }

      // 10. Pre-allocated Reusable Ripple Pool (Click / SpringSage Water / Contact Signal)
      RIPPLE_SLOTS.forEach((slot) => {
        const el = rippleRefs.current[slot]
        if (!el) return
        const evt = f.ripples[slot]
        if (!evt || (!cursorClickEffects && evt.kind === 'click')) {
          el.style.opacity = '0'
          return
        }
        const progress = Math.min(1, Math.max(0, (f.now - evt.t) / evt.duration))
        const easeOut = 1 - Math.pow(1 - progress, 3)
        const baseSize = evt.kind === 'water' ? 68 : evt.kind === 'signal' ? 58 : 48
        const scale = 0.25 + easeOut * (evt.kind === 'water' ? 1.5 : 1.15)
        const alpha = (1 - progress) * (evt.kind === 'water' ? 0.65 : 0.85)
        el.style.opacity = alpha.toFixed(3)
        el.style.width = `${baseSize}px`
        el.style.height = `${baseSize}px`
        el.style.borderColor = evt.accent
        el.style.transform = `translate3d(${evt.x.toFixed(1)}px, ${evt.y.toFixed(1)}px, 0) translate3d(-50%, -50%, 0) scale(${scale.toFixed(3)})`
      })
    })

    return unsubscribe
  }, [active, resolvedTheme, cursorMode, cursorContextEffects, cursorGpsTrail, cursorClickEffects])

  if (!active) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none"
    >
      {/* Full-viewport Lightweight SVG for GPS Route Trail */}
      <svg className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="vl-gps-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFAC60" stopOpacity="0.25" />
            <stop offset="55%" stopColor="#FF72B6" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#50E3D1" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path
          ref={gpsPathRef}
          d=""
          fill="none"
          stroke="url(#vl-gps-grad)"
          strokeWidth="2.2"
          strokeDasharray="6 5"
          strokeLinecap="round"
          style={{ opacity: 0 }}
        />
        <g ref={gpsMarkerRef} style={{ opacity: 0 }}>
          <polygon points="10,0 -5,-5 -2,0 -5,5" fill="#50E3D1" stroke="#151020" strokeWidth="1" />
        </g>
      </svg>

      {/* Reusable Click / Water / Signal Ripple Pool */}
      {RIPPLE_SLOTS.map((slot) => (
        <div
          key={slot}
          ref={(el) => {
            rippleRefs.current[slot] = el
          }}
          className="fixed top-0 left-0 rounded-full border will-change-transform"
          style={{ opacity: 0 }}
        />
      ))}

      {/* Viewport-Clamped Contextual HUD Pill (Project Scanner / PR Mission Inspector) */}
      <div
        ref={scannerRef}
        className="fixed top-0 left-0 w-[212px] rounded-xl border border-white/20 bg-[#140e22]/92 px-3 py-2 shadow-2xl backdrop-blur-md will-change-transform"
        style={{ opacity: 0 }}
      >
        <div
          ref={scannerTagRef}
          className="font-mono text-[9.5px] font-extrabold tracking-[0.22em] uppercase"
        />
        <div
          ref={scannerTitleRef}
          className="mt-0.5 truncate font-display text-base tracking-wide text-[#FFF4E6]"
        />
        <div
          ref={scannerCatRef}
          className="truncate text-[10.5px] font-medium text-[#d5c7df]"
        />
      </div>

      {/* Main Cursor Anchor Rig */}
      <div
        ref={rigRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{ opacity: 0 }}
      >
        {/* Velocity Directional Streak */}
        <div
          ref={streakRef}
          className="absolute top-0 left-0 h-[1.5px] origin-right rounded-full bg-gradient-to-r from-transparent via-[#FFAC60] to-[#50E3D1]"
          style={{ opacity: 0 }}
        />

        {/* Restrained Warm Spotlight (About Me Section) */}
        <div
          ref={spotlightRef}
          className="absolute top-0 left-0 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-200"
          style={{
            opacity: 0,
            background:
              'radial-gradient(circle, rgba(255,212,168,0.14) 0%, rgba(255,114,182,0.05) 45%, transparent 72%)',
          }}
        />

        {/* Subtle Default / Minimal Precision Ring */}
        <div
          ref={minimalRingRef}
          className="absolute top-0 left-0 h-5 w-5 rounded-full border will-change-transform"
          style={{ opacity: 0 }}
        />

        {/* Signature Hero Night Reality Portal Rim */}
        <div
          ref={realityRimRef}
          className="absolute top-0 left-0 h-[260px] w-[260px] will-change-transform"
          style={{ opacity: 0 }}
        >
          <svg viewBox="0 0 260 260" className="h-full w-full overflow-visible">
            <defs>
              <linearGradient id="vl-lens-rim" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop ref={rimStopARef} offset="0%" stopColor="#FF72B6" stopOpacity="0.92" />
                <stop ref={rimStopBRef} offset="50%" stopColor="#FFAC60" stopOpacity="0.75" />
                <stop ref={rimStopCRef} offset="100%" stopColor="#50E3D1" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            <circle
              cx="130"
              cy="130"
              r="129"
              fill="none"
              stroke="url(#vl-lens-rim)"
              strokeWidth="1.5"
            />
            <circle
              cx="130"
              cy="130"
              r="123"
              fill="none"
              stroke="rgba(255,244,230,0.18)"
              strokeWidth="0.75"
              strokeDasharray="3 7"
            />
            {/* Optical calibration ticks at cardinal points */}
            <line x1="130" y1="0" x2="130" y2="7" stroke="#50E3D1" strokeWidth="1.5" />
            <line x1="130" y1="253" x2="130" y2="260" stroke="#FF72B6" strokeWidth="1.5" />
            <line x1="0" y1="130" x2="7" y2="130" stroke="#FFAC60" strokeWidth="1.5" />
            <line x1="253" y1="130" x2="260" y2="130" stroke="#50E3D1" strokeWidth="1.5" />
          </svg>
          <div
            ref={lensTagRef}
            className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#50E3D1]/35 bg-[#120d1f]/88 px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.2em] text-[#50E3D1] uppercase"
          >
            VICE LENS · NIGHT REALITY
          </div>
        </div>

        {/* UrbanPulse AI: Computer Vision Brackets & Scanline */}
        <div
          ref={cvFrameRef}
          className="absolute top-0 left-0 h-14 w-16 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-150"
          style={{ opacity: 0 }}
        >
          <span className="absolute top-0 left-0 h-3 w-3 border-t-[1.5px] border-l-[1.5px] border-[#50E3D1]" />
          <span className="absolute top-0 right-0 h-3 w-3 border-t-[1.5px] border-r-[1.5px] border-[#FFAC60]" />
          <span className="absolute bottom-0 left-0 h-3 w-3 border-b-[1.5px] border-l-[1.5px] border-[#FFAC60]" />
          <span className="absolute right-0 bottom-0 h-3 w-3 border-r-[1.5px] border-b-[1.5px] border-[#50E3D1]" />
          <div
            ref={cvScanlineRef}
            className="absolute inset-x-1 top-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#50E3D1] to-transparent will-change-transform"
          />
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-[#140e22]/90 px-1.5 py-0.5 font-mono text-[8.5px] font-bold tracking-widest text-[#FFAC60] uppercase">
            CONCEPTUAL · CV SCAN
          </div>
        </div>

        {/* Nebula Lab: Dual Counter-Rotating Holographic Orbitals */}
        <svg
          ref={orbitalRef}
          viewBox="0 0 90 90"
          className="absolute top-0 left-0 h-[90px] w-[90px] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-150"
          style={{ opacity: 0 }}
        >
          <ellipse
            ref={orbitOuterRef}
            cx="45"
            cy="45"
            rx="34"
            ry="13"
            fill="none"
            stroke="#C79DFF"
            strokeOpacity="0.82"
            strokeWidth="1.2"
          />
          <ellipse
            ref={orbitInnerRef}
            cx="45"
            cy="45"
            rx="28"
            ry="11"
            fill="none"
            stroke="#50E3D1"
            strokeOpacity="0.72"
            strokeWidth="1.1"
            strokeDasharray="4 4"
          />
        </svg>

        {/* Neuralverse: Dynamic Interconnected Neural Network + Signal Pulses */}
        <svg
          ref={neuralRef}
          viewBox="0 0 100 100"
          className="absolute top-0 left-0 h-[100px] w-[100px] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-150"
          style={{ opacity: 0 }}
        >
          {NEURAL_ANCHORS.map((_, i) => (
            <line
              key={`edge-${i}`}
              ref={(el) => {
                neuralEdgesRef.current[i] = el
              }}
              stroke="#C79DFF"
              strokeOpacity="0.48"
              strokeWidth="1"
            />
          ))}
          {NEURAL_ANCHORS.map((_, i) => (
            <circle
              key={`node-${i}`}
              ref={(el) => {
                neuralNodesRef.current[i] = el
              }}
              r="2.4"
              fill={i % 2 === 0 ? '#FF72B6' : '#50E3D1'}
            />
          ))}
          <circle ref={neuralPulseARef} r="2.2" fill="#FFF4E6" />
          <circle ref={neuralPulseBRef} r="2" fill="#FFAC60" />
        </svg>
      </div>
    </div>
  )
})
