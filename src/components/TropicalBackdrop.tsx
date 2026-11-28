import React, { useEffect, useRef } from 'react'
import { useApp } from '../context/AppContext'
import { attachCssParallax } from '../motion/motionEngine'

interface TropicalBackdropProps {
  interactiveParallax?: boolean
}

export const TropicalBackdrop: React.FC<TropicalBackdropProps> = ({
  interactiveParallax = true,
}) => {
  const { theme, resolvedQuality, reduceMotion } = useApp()
  const rootRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const enabled = interactiveParallax && !reduceMotion && resolvedQuality !== 'lite'
    return attachCssParallax(rootRef.current, enabled)
  }, [interactiveParallax, reduceMotion, resolvedQuality])

  // Theme grading applied cleanly via GPU-friendly opacity & CSS gradients
  const themeTint =
    theme === 'sunrise'
      ? 'linear-gradient(180deg, rgba(255,172,96,0.22) 0%, rgba(255,114,182,0.12) 45%, rgba(21,16,32,0.88) 100%)'
      : theme === 'midnight'
        ? 'linear-gradient(180deg, rgba(10,12,36,0.72) 0%, rgba(28,18,62,0.52) 48%, rgba(15,11,26,0.94) 100%)'
        : 'linear-gradient(180deg, rgba(21,16,32,0.34) 0%, rgba(37,32,68,0.18) 46%, rgba(21,16,32,0.92) 100%)'

  const skyImageFilter =
    theme === 'midnight'
      ? 'brightness(0.62) saturate(1.15) hue-rotate(12deg)'
      : theme === 'sunrise'
        ? 'brightness(1.06) saturate(1.08) sepia(0.12)'
        : 'brightness(0.95) saturate(1.08)'

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      style={{ '--px': '0', '--py': '0' } as React.CSSProperties}
    >
      {/* Layer 1–6: Illustrated 2.5D Coastal Skyline (sky, sunset glow, skyline, waterfront) */}
      <div
        className="absolute inset-[-2%] will-change-transform"
        style={{
          transform:
            reduceMotion || resolvedQuality === 'lite'
              ? 'none'
              : 'translate3d(calc(var(--px) * -10px), calc(var(--py) * -5px), 0) scale(1.03)',
          transition: 'transform 0.12s linear',
        }}
      >
        <img
          src="/assets/art/ncity-hero-1600.jpg"
          srcSet="/assets/art/ncity-hero-800.jpg 800w, /assets/art/ncity-hero-1600.jpg 1600w"
          sizes="100vw"
          alt=""
          width={1600}
          height={900}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-center transition-[filter] duration-700"
          style={{ filter: skyImageFilter }}
        />
      </div>

      {/* Atmospheric Theme Grading Scrim */}
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{ background: themeTint }}
      />

      {/* Layer 7: Subtle Foreground Silhouetted Palm Fronds (Edge Framing, GPU transform only) */}
      {resolvedQuality !== 'lite' && (
        <div
          className="absolute inset-0 will-change-transform"
          style={{
            transform: reduceMotion
              ? 'none'
              : 'translate3d(calc(var(--px) * -18px), calc(var(--py) * -7px), 0)',
          }}
        >
          <svg
            viewBox="0 0 240 320"
            className="animate-palm absolute bottom-0 -left-10 h-[38%] w-auto opacity-85 sm:left-0"
          >
            <path d="M55 320 Q72 210 105 110 L116 112 Q86 210 74 320 Z" fill="#0d0916" />
            <g fill="#0d0916">
              <path d="M110 112 Q55 80 12 105 Q58 102 106 120 Z" />
              <path d="M110 110 Q66 52 26 48 Q74 72 108 114 Z" />
              <path d="M112 108 Q108 48 92 14 Q120 56 116 108 Z" />
              <path d="M114 110 Q160 62 204 72 Q158 84 116 114 Z" />
              <path d="M114 115 Q172 104 218 134 Q166 122 112 120 Z" />
            </g>
          </svg>
        </div>
      )}

      {/* Subtle Bottom Horizon Fade into Next Section */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#151020] to-transparent" />
    </div>
  )
}
