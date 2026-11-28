import React, { memo } from 'react'
import { Award, Compass, GraduationCap } from 'lucide-react'
import { CLUB_MEMBERSHIPS, PERSONAL_INFO } from '../data/portfolioData'
import { useAppActions } from '../context/AppContext'
import { setEngineClubAccent } from '../motion/scrollEngineStore'

const ClubEmblem: React.FC<{ type: 'shark' | 'dev' | 'iris'; accent: string }> = ({
  type,
  accent,
}) => (
  <svg viewBox="0 0 80 80" className="h-16 w-16 shrink-0" aria-hidden="true">
    <defs>
      <linearGradient id={`emblem-v2-${type}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={accent} />
        <stop offset="100%" stopColor="#FFF4E6" />
      </linearGradient>
    </defs>
    <polygon
      points="40,4 72,20 72,60 40,76 8,60 8,20"
      fill="#151020"
      stroke={`url(#emblem-v2-${type})`}
      strokeWidth="2.5"
    />
    {type === 'shark' && (
      <path
        d="M20 52 Q36 22 52 24 Q46 38 60 52 Z"
        fill="none"
        stroke={accent}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    )}
    {type === 'dev' && (
      <path
        d="M30 30 L18 40 L30 50 M50 30 L62 40 L50 50 M44 26 L36 54"
        fill="none"
        stroke={accent}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )}
    {type === 'iris' && (
      <g fill="none" stroke={accent} strokeWidth="2.5">
        <circle cx="40" cy="40" r="16" />
        <circle cx="40" cy="40" r="6" fill={accent} />
      </g>
    )}
  </svg>
)

export const AchievementGallery: React.FC = memo(() => {
  const { navigateToSection } = useAppActions()

  return (
    <section
      id="section-education"
      aria-labelledby="heading-education"
      className="perf-section scroll-mt-20 border-b border-white/10 bg-[#151020]/28 py-20 lg:py-28"
    >
      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.26em] text-[#FFAC60] uppercase">
              UNIVERSITY &amp; HALL OF FAME · EDUCATION &amp; CLUBS
            </p>
            <h2
              id="heading-education"
              className="mt-1 font-display text-4xl tracking-wide text-[#FFF4E6] sm:text-6xl"
            >
              EDUCATION &amp; ACHIEVEMENTS
            </h2>
          </div>

          <button
            type="button"
            onClick={() => navigateToSection('city-map')}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#d5c7df] hover:text-[#50E3D1]"
          >
            <Compass className="h-3.5 w-3.5 text-[#50E3D1]" />
            Back to Map
          </button>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Education Timeline */}
          <div className="lg:col-span-5">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#252044] ring-1 ring-[#FFAC60]/50">
                <GraduationCap className="h-6 w-6 text-[#FFAC60]" />
              </div>
              <div>
                <div className="text-xs font-bold tracking-widest text-[#50E3D1] uppercase">
                  {PERSONAL_INFO.education.period} · {PERSONAL_INFO.education.status}
                </div>
                <h3 className="mt-1 font-display text-3xl text-[#FFF4E6]">
                  {PERSONAL_INFO.education.institution.toUpperCase()}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#FFAC60]">
                  {PERSONAL_INFO.education.degree}
                </p>
              </div>
            </div>

            <ol className="mt-8 space-y-5 border-l border-white/15 pl-6 text-sm">
              <li className="relative">
                <span className="absolute top-1.5 -left-[29px] h-2.5 w-2.5 rounded-full bg-[#FFAC60] ring-4 ring-[#151020]" />
                <div className="text-xs font-bold text-[#FFAC60]">2026 · Cohort Entry</div>
                <div className="font-semibold text-[#FFF4E6]">B.Tech CSE (AI/ML)</div>
                <p className="text-xs text-[#d5c7df]">
                  First-year undergraduate studies in computer science, artificial intelligence, and machine learning.
                </p>
              </li>
              <li className="relative">
                <span className="absolute top-1.5 -left-[29px] h-2.5 w-2.5 rounded-full bg-[#50E3D1] ring-4 ring-[#151020]" />
                <div className="text-xs font-bold text-[#50E3D1]">2026 · Campus Engagement</div>
                <div className="font-semibold text-[#FFF4E6]">Three Active Club Memberships</div>
                <p className="text-xs text-[#d5c7df]">
                  SharkSphere, Student Development Club, and IRIS Club.
                </p>
              </li>
            </ol>
          </div>

          {/* Right: Collectible Club Membership Emblems */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-[#FF72B6]" />
                <h3 className="font-condensed text-2xl tracking-wider text-[#FFF4E6]">
                  CLUB MEMBERSHIPS
                </h3>
              </div>
              <span className="text-[11px] text-[#d5c7df]">
                Original collectible emblems (not official institutional logos)
              </span>
            </div>

            <div className="space-y-4">
              {CLUB_MEMBERSHIPS.map((club) => (
                <article
                  key={club.id}
                  data-vl-club="true"
                  data-vl-accent={club.accent}
                  onMouseEnter={() => setEngineClubAccent(club.accent)}
                  className="group relative flex items-center gap-5 overflow-hidden rounded-2xl bg-[#1b142d]/88 p-5 transition duration-200 hover:-translate-y-0.5 hover:bg-[#221a38] hover:ring-1 hover:ring-white/25"
                >
                  {/* Subtle Metallic Illumination Sweep on Emblem Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-y-8 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/14 to-transparent opacity-0 transition-all duration-700 group-hover:left-[125%] group-hover:opacity-100"
                  />
                  <div className="relative z-10 transition-transform duration-200 group-hover:scale-105">
                    <ClubEmblem type={club.emblemType} accent={club.accent} />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-display text-2xl tracking-wide text-[#FFF4E6]">
                        {club.name.toUpperCase()}
                      </h4>
                      <span
                        className="text-[11px] font-bold tracking-wider uppercase"
                        style={{ color: club.accent }}
                      >
                        · {club.focus}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#d5c7df]">
                      {club.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
})
