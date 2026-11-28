import React, { memo, useEffect, useRef, useState } from 'react'
import { useAppCore } from '../context/AppContext'
import { attachCssParallax } from '../motion/motionEngine'
import { viceLensStore } from '../motion/viceLensStore'
import { BayCinemagraphCanvas } from './BayCinemagraphCanvas'

interface TropicalBackdropProps {
  interactiveParallax?: boolean
  cameraRef?: React.RefObject<HTMLDivElement | null>
  atmosRef?: React.RefObject<HTMLDivElement | null>
}

export const TropicalBackdrop: React.FC<TropicalBackdropProps> = memo(
  ({ interactiveParallax = true, cameraRef, atmosRef }) => {
    const {
      theme,
      resolvedQuality,
      reduceMotion,
      pauseBackground,
      introActive,
      cursorMode,
      cursorContextEffects,
    } = useAppCore()
    const rootRef = useRef<HTMLDivElement | null>(null)
    const parallaxBoxRef = useRef<HTMLDivElement | null>(null)
    const nightLayerRef = useRef<HTMLDivElement | null>(null)
    const [offscreenPaused, setOffscreenPaused] = useState(false)

    const motionPaused = reduceMotion || pauseBackground || resolvedQuality === 'lite'
    const isFinePointer =
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(any-pointer: fine)')?.matches ?? true)
    const lensEnabled =
      !introActive &&
      !reduceMotion &&
      isFinePointer &&
      cursorMode === 'vice-lens' &&
      cursorContextEffects

    useEffect(() => {
      const enabled = interactiveParallax && !motionPaused && !offscreenPaused
      return attachCssParallax(rootRef.current, enabled)
    }, [interactiveParallax, motionPaused, offscreenPaused])

    // Pause hero environmental animations when homepage scrolls out of viewport
    useEffect(() => {
      const el = rootRef.current
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          setOffscreenPaused(!entry.isIntersecting)
        },
        { threshold: 0.02 },
      )
      observer.observe(el)
      return () => observer.disconnect()
    }, [])

    // Sub-pixel synchronized Night Reality Lens reveal clipped cleanly via GPU clip-path
    useEffect(() => {
      const nightLayer = nightLayerRef.current
      const box = parallaxBoxRef.current
      if (!nightLayer || !box) return

      if (!lensEnabled || offscreenPaused) {
        nightLayer.style.opacity = '0'
        nightLayer.style.clipPath = 'circle(0px at 50% 50%)'
        return
      }

      const unsub = viceLensStore.subscribe((f) => {
        if (f.lensRadius < 1) {
          nightLayer.style.opacity = '0'
          nightLayer.style.clipPath = 'circle(0px at 50% 50%)'
          return
        }

        const rect = box.getBoundingClientRect()
        if (rect.width <= 0 || rect.height <= 0) return

        const scaleX = box.offsetWidth / rect.width
        const localX = (f.sx - rect.left) * scaleX
        const localY = (f.sy - rect.top) * (box.offsetHeight / rect.height)
        const localR = f.lensRadius * scaleX

        nightLayer.style.opacity = Math.min(1, f.lensRadius / 24).toFixed(3)
        nightLayer.style.clipPath = `circle(${localR.toFixed(1)}px at ${localX.toFixed(1)}px ${localY.toFixed(1)}px)`
      })

      return unsub
    }, [lensEnabled, offscreenPaused])

    // Subtle atmospheric theme grading — preserves bright sunset, pink clouds & golden city!
    const themeTint =
      theme === 'sunrise'
        ? 'linear-gradient(180deg, rgba(255,184,112,0.10) 0%, rgba(255,134,174,0.04) 48%, rgba(21,16,32,0.44) 100%)'
        : theme === 'midnight'
          ? 'linear-gradient(180deg, rgba(8,10,34,0.58) 0%, rgba(22,15,54,0.42) 50%, rgba(15,11,26,0.78) 100%)'
          : 'linear-gradient(180deg, rgba(21,16,32,0.04) 0%, rgba(37,32,68,0.02) 52%, rgba(21,16,32,0.46) 100%)'

    return (
      <div
        ref={rootRef}
        data-paused={offscreenPaused || motionPaused ? 'true' : 'false'}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
        style={{ '--px': '0', '--py': '0' } as React.CSSProperties}
      >
        {/* GPU Camera Layer with 1:1 locked Bay Cinemagraph & Night Reality Reveal */}
        <div ref={cameraRef} className="absolute inset-0 will-change-transform">
          <div
            ref={parallaxBoxRef}
            className="absolute inset-[-2.5%] will-change-transform"
            style={{
              transform: motionPaused
                ? 'none'
                : 'translate3d(calc(var(--px) * -10px), calc(var(--py) * -4px), 0) scale(1.03)',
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
              className="h-full w-full object-cover object-center"
            />

            {/* Real painted bay-water optical ripple layer locked 1:1 over the artwork */}
            <BayCinemagraphCanvas
              src="/assets/art/ncity-hero-1600.jpg"
              active={!motionPaused}
              paused={offscreenPaused || motionPaused}
            />

            {/* Matching Neon Nighttime N-City Artwork revealed exclusively inside Vice Lens */}
            {lensEnabled && (
              <div
                ref={nightLayerRef}
                className="pointer-events-none absolute inset-0"
                style={{ opacity: 0, clipPath: 'circle(0px at 50% 50%)' }}
              >
                <img
                  src="/assets/art/ncity-hero-night-1600.jpg"
                  srcSet="/assets/art/ncity-hero-night-800.jpg 800w, /assets/art/ncity-hero-night-1600.jpg 1600w"
                  sizes="100vw"
                  alt=""
                  width={1600}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            )}
          </div>
        </div>

        {/* Soft Atmospheric Sun Rays & Slow Cloud Warmth */}
        <div ref={atmosRef} className="absolute inset-0">
          {!motionPaused && (
            <div
              className="hero-cloud-veil absolute inset-x-[-8%] top-[2%] h-[36%] opacity-30 mix-blend-screen will-change-transform"
              style={{
                background:
                  'radial-gradient(ellipse 46% 42% at 24% 48%, rgba(255,216,170,0.34), transparent 74%), radial-gradient(ellipse 40% 34% at 68% 32%, rgba(255,140,185,0.22), transparent 72%)',
              }}
            />
          )}

          <div
            className={motionPaused ? 'absolute inset-0 opacity-45' : 'hero-sun-pulse absolute inset-0 mix-blend-screen'}
            style={{
              background:
                theme === 'midnight'
                  ? 'radial-gradient(circle 420px at 78% 42%, rgba(80,227,209,0.16), transparent 72%)'
                  : 'radial-gradient(circle 520px at 11% 52%, rgba(255,184,110,0.28), rgba(255,114,182,0.10) 48%, transparent 74%)',
            }}
          />
        </div>

        {/* Light Theme Tint — leaves bright sunset & coastline vivid */}
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{ background: themeTint }}
        />

        {/* Localized Left-Side Contrast Gradient behind Typography & Introduction Only */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgba(16,11,26,0.82) 0%, rgba(16,11,26,0.52) 34%, rgba(16,11,26,0.12) 56%, rgba(16,11,26,0) 76%)',
          }}
        />

        {/* Clean Bottom Transition Horizon Fade */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#151020] to-transparent" />
      </div>
    )
  },
)
