import React, { memo } from 'react'
import { ArrowUpRight, Compass, GraduationCap, MapPin } from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolioData'
import { useAppCore } from '../context/AppContext'

export const PlayerProfile: React.FC = memo(() => {
  const { privacy, navigateToSection } = useAppCore()

  return (
    <section
      id="section-about"
      aria-labelledby="heading-about"
      className="perf-section scroll-mt-20 border-b border-white/10 bg-[#151020]/28 py-20 lg:py-28"
    >
      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Asymmetric Editorial Top Row */}
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left: Monogram & Identity Editorial Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.26em] text-[#FF72B6] uppercase">
              PLAYER HEADQUARTERS · ABOUT ME
            </p>
            <h2
              id="heading-about"
              className="mt-2 font-display text-5xl leading-[0.9] tracking-wide text-[#FFF4E6] sm:text-7xl"
            >
              {PERSONAL_INFO.name.toUpperCase()}
            </h2>
            <p className="mt-3 font-heading text-base font-semibold text-[#FFAC60]">
              Developer | Innovator | Aspiring Entrepreneur
            </p>

            {/* Artistic NS Monogram + Compact Facts */}
            <div className="mt-8 flex items-center gap-5">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#252044] to-[#1a132c] ring-1 ring-[#FFAC60]/40">
                <svg viewBox="0 0 80 80" className="h-14 w-14" aria-hidden="true">
                  <defs>
                    <linearGradient id="ns-mono-2" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FF72B6" />
                      <stop offset="50%" stopColor="#FFAC60" />
                      <stop offset="100%" stopColor="#50E3D1" />
                    </linearGradient>
                  </defs>
                  <polygon
                    points="40,4 74,22 74,58 40,76 6,58 6,22"
                    fill="none"
                    stroke="url(#ns-mono-2)"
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

              <div className="space-y-1.5 text-xs text-[#d5c7df]">
                <div className="flex items-center gap-2 text-[#FFF4E6]">
                  <MapPin className="h-3.5 w-3.5 text-[#FF72B6]" />
                  <span>
                    {privacy.hideHometown
                      ? 'India (Hometown hidden)'
                      : PERSONAL_INFO.hometown}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-3.5 w-3.5 text-[#50E3D1]" />
                  <span>
                    {PERSONAL_INFO.education.institution} ({PERSONAL_INFO.education.period})
                  </span>
                </div>
                <div className="text-[#50E3D1] font-semibold">
                  {PERSONAL_INFO.education.degree}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={PERSONAL_INFO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FFF4E6] px-4 py-2.5 text-xs font-extrabold tracking-wider text-[#151020] transition hover:bg-[#50E3D1]"
              >
                GitHub
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#50E3D1]/45 px-4 py-2.5 text-xs font-bold tracking-wider text-[#50E3D1] transition hover:bg-[#50E3D1]/15"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => navigateToSection('city-map')}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-[#d5c7df] transition hover:text-[#FFF4E6]"
              >
                <Compass className="h-3.5 w-3.5 text-[#FFAC60]" />
                Back to Map
              </button>
            </div>
          </div>

          {/* Right: Editorial Narrative + Flowing Journey Timeline */}
          <div className="space-y-10 lg:col-span-7">
            <div className="space-y-4 text-base leading-relaxed text-[#FFF4E6]/90">
              {PERSONAL_INFO.bioParagraphs.map((para, index) => (
                <p key={index} className={index === 0 ? 'text-lg font-medium text-[#FFF4E6]' : ''}>
                  {para}
                </p>
              ))}
            </div>

            {/* Clean Vertical Storytelling Timeline (No heavy card borders) */}
            <div className="border-t border-white/10 pt-8">
              <h3 className="mb-6 font-condensed text-2xl tracking-wider text-[#FFAC60]">
                DEVELOPMENT JOURNEY
              </h3>
              <ol className="relative space-y-6 border-l border-white/15 pl-6">
                {PERSONAL_INFO.journeyTimeline.map((step) => (
                  <li key={step.phase} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 -left-[29px] h-2.5 w-2.5 rounded-full bg-[#50E3D1] ring-4 ring-[#151020]"
                    />
                    <div className="text-[11px] font-bold tracking-widest text-[#50E3D1] uppercase">
                      {step.period}
                    </div>
                    <h4 className="mt-0.5 font-heading text-base font-bold text-[#FFF4E6]">
                      {step.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#d5c7df]">{step.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
})
