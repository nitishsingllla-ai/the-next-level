import React from 'react'
import {
  ArrowDown,
  Compass,
  Film,
  GitPullRequest,
  GraduationCap,
  Layers,
  MapPin,
  RotateCcw,
} from 'lucide-react'
import { BRAND, PERSONAL_INFO } from '../data/portfolioData'
import { useApp } from '../context/AppContext'
import { TropicalBackdrop } from './TropicalBackdrop'

export const HeroEnvironment: React.FC = () => {
  const { navigateToSection, setDirectorOpen, setMode, setExplorerOpen, replayIntro } = useApp()

  return (
    <section
      id="hero-section"
      aria-label="Homepage Hero — Nitish Singla"
      className="relative flex min-h-[calc(100vh-58px)] flex-col justify-between overflow-hidden border-b border-white/10"
    >
      <TropicalBackdrop />

      {/* Subtle gradient legibility scrim so text always stays ultra-crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#151020]/55 via-[#151020]/25 to-[#151020]/90"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          {/* Left Hero Editorial Column */}
          <div className="lg:col-span-8">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#50E3D1]/40 bg-[#151020]/75 px-3.5 py-1 text-[11px] font-bold tracking-[0.22em] text-[#50E3D1] uppercase backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5" />
                {BRAND.cityName} · {PERSONAL_INFO.education.institution}
              </span>
              <span className="rounded-full border border-[#FFAC60]/40 bg-[#151020]/75 px-3.5 py-1 text-[11px] font-bold tracking-[0.18em] text-[#FFAC60] uppercase backdrop-blur-sm">
                {BRAND.siteName} — {BRAND.subtitle}
              </span>
            </div>

            <h1 className="font-display text-6xl leading-[0.88] tracking-wide text-[#FFF4E6] drop-shadow-[0_10px_30px_rgba(0,0,0,0.6)] sm:text-8xl lg:text-[7.5rem]">
              NITISH{' '}
              <span className="bg-gradient-to-r from-[#FF72B6] via-[#FFAC60] to-[#50E3D1] bg-clip-text text-transparent">
                SINGLA
              </span>
            </h1>

            <p className="mt-4 font-heading text-lg font-semibold tracking-wide text-[#FFAC60] sm:text-2xl">
              {PERSONAL_INFO.identity}
            </p>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FFF4E6]/90 sm:text-base">
              {PERSONAL_INFO.aboutShort}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigateToSection('city-map')}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF72B6] to-[#FFAC60] px-5 py-3 text-sm font-extrabold tracking-wider text-[#151020] shadow-lg shadow-[#FF72B6]/20 transition hover:scale-[1.02]"
              >
                <MapPin className="h-4 w-4" />
                EXPLORE MY WORLD
              </button>

              <button
                type="button"
                onClick={() => setDirectorOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#FF72B6]/50 bg-[#151020]/80 px-4 py-3 text-sm font-bold tracking-wider text-[#FF72B6] backdrop-blur-md transition hover:bg-[#FF72B6]/20"
              >
                <Film className="h-4 w-4" />
                DIRECTOR MODE
              </button>

              <button
                type="button"
                onClick={() => setMode('faculty')}
                className="inline-flex items-center gap-2 rounded-xl border border-[#50E3D1]/50 bg-[#151020]/80 px-4 py-3 text-sm font-bold tracking-wider text-[#50E3D1] backdrop-blur-md transition hover:bg-[#50E3D1]/20"
              >
                <GraduationCap className="h-4 w-4" />
                FACULTY MODE
              </button>

              <button
                type="button"
                onClick={() => setExplorerOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-[#151020]/70 px-4 py-3 text-sm font-semibold text-[#FFF4E6] backdrop-blur-md transition hover:border-[#FFAC60]/60 hover:text-[#FFAC60]"
              >
                <Compass className="h-4 w-4 text-[#FFAC60]" />
                DRIVE N-CITY
              </button>
            </div>
          </div>

          {/* Right Quick-Access Academic & Project Shortcuts */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-white/15 bg-[#151020]/82 p-5 backdrop-blur-md">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[11px] font-bold tracking-[0.22em] text-[#FFAC60] uppercase">
                  {BRAND.primaryTagline}
                </span>
                <button
                  type="button"
                  onClick={replayIntro}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#FFF4E6]/70 transition hover:text-[#50E3D1]"
                >
                  <RotateCcw className="h-3 w-3" />
                  Replay Intro
                </button>
              </div>

              <p className="mb-4 text-xs leading-relaxed text-[#d5c7df]">
                Jump directly into the two highest-weight evaluation sections or inspect the full interactive city map below.
              </p>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => navigateToSection('contributions')}
                  className="flex w-full items-center justify-between rounded-xl border border-[#50E3D1]/35 bg-[#50E3D1]/10 px-4 py-3 text-left transition hover:border-[#50E3D1] hover:bg-[#50E3D1]/20"
                >
                  <div className="flex items-center gap-3">
                    <GitPullRequest className="h-5 w-5 text-[#50E3D1]" />
                    <div>
                      <div className="text-xs font-bold tracking-wider text-[#FFF4E6]">
                        S&AI OPEN-SOURCE MISSIONS
                      </div>
                      <div className="text-[11px] text-[#50E3D1]">
                        30-Days-Of-React · 17 Verified PRs
                      </div>
                    </div>
                  </div>
                  <span className="rounded-md bg-[#50E3D1]/20 px-2 py-0.5 text-[10px] font-bold text-[#50E3D1]">
                    3.0M
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => navigateToSection('projects')}
                  className="flex w-full items-center justify-between rounded-xl border border-[#FF72B6]/35 bg-[#FF72B6]/10 px-4 py-3 text-left transition hover:border-[#FF72B6] hover:bg-[#FF72B6]/20"
                >
                  <div className="flex items-center gap-3">
                    <Layers className="h-5 w-5 text-[#FF72B6]" />
                    <div>
                      <div className="text-xs font-bold tracking-wider text-[#FFF4E6]">
                        4 PERSONAL PROJECT WORLDS
                      </div>
                      <div className="text-[11px] text-[#FF72B6]">
                        UrbanPulse · SpringSage · Nebula · NeuralVerse
                      </div>
                    </div>
                  </div>
                  <span className="rounded-md bg-[#FF72B6]/20 px-2 py-0.5 text-[10px] font-bold text-[#FF72B6]">
                    2.5M
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <div className="relative z-10 pb-5 text-center">
        <button
          type="button"
          onClick={() => navigateToSection('city-map')}
          className="inline-flex flex-col items-center gap-1 text-[11px] font-semibold tracking-[0.24em] text-[#FFF4E6]/75 uppercase transition hover:text-[#50E3D1]"
        >
          <span>Enter N-City Interactive Map</span>
          <ArrowDown className="h-4 w-4 animate-bounce text-[#50E3D1]" />
        </button>
      </div>
    </section>
  )
}
