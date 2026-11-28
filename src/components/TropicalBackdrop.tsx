import React, { memo, useEffect, useRef, useState } from 'react'
import { useAppCore } from '../context/AppContext'
import { type ResolvedTheme } from '../data/portfolioData'
import { attachCssParallax } from '../motion/motionEngine'
import { viceLensStore } from '../motion/viceLensStore'
import { computeCelestialMetrics, useNCityClock } from '../time/timeEngine'
import { BayCinemagraphCanvas } from './BayCinemagraphCanvas'

interface TropicalBackdropProps {
  interactiveParallax?: boolean
  cameraRef?: React.RefObject<HTMLDivElement | null>
  atmosRef?: React.RefObject<HTMLDivElement | null>
}

const ARTWORK_MAP: Record<ResolvedTheme, { src: string; srcSet: string }> = {
  day: {
    src: '/assets/art/ncity-hero-day-1600.jpg',
    srcSet: '/assets/art/ncity-hero-day-800.jpg 800w, /assets/art/ncity-hero-day-1600.jpg 1600w',
  },
  sunset: {
    src: '/assets/art/ncity-hero-1600.jpg',
    srcSet: '/assets/art/ncity-hero-800.jpg 800w, /assets/art/ncity-hero-1600.jpg 1600w',
  },
  night: {
    src: '/assets/art/ncity-hero-night-1600.jpg',
    srcSet: '/assets/art/ncity-hero-night-800.jpg 800w, /assets/art/ncity-hero-night-1600.jpg 1600w',
  },
}

const LENS_PAIR_MAP: Record<ResolvedTheme, ResolvedTheme> = {
  day: 'sunset',
  sunset: 'night',
  night: 'day',
}

export const TropicalBackdrop: React.FC<TropicalBackdropProps> = memo(
  ({ interactiveParallax = true, cameraRef, atmosRef }) => {
    const {
      resolvedTheme,
      resolvedQuality,
      reduceMotion,
      pauseBackground,
      introActive,
      cursorMode,
      cursorContextEffects,
    } = useAppCore()
    const clock = useNCityClock()
    const rootRef = useRef<HTMLDivElement | null>(null)
    const parallaxBoxRef = useRef<HTMLDivElement | null>(null)
    const nightLayerRef = useRef<HTMLDivElement | null>(null)
    const [offscreenPaused, setOffscreenPaused] = useState(false)

    // Two-slot crossfade state so only active + outgoing theme render (3.5s smooth transition)
    const prevThemeRef = useRef<ResolvedTheme>(resolvedTheme)
    const [outgoingTheme, setOutgoingTheme] = useState<ResolvedTheme | null>(null)
    const [outgoingOpacity, setOutgoingOpacity] = useState<number>(1)

    useEffect(() => {
      const prev = prevThemeRef.current
      if (resolvedTheme === prev) return
      prevThemeRef.current = resolvedTheme

      if (reduceMotion) {
        setOutgoingTheme(null)
        return
      }

      setOutgoingTheme(prev)
      setOutgoingOpacity(1)
      let timer = 0
      const raf = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setOutgoingOpacity(0)
        })
      })
      timer = window.setTimeout(() => {
        setOutgoingTheme(null)
      }, 3650)
      return () => {
        window.cancelAnimationFrame(raf)
        window.clearTimeout(timer)
      }
    }, [resolvedTheme, reduceMotion])

    const activeTheme = resolvedTheme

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

    // Sub-pixel synchronized Vice Lens Alternate Reality Reveal (Day->Sunset, Sunset->Night, Night->Day)
    useEffect(() => {
      const lensLayer = nightLayerRef.current
      const box = parallaxBoxRef.current
      if (!lensLayer || !box) return

      if (!lensEnabled || offscreenPaused) {
        lensLayer.style.opacity = '0'
        lensLayer.style.clipPath = 'circle(0px at 50% 50%)'
        return
      }

      const unsub = viceLensStore.subscribe((f) => {
        if (f.lensRadius < 1) {
          lensLayer.style.opacity = '0'
          lensLayer.style.clipPath = 'circle(0px at 50% 50%)'
          return
        }

        const rect = box.getBoundingClientRect()
        if (rect.width <= 0 || rect.height <= 0) return

        const scaleX = box.offsetWidth / rect.width
        const localX = (f.sx - rect.left) * scaleX
        const localY = (f.sy - rect.top) * (box.offsetHeight / rect.height)
        const localR = f.lensRadius * scaleX

        lensLayer.style.opacity = Math.min(1, f.lensRadius / 24).toFixed(3)
        lensLayer.style.clipPath = `circle(${localR.toFixed(1)}px at ${localX.toFixed(1)}px ${localY.toFixed(1)}px)`
      })

      return unsub
    }, [lensEnabled, offscreenPaused])

    const activeArt = ARTWORK_MAP[activeTheme]
    const outgoingArt = outgoingTheme ? ARTWORK_MAP[outgoingTheme] : null
    const lensTheme = LENS_PAIR_MAP[activeTheme]
    const lensArt = ARTWORK_MAP[lensTheme]
    const celestial = computeCelestialMetrics(clock.now, activeTheme)

    // Light theme grading — preserves vivid skies & coastal light while keeping contrast strong
    const themeTint =
      activeTheme === 'day'
        ? 'linear-gradient(180deg, rgba(16,84,148,0.06) 0%, rgba(80,227,209,0.03) 50%, rgba(16,24,41,0.44) 100%)'
        : activeTheme === 'night'
          ? 'linear-gradient(180deg, rgba(10,8,28,0.16) 0%, rgba(28,16,58,0.10) 50%, rgba(15,11,26,0.52) 100%)'
          : 'linear-gradient(180deg, rgba(21,16,32,0.04) 0%, rgba(37,32,68,0.02) 52%, rgba(21,16,32,0.46) 100%)'

    const leftScrim =
      activeTheme === 'day'
        ? 'linear-gradient(100deg, rgba(11,22,42,0.82) 0%, rgba(11,22,42,0.56) 35%, rgba(11,22,42,0.14) 58%, rgba(11,22,42,0) 78%)'
        : 'linear-gradient(100deg, rgba(16,11,26,0.82) 0%, rgba(16,11,26,0.52) 34%, rgba(16,11,26,0.12) 56%, rgba(16,11,26,0) 76%)'

    return (
      <div
        ref={rootRef}
        data-paused={offscreenPaused || motionPaused ? 'true' : 'false'}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
        style={{ '--px': '0', '--py': '0' } as React.CSSProperties}
      >
        {/* GPU Camera Layer with Two-Slot Theme Crossfade, Bay Cinemagraph & Vice Lens Reality */}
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
            {/* Active Theme Artwork */}
            <img
              src={activeArt.src}
              srcSet={activeArt.srcSet}
              sizes="100vw"
              alt=""
              width={1600}
              height={900}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />

            {/* Real painted bay-water optical ripple layer synced to active theme artwork */}
            <BayCinemagraphCanvas
              src={activeArt.src.replace('-1600.', '-800.')}
              active={!motionPaused}
              paused={offscreenPaused || motionPaused}
            />

            {/* Outgoing Theme Plate dissolves smoothly over 3.5s on top during transitions */}
            {outgoingArt && (
              <img
                src={outgoingArt.src}
                srcSet={outgoingArt.srcSet}
                sizes="100vw"
                alt=""
                width={1600}
                height={900}
                decoding="async"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity ease-in-out"
                style={{
                  opacity: outgoingOpacity,
                  transitionDuration: reduceMotion ? '0ms' : '3500ms',
                }}
              />
            )}

            {/* Dynamic Pixel-Aligned Alternate Reality revealed inside Vice Lens */}
            {lensEnabled && (
              <div
                ref={nightLayerRef}
                className="pointer-events-none absolute inset-0"
                style={{ opacity: 0, clipPath: 'circle(0px at 50% 50%)' }}
              >
                <img
                  src={lensArt.src}
                  srcSet={lensArt.srcSet}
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

        {/* Dynamic Sun & Moon Celestial System + Atmospheric Glow */}
        <div ref={atmosRef} className="absolute inset-0">
          {/* Nighttime Stars */}
          <div
            className="absolute inset-x-0 top-0 h-[55%] transition-opacity duration-[3500ms]"
            style={{
              opacity: celestial.starsOpacity,
              backgroundImage:
                'radial-gradient(1.5px 1.5px at 14% 16%, #FFF4E6 99%, transparent), radial-gradient(1px 1px at 31% 11%, #50E3D1 99%, transparent), radial-gradient(1.5px 1.5px at 48% 21%, #FFF4E6 99%, transparent), radial-gradient(1px 1px at 66% 14%, #FF72B6 99%, transparent), radial-gradient(1.5px 1.5px at 82% 24%, #FFF4E6 99%, transparent)',
            }}
          />

          {/* Celestial Sun / Moon Arc */}
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-[2500ms] ease-out"
            style={{
              left: `${celestial.xPct.toFixed(1)}%`,
              top: `${celestial.yPct.toFixed(1)}%`,
            }}
          >
            <div
              className="h-44 w-44 rounded-full mix-blend-screen blur-2xl"
              style={{ backgroundColor: celestial.glowColor }}
            />
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                width: celestial.kind === 'moon' ? '26px' : '34px',
                height: celestial.kind === 'moon' ? '26px' : '34px',
                backgroundColor: celestial.coreColor,
                opacity: celestial.kind === 'moon' ? 0.85 : activeTheme === 'day' ? 0.55 : 0.72,
                boxShadow: `0 0 28px ${celestial.glowColor}`,
              }}
            />
          </div>

          {!motionPaused && (
            <div
              className="hero-cloud-veil absolute inset-x-[-8%] top-[2%] h-[36%] opacity-30 mix-blend-screen will-change-transform"
              style={{
                background:
                  'radial-gradient(ellipse 46% 42% at 24% 48%, rgba(255,216,170,0.34), transparent 74%), radial-gradient(ellipse 40% 34% at 68% 32%, rgba(255,140,185,0.22), transparent 72%)',
              }}
            />
          )}
        </div>

        {/* Smooth 3.8s Atmospheric Grading */}
        <div
          className="absolute inset-0 transition-opacity duration-[3800ms]"
          style={{ background: themeTint }}
        />

        {/* Localized Left-Side Contrast Gradient for Readable Typography */}
        <div className="absolute inset-0 transition-all duration-[3000ms]" style={{ background: leftScrim }} />

        {/* Bottom Horizon Merge Fade */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#151020] to-transparent" />
      </div>
    )
  },
)
