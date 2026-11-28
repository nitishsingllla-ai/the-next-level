import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { Film, GraduationCap, MapPin, SkipForward } from 'lucide-react'
import { BRAND } from '../data/portfolioData'
import { useApp } from '../context/AppContext'
import { TropicalBackdrop } from './TropicalBackdrop'

export const CinematicIntro: React.FC = () => {
  const { introActive, skipIntro, setDirectorOpen, setMode, navigateToSection, reduceMotion } = useApp()
  const rootRef = useRef<HTMLDivElement | null>(null)
  const quoteRef = useRef<HTMLDivElement | null>(null)
  const worldRef = useRef<HTMLDivElement | null>(null)
  const nameRef = useRef<HTMLDivElement | null>(null)
  const titleRef = useRef<HTMLDivElement | null>(null)
  const ctaRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!introActive || !rootRef.current) return

    if (reduceMotion) {
      skipIntro()
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      })

      // Scene 1: Dark cinematic opening quote
      tl.fromTo(
        quoteRef.current,
        { opacity: 0, y: 24, clipPath: 'inset(0 0 100% 0)' },
        { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)', duration: 1.05 },
      )
        .to(quoteRef.current, { opacity: 0, y: -18, duration: 0.65, delay: 0.75 })

        // Scene 2 & 3: Tropical world awakens & camera moves toward N-CITY
        .fromTo(
          worldRef.current,
          { opacity: 0, scale: 1.14 },
          { opacity: 1, scale: 1.0, duration: 1.6, ease: 'power2.out' },
          '-=0.35',
        )

        // Scene 4: Enormous NITISH SINGLA reveal
        .fromTo(
          nameRef.current,
          { opacity: 0, scale: 0.9, y: 36 },
          { opacity: 1, scale: 1, y: 0, duration: 0.95 },
          '-=0.6',
        )

        // Scene 5: THE NEXT LEVEL — A DEVELOPER'S STORY
        .fromTo(
          titleRef.current,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.35',
        )

        // Scene 6: Action buttons ready for seamless homepage handoff
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.25',
        )
    }, rootRef)

    return () => ctx.revert()
  }, [introActive, reduceMotion, skipIntro])

  if (!introActive) return null

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Cinematic Portfolio Opening Sequence"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#0c0814] text-[#FFF4E6]"
    >
      {/* Skip Intro immediately visible at all times */}
      <button
        type="button"
        onClick={skipIntro}
        className="absolute top-5 right-5 z-30 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#151020]/80 px-4 py-2 text-xs font-bold tracking-widest text-[#FFF4E6] uppercase backdrop-blur-md transition hover:border-[#50E3D1] hover:text-[#50E3D1]"
      >
        <span>Skip Intro</span>
        <SkipForward className="h-3.5 w-3.5" />
      </button>

      {/* Scene 1 Quote */}
      <div
        ref={quoteRef}
        className="pointer-events-none absolute z-20 max-w-3xl px-6 text-center opacity-0"
      >
        <p className="mb-3 text-xs font-semibold tracking-[0.38em] text-[#50E3D1] uppercase">
          N-CITY · OPENING SEQUENCE
        </p>
        <h2 className="font-condensed text-3xl tracking-[0.14em] text-[#FFF4E6] sm:text-5xl md:text-6xl">
          {BRAND.introQuote}
        </h2>
      </div>

      {/* Scene 2 & 3 Tropical Sunrise / Sunset World */}
      <div ref={worldRef} className="absolute inset-0 opacity-0">
        <TropicalBackdrop interactiveParallax={false} />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#151020] via-[#151020]/30 to-[#151020]/65"
        />
      </div>

      {/* Scenes 4, 5, 6 Typography & Launch Actions */}
      <div className="relative z-20 mx-auto max-w-5xl px-6 text-center">
        <div ref={nameRef} className="opacity-0">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#FFAC60]/40 bg-[#151020]/70 px-4 py-1 text-[11px] font-bold tracking-[0.28em] text-[#FFAC60] uppercase backdrop-blur-sm">
            WELCOME TO {BRAND.cityName}
          </span>
          <h1 className="font-display text-6xl leading-[0.88] tracking-wide text-[#FFF4E6] drop-shadow-[0_12px_36px_rgba(0,0,0,0.65)] sm:text-8xl md:text-[7.5rem]">
            NITISH
            <span className="block bg-gradient-to-r from-[#FF72B6] via-[#FFAC60] to-[#50E3D1] bg-clip-text text-transparent">
              SINGLA
            </span>
          </h1>
        </div>

        <div ref={titleRef} className="mt-5 opacity-0">
          <p className="font-condensed text-2xl tracking-[0.24em] text-[#FFF4E6] sm:text-4xl">
            {BRAND.siteName}
          </p>
          <p className="mt-1 text-xs font-semibold tracking-[0.32em] text-[#50E3D1] uppercase sm:text-sm">
            {BRAND.subtitle} · {BRAND.primaryTagline}
          </p>
        </div>

        <div ref={ctaRef} className="mt-9 flex flex-wrap items-center justify-center gap-3.5 opacity-0">
          <button
            type="button"
            onClick={() => {
              skipIntro()
              setTimeout(() => navigateToSection('city-map'), 80)
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF72B6] to-[#FFAC60] px-6 py-3.5 text-sm font-extrabold tracking-wider text-[#151020] shadow-lg shadow-[#FF72B6]/25 transition hover:scale-[1.03]"
          >
            <MapPin className="h-4 w-4" />
            EXPLORE MY WORLD
          </button>

          <button
            type="button"
            onClick={() => {
              skipIntro()
              setTimeout(() => setDirectorOpen(true), 80)
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-[#FF72B6]/50 bg-[#151020]/80 px-5 py-3.5 text-sm font-bold tracking-wider text-[#FF72B6] backdrop-blur-md transition hover:bg-[#FF72B6]/20"
          >
            <Film className="h-4 w-4" />
            DIRECTOR MODE
          </button>

          <button
            type="button"
            onClick={() => {
              skipIntro()
              setMode('faculty')
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-[#50E3D1]/50 bg-[#151020]/80 px-5 py-3.5 text-sm font-bold tracking-wider text-[#50E3D1] backdrop-blur-md transition hover:bg-[#50E3D1]/20"
          >
            <GraduationCap className="h-4 w-4" />
            FACULTY MODE
          </button>
        </div>
      </div>
    </div>
  )
}
