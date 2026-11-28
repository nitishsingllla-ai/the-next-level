import React, { useEffect, useRef } from 'react'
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
import { MOTION_EASE, MOTION_TIMING } from '../motion/motionEngine'
import { useApp } from '../context/AppContext'
import { TropicalBackdrop } from './TropicalBackdrop'

export const HeroEnvironment: React.FC = () => {
  const {
    navigateToSection,
    setDirectorOpen,
    setMode,
    introActive,
    skipIntro,
    replayIntro,
    reduceMotion,
  } = useApp()

  const heroRef = useRef<HTMLElement | null>(null)
  const nameRef = useRef<HTMLHeadingElement | null>(null)
  const subRef = useRef<HTMLDivElement | null>(null)
  const actionsRef = useRef<HTMLDivElement | null>(null)

  // Seamless lightweight intro directly on the live hero (never hides LCP image or H1)
  useEffect(() => {
    if (!introActive || reduceMotion || !heroRef.current) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: MOTION_EASE.smoothOut },
        onComplete: () => skipIntro(),
      })

      tl.fromTo(
        nameRef.current,
        { y: 18 },
        { y: 0, duration: 0.55 },
        0,
      )
        .fromTo(
          subRef.current,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: MOTION_TIMING.reveal },
          0.15,
        )
        .fromTo(
          actionsRef.current,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: MOTION_TIMING.reveal },
          0.28,
        )
    }, heroRef)

    return () => ctx.revert()
  }, [introActive, reduceMotion, skipIntro])

  return (
    <section
      ref={heroRef}
      id="hero-section"
      aria-label="Homepage Hero — Nitish Singla"
      className="relative flex min-h-[calc(100vh-12px)] flex-col justify-between overflow-hidden pt-20 pb-8"
    >
      <TropicalBackdrop />

      {/* Immediate Skip Intro button ONLY while intro timeline is playing */}
      {introActive && (
        <button
          type="button"
          onClick={skipIntro}
          className="fixed top-20 right-6 z-40 rounded-full border border-white/25 bg-[#151020]/85 px-4 py-2 text-xs font-bold tracking-widest text-[#FFF4E6] uppercase backdrop-blur-md transition hover:border-[#50E3D1] hover:text-[#50E3D1]"
        >
          Skip Intro
        </button>
      )}

      {/* Main Editorial Hero Composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-10 sm:px-6 lg:px-10">
        <div className="max-w-4xl">
          <p className="text-xs font-bold tracking-[0.28em] text-[#50E3D1] uppercase drop-shadow">
            {BRAND.siteName} · {BRAND.subtitle} · {BRAND.cityName}
          </p>

          <h1
            ref={nameRef}
            className="mt-3 font-display text-6xl leading-[0.86] tracking-wide text-[#FFF4E6] drop-shadow-[0_14px_38px_rgba(0,0,0,0.68)] sm:text-8xl lg:text-[8.5rem]"
          >
            NITISH{' '}
            <span className="bg-gradient-to-r from-[#FF72B6] via-[#FFAC60] to-[#50E3D1] bg-clip-text text-transparent">
              SINGLA
            </span>
          </h1>

          <div ref={subRef} className="mt-5 max-w-2xl space-y-2.5">
            <p className="font-heading text-lg font-semibold tracking-wide text-[#FFAC60] sm:text-2xl">
              {PERSONAL_INFO.identity}
            </p>
            <p className="text-sm leading-relaxed text-[#FFF4E6]/92 sm:text-base">
              {PERSONAL_INFO.aboutShort}
            </p>
          </div>

          {/* 3 Primary Hero Actions */}
          <div ref={actionsRef} className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => navigateToSection('city-map')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF72B6] to-[#FFAC60] px-6 py-3.5 text-sm font-extrabold tracking-wider text-[#151020] shadow-xl shadow-[#FF72B6]/20 transition duration-200 hover:scale-[1.02]"
            >
              <MapPin className="h-4 w-4" />
              EXPLORE MY WORLD
            </button>

            <button
              type="button"
              onClick={() => navigateToSection('projects', { withCameraCue: true })}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-[#151020]/75 px-5 py-3.5 text-sm font-bold tracking-wider text-[#FFF4E6] backdrop-blur-md transition duration-200 hover:border-[#FFAC60] hover:text-[#FFAC60]"
            >
              <Layers className="h-4 w-4 text-[#FFAC60]" />
              VIEW PROJECTS
            </button>

            <button
              type="button"
              onClick={() => setMode('faculty')}
              className="inline-flex items-center gap-2 rounded-xl border border-[#50E3D1]/50 bg-[#151020]/75 px-5 py-3.5 text-sm font-bold tracking-wider text-[#50E3D1] backdrop-blur-md transition duration-200 hover:bg-[#50E3D1]/20"
            >
              <GraduationCap className="h-4 w-4" />
              FACULTY MODE
            </button>
          </div>

          {/* Clean Secondary Shortcuts: S&AI Open-Source + Director Tour + Replay Intro */}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-[#FFF4E6]/85">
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
              className="inline-flex items-center gap-1.5 text-[#FFF4E6]/70 transition hover:text-[#FFF4E6]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay Intro
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-10 text-center">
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
}
