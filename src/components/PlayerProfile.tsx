import React from 'react'
import {
  ArrowUpRight,
  Building2,
  Compass,
  GraduationCap,
  MapPin,
  Sparkles,
  UserCheck,
} from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolioData'
import { useApp } from '../context/AppContext'

export const PlayerProfile: React.FC = () => {
  const { privacy, navigateToSection } = useApp()

  return (
    <section
      id="section-about"
      aria-labelledby="heading-about"
      className="relative border-b border-white/10 bg-gradient-to-b from-[#151020] to-[#1a132b] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.26em] text-[#FF72B6] uppercase">
              LOCATION 01 · PLAYER HEADQUARTERS · 1.0 MARK
            </p>
            <h2
              id="heading-about"
              className="mt-1 font-display text-4xl tracking-wide text-[#FFF4E6] sm:text-6xl"
            >
              ABOUT ME
            </h2>
          </div>

          <button
            type="button"
            onClick={() => navigateToSection('city-map')}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-[#FFF4E6] transition hover:border-[#50E3D1] hover:text-[#50E3D1]"
          >
            <Compass className="h-3.5 w-3.5 text-[#50E3D1]" />
            Return to Map
          </button>
        </div>

        {/* Main Profile Layout */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Animated Identity Dossier Card with Original Monogram */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-[#FF72B6]/35 bg-[#252044]/75 p-7 shadow-2xl backdrop-blur-md">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-60 w-60 rounded-full bg-[#FF72B6]/15 blur-3xl"
              />

              <div className="relative flex items-center gap-5">
                {/* Original Geometric NS Monogram (No Fake Portrait) */}
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border-2 border-[#FFAC60]/60 bg-gradient-to-br from-[#151020] via-[#252044] to-[#3c2459] shadow-lg">
                  <svg viewBox="0 0 80 80" className="h-16 w-16" aria-hidden="true">
                    <defs>
                      <linearGradient id="ns-mono" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#FF72B6" />
                        <stop offset="50%" stopColor="#FFAC60" />
                        <stop offset="100%" stopColor="#50E3D1" />
                      </linearGradient>
                    </defs>
                    <polygon
                      points="40,4 74,22 74,58 40,76 6,58 6,22"
                      fill="none"
                      stroke="url(#ns-mono)"
                      strokeWidth="2.5"
                    />
                    <text
                      x="40"
                      y="49"
                      textAnchor="middle"
                      fill="#FFF4E6"
                      fontFamily="Anton, sans-serif"
                      fontSize="28"
                      letterSpacing="2"
                    >
                      NS
                    </text>
                  </svg>
                </div>

                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#50E3D1]/40 bg-[#50E3D1]/10 px-2.5 py-0.5 text-[10px] font-bold tracking-widest text-[#50E3D1] uppercase">
                    <UserCheck className="h-3 w-3" />
                    ACTIVE DEVELOPER DOSSIER
                  </span>
                  <h3 className="mt-2 font-display text-3xl tracking-wide text-[#FFF4E6] sm:text-4xl">
                    {PERSONAL_INFO.name.toUpperCase()}
                  </h3>
                  <p className="text-xs font-semibold tracking-wider text-[#FFAC60]">
                    Developer | Innovator | Aspiring Entrepreneur
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-3 border-t border-white/10 pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF72B6]" />
                  <div>
                    <div className="text-[11px] font-bold tracking-wider text-[#FFF4E6]/60 uppercase">
                      Hometown
                    </div>
                    <div className="font-medium text-[#FFF4E6]">
                      {privacy.hideHometown
                        ? 'Hidden via Privacy Mode (India)'
                        : PERSONAL_INFO.hometown}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#50E3D1]" />
                  <div>
                    <div className="text-[11px] font-bold tracking-wider text-[#FFF4E6]/60 uppercase">
                      Current Education
                    </div>
                    <div className="font-medium text-[#FFF4E6]">
                      {PERSONAL_INFO.education.degree}
                    </div>
                    <div className="text-xs text-[#d5c7df]">
                      {PERSONAL_INFO.education.institution} · {PERSONAL_INFO.education.period} (
                      {PERSONAL_INFO.education.status})
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FFAC60]" />
                  <div>
                    <div className="text-[11px] font-bold tracking-wider text-[#FFF4E6]/60 uppercase">
                      Focus Pillars
                    </div>
                    <div className="font-medium text-[#FFF4E6]">
                      Software Engineering · Applied AI/ML · Entrepreneurship & Product Innovation
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={PERSONAL_INFO.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#FFF4E6] px-4 py-2.5 text-xs font-extrabold tracking-wider text-[#151020] transition hover:bg-[#50E3D1]"
                >
                  GITHUB PROFILE
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={PERSONAL_INFO.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#50E3D1]/50 bg-[#50E3D1]/15 px-4 py-2.5 text-xs font-extrabold tracking-wider text-[#50E3D1] transition hover:bg-[#50E3D1]/25"
                >
                  LINKEDIN
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative + Animated Journey Timeline */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div className="rounded-3xl border border-white/12 bg-[#1e1736]/80 p-7">
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-[#FFAC60] uppercase">
                <Sparkles className="h-4 w-4" />
                Personal Story & Ambitions
              </div>
              <div className="space-y-4 text-sm leading-relaxed text-[#FFF4E6]/90 sm:text-base">
                {PERSONAL_INFO.bioParagraphs.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </div>
            </div>

            {/* Journey Timeline */}
            <div className="rounded-3xl border border-white/12 bg-[#1e1736]/80 p-7">
              <h3 className="mb-5 font-condensed text-2xl tracking-wider text-[#FFF4E6]">
                DEVELOPMENT JOURNEY TIMELINE
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {PERSONAL_INFO.journeyTimeline.map((step) => (
                  <div
                    key={step.phase}
                    className="group rounded-2xl border border-white/10 bg-[#151020]/70 p-4 transition hover:border-[#FF72B6]/45"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold tracking-widest text-[#50E3D1] uppercase">
                        {step.period}
                      </span>
                      <span className="font-display text-lg text-[#FF72B6]/80">{step.phase}</span>
                    </div>
                    <h4 className="mt-1.5 font-heading text-sm font-bold text-[#FFF4E6]">
                      {step.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#d5c7df]">{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
