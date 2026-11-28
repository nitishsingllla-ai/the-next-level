import React, { memo, useEffect, useRef } from 'react'
import gsap from 'gsap'
import {
  ArrowDown,
  ArrowUpRight,
  Film,
  GraduationCap,
  Layers,
  MapPin,
  RotateCcw,
} from 'lucide-react'
import { BRAND, PERSONAL_INFO } from '../data/portfolioData'
import { MOTION_EASE } from '../motion/motionEngine'
import { useAppCore } from '../context/AppContext'
import { viceFmEngine } from '../audio/viceFmEngine'
import { TropicalBackdrop } from './TropicalBackdrop'

const FIRST_NAME_GROUPS = ['NI', 'TI', 'SH']
const LAST_NAME_GROUPS = ['SI', 'NG', 'LA']

const IDLE_DECODE_URLS = [
  '/assets/art/ncity-map-1600.jpg',
  '/assets/art/ncity-boulevard.jpg',
  '/assets/art/tech-garage.jpg',
  '/assets/art/mission-hq.jpg',
  '/assets/art/university-campus.jpg',
  '/assets/art/coastal-comms.jpg',
  '/assets/screenshots/urbanpulse.jpg',
  '/assets/art/springsage-valley.jpg',
  '/assets/screenshots/springsage.jpg',
  '/assets/art/nebula-lab.jpg',
  '/assets/screenshots/nebula.jpg',
  '/assets/art/neuralverse-cosmos.jpg',
  '/assets/screenshots/neuralverse.jpg',
]

export const HeroEnvironment: React.FC = memo(() => {
  const {
    navigateToSection,
    setDirectorOpen,
    setMode,
    resolvedTheme,
    introActive,
    skipIntro,
    replayIntro,
    reduceMotion,
  } = useAppCore()

  const heroRef = useRef<HTMLElement | null>(null)
  const cameraRef = useRef<HTMLDivElement | null>(null)
  const atmosRef = useRef<HTMLDivElement | null>(null)
  const topBarRef = useRef<HTMLDivElement | null>(null)
  const bottomBarRef = useRef<HTMLDivElement | null>(null)
  const eyebrowRef = useRef<HTMLParagraphElement | null>(null)
  const nameGroupsRef = useRef<HTMLSpanElement[]>([])
  const identityRef = useRef<HTMLDivElement | null>(null)
  const ctaRef = useRef<HTMLDivElement | null>(null)
  const secondaryRef = useRef<HTMLDivElement | null>(null)
  const scrollCueRef = useRef<HTMLDivElement | null>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)

  const registerNameGroup = (el: HTMLSpanElement | null, idx: number) => {
    if (el) nameGroupsRef.current[idx] = el
  }

  // Coordinated 5.5-second single GSAP trailer timeline (final frame === homepage)
  useEffect(() => {
    if (!introActive || reduceMotion || !heroRef.current) return

    viceFmEngine.playIntroSequence().catch(() => {})

    const ctx = gsap.context(() => {
      const groups = nameGroupsRef.current.filter(Boolean)
      const ctaChildren = ctaRef.current ? Array.from(ctaRef.current.children) : []

      const tl = gsap.timeline({
        onComplete: () => skipIntro(),
      })
      tlRef.current = tl

      // 0-1s: Open widescreen cinema letterbox bars & reveal coastline
      tl.fromTo(
        [topBarRef.current, bottomBarRef.current],
        { scaleY: 1 },
        { scaleY: 0, duration: 1.15, ease: 'power3.inOut' },
        0.1,
      )

      // 1-2s: Smooth camera push-in toward the coastal city
      if (cameraRef.current) {
        tl.fromTo(
          cameraRef.current,
          { scale: 1.1, y: 12 },
          { scale: 1.0, y: 0, duration: 2.3, ease: 'power2.out' },
          0,
        )
      }

      // 2-3s: Atmospheric clouds, sun lighting & ocean reflections emerge + eyebrow reveal
      if (atmosRef.current) {
        tl.fromTo(
          atmosRef.current,
          { opacity: 0.25 },
          { opacity: 1, duration: 1.2, ease: 'power2.out' },
          1.7,
        )
      }
      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.55, ease: MOTION_EASE.smoothOut },
        2.45,
      )

      // 3-4s: Coordinated letter-group mask reveal for NITISH SINGLA
      tl.fromTo(
        groups,
        { yPercent: 112, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.075,
          ease: 'power4.out',
        },
        2.95,
      )

      // 4-5s: Staggered reveal of professional identity, intro & 3 main CTA buttons
      tl.fromTo(
        identityRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.55, ease: MOTION_EASE.smoothOut },
        3.95,
      ).fromTo(
        ctaChildren,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.48,
          stagger: 0.08,
          ease: MOTION_EASE.smoothOut,
        },
        4.25,
      )

      tl.fromTo(
        [secondaryRef.current, scrollCueRef.current],
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.45, ease: MOTION_EASE.smoothOut },
        4.95,
      )

      // Release temporary will-change compositor layers once intro settles
      tl.set([cameraRef.current, ...groups], { clearProps: 'willChange' })
    }, heroRef)

    return () => {
      tlRef.current = null
      ctx.revert()
    }
  }, [introActive, reduceMotion, skipIntro])

  // Staggered idle decode ONLY AFTER intro settles so intro and scrolling have 0ms JPEG decode spikes
  useEffect(() => {
    if (introActive) return
    const timers: number[] = []
    const isDesktopPointer = window.matchMedia?.('(pointer: fine)')?.matches ?? false
    const lensArtUrl =
      resolvedTheme === 'day'
        ? '/assets/art/ncity-hero-1600.jpg'
        : resolvedTheme === 'sunset'
          ? '/assets/art/ncity-hero-night-1600.jpg'
          : '/assets/art/ncity-hero-day-1600.jpg'
    const urls = isDesktopPointer ? [lensArtUrl, ...IDLE_DECODE_URLS] : IDLE_DECODE_URLS
    urls.forEach((src, index) => {
      const id = window.setTimeout(() => {
        const img = new Image()
        img.decoding = 'async'
        img.src = src
        img.decode?.().catch(() => {})
      }, 350 + index * 280)
      timers.push(id)
    })
    return () => timers.forEach((id) => window.clearTimeout(id))
  }, [introActive, resolvedTheme])

  const handleSkipIntro = () => {
    if (tlRef.current) {
      tlRef.current.progress(1)
    }
    viceFmEngine.stopIntroSequence()
    skipIntro()
  }

  const handleReplayWithSound = async () => {
    await viceFmEngine.enableViceFm()
    replayIntro()
  }

  return (
    <section
      ref={heroRef}
      id="hero-section"
      aria-label="Homepage Hero — Nitish Singla"
      className="relative flex min-h-[calc(100vh-12px)] flex-col justify-between overflow-hidden pt-20 pb-8"
    >
      <TropicalBackdrop cameraRef={cameraRef} atmosRef={atmosRef} />

      {/* Widescreen Cinema Letterbox Bars (only active during 0-1.3s intro open) */}
      {introActive && !reduceMotion && (
        <>
          <div
            ref={topBarRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-0 z-30 h-[12vh] origin-top bg-[#0b0712] will-change-transform"
          />
          <div
            ref={bottomBarRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-[12vh] origin-bottom bg-[#0b0712] will-change-transform"
          />
          <button
            type="button"
            onClick={handleSkipIntro}
            className="fixed top-20 right-6 z-40 rounded-full border border-white/25 bg-[#151020]/90 px-4 py-2 text-xs font-bold tracking-widest text-[#FFF4E6] uppercase transition hover:border-[#50E3D1] hover:text-[#50E3D1]"
          >
            Skip Intro
          </button>
        </>
      )}

      {/* Main Editorial Hero Composition */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-10 sm:px-6 lg:px-10">
        <div className="max-w-4xl">
          <p
            ref={eyebrowRef}
            className="text-xs font-bold tracking-[0.3em] text-[#50E3D1] uppercase drop-shadow"
          >
            {BRAND.siteName} · {BRAND.subtitle} · {BRAND.cityName}
          </p>

          {/* Dominant Oversized Masked Typography: NITISH (Warm Ivory) + SINGLA (Pink -> Orange) */}
          <h1
            aria-label="Nitish Singla"
            className="mt-3 font-display text-6xl leading-[0.86] tracking-wide sm:text-8xl lg:text-[8.6rem]"
          >
            <span className="hero-title-shadow inline-flex overflow-hidden py-1 text-[#FFF4E6]">
              {FIRST_NAME_GROUPS.map((grp, i) => (
                <span
                  key={grp}
                  ref={(el) => registerNameGroup(el, i)}
                  className="inline-block will-change-transform"
                >
                  {grp}
                </span>
              ))}
            </span>{' '}
            <span className="inline-flex overflow-hidden py-1 drop-shadow-[0_10px_26px_rgba(14,9,24,0.72)]">
              {LAST_NAME_GROUPS.map((grp, i) => (
                <span
                  key={grp}
                  ref={(el) => registerNameGroup(el, FIRST_NAME_GROUPS.length + i)}
                  className="inline-block bg-gradient-to-r from-[#FF72B6] via-[#FF9696] to-[#FFAC60] bg-clip-text text-transparent will-change-transform"
                >
                  {grp}
                </span>
              ))}
            </span>
          </h1>

          <div ref={identityRef} data-hero-copy="true" className="mt-5 max-w-2xl space-y-2.5">
            <p className="font-heading text-lg font-semibold tracking-wide text-[#FFAC60] sm:text-2xl">
              {PERSONAL_INFO.identity}
            </p>
            <p className="text-sm leading-relaxed text-[#FFF4E6]/92 sm:text-base">
              {PERSONAL_INFO.aboutShort}
            </p>
          </div>

          {/* 3 Refined Hero Actions with Specular Sweep */}
          <div ref={ctaRef} className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => navigateToSection('city-map')}
              className="hero-cta inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF72B6] to-[#FFAC60] px-6 py-3.5 text-sm font-extrabold tracking-wider text-[#151020] shadow-lg"
            >
              <MapPin className="h-4 w-4" />
              EXPLORE MY WORLD
            </button>

            <button
              type="button"
              onClick={() => navigateToSection('projects', { withCameraCue: true })}
              className="hero-cta inline-flex items-center gap-2 rounded-xl border border-white/25 bg-[#151020]/82 px-5 py-3.5 text-sm font-bold tracking-wider text-[#FFF4E6] hover:border-[#FFAC60] hover:text-[#FFAC60]"
            >
              <Layers className="h-4 w-4 text-[#FFAC60]" />
              VIEW PROJECTS
            </button>

            <button
              type="button"
              onClick={() => setMode('faculty')}
              className="hero-cta inline-flex items-center gap-2 rounded-xl border border-[#50E3D1]/50 bg-[#151020]/82 px-5 py-3.5 text-sm font-bold tracking-wider text-[#50E3D1] hover:border-[#50E3D1] hover:bg-[#50E3D1]/15"
            >
              <GraduationCap className="h-4 w-4" />
              FACULTY MODE
            </button>
          </div>

          {/* Secondary Shortcuts */}
          <div
            ref={secondaryRef}
            className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-[#FFF4E6]/85"
          >
            <button
              type="button"
              onClick={() => navigateToSection('contributions', { withCameraCue: true })}
              className="inline-flex items-center gap-1.5 text-[#50E3D1] transition hover:underline"
            >
              S&amp;AI Open-Source Contributions (30-Days-Of-React)
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setDirectorOpen(true)}
              className="inline-flex items-center gap-1.5 text-[#FF72B6] transition hover:underline"
            >
              <Film className="h-3.5 w-3.5" />
              Director Mode Tour
            </button>

            <button
              type="button"
              onClick={replayIntro}
              className="inline-flex items-center gap-1.5 text-[#FFF4E6]/75 transition hover:text-[#FFF4E6]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay Intro
            </button>

            <button
              type="button"
              onClick={handleReplayWithSound}
              className="inline-flex items-center gap-1.5 text-[#FFAC60] transition hover:underline"
            >
              Replay Intro With Sound
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div ref={scrollCueRef} className="relative z-20 text-center">
        <button
          type="button"
          onClick={() => navigateToSection('city-map')}
          className="inline-flex flex-col items-center gap-1 text-[11px] font-semibold tracking-[0.26em] text-[#FFF4E6]/80 uppercase transition hover:text-[#50E3D1]"
        >
          <span>Enter N-City Coastal Map</span>
          <ArrowDown className="h-4 w-4 text-[#50E3D1]" />
        </button>
      </div>
    </section>
  )
})
