import React from 'react'
import { Award, Compass, GraduationCap, Shield } from 'lucide-react'
import { CLUB_MEMBERSHIPS, PERSONAL_INFO } from '../data/portfolioData'
import { useApp } from '../context/AppContext'

const ClubEmblem: React.FC<{ type: 'shark' | 'dev' | 'iris'; accent: string }> = ({
  type,
  accent,
}) => {
  return (
    <svg viewBox="0 0 80 80" className="h-16 w-16" aria-hidden="true">
      <defs>
        <linearGradient id={`emblem-${type}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={accent} />
          <stop offset="100%" stopColor="#FFF4E6" />
        </linearGradient>
      </defs>
      <polygon
        points="40,4 72,20 72,60 40,76 8,60 8,20"
        fill="#151020"
        stroke={`url(#emblem-${type})`}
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
}

export const AchievementGallery: React.FC = () => {
  const { navigateToSection } = useApp()

  return (
    <section
      id="section-education"
      aria-labelledby="heading-education"
      className="relative border-b border-white/10 bg-gradient-to-b from-[#151020] to-[#1b142d] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.26em] text-[#FFAC60] uppercase">
              LOCATION 05 · UNIVERSITY &amp; HALL OF FAME · 1.0 MARK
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
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-[#FFF4E6] hover:border-[#50E3D1]"
          >
            <Compass className="h-3.5 w-3.5 text-[#50E3D1]" />
            Return to Map
          </button>
        </div>

        {/* Education Dossier */}
        <div className="rounded-3xl border border-[#FFAC60]/35 bg-[#252044]/70 p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#FFAC60]/50 bg-[#151020]">
                <GraduationCap className="h-7 w-7 text-[#FFAC60]" />
              </div>
              <div>
                <span className="text-[11px] font-bold tracking-[0.22em] text-[#50E3D1] uppercase">
                  UNDERGRADUATE DEGREE · {PERSONAL_INFO.education.period}
                </span>
                <h3 className="mt-1 font-display text-3xl tracking-wide text-[#FFF4E6]">
                  {PERSONAL_INFO.education.institution.toUpperCase()}
                </h3>
                <p className="mt-1 font-heading text-base font-semibold text-[#FFAC60]">
                  {PERSONAL_INFO.education.degree}
                </p>
              </div>
            </div>

            <span className="rounded-full border border-[#50E3D1]/40 bg-[#50E3D1]/15 px-3.5 py-1.5 text-xs font-bold text-[#50E3D1]">
              Status: {PERSONAL_INFO.education.status}
            </span>
          </div>

          {/* Academic Timeline */}
          <div className="mt-6 grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#151020]/70 p-4">
              <div className="text-xs font-bold text-[#FFAC60]">2026 · Enrollment</div>
              <div className="mt-1 text-sm font-semibold text-[#FFF4E6]">
                Entered B.Tech CSE (AI/ML)
              </div>
              <p className="mt-1 text-xs text-[#d5c7df]">
                First-year undergraduate cohort at Newton School of Technology, Pune.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#151020]/70 p-4">
              <div className="text-xs font-bold text-[#50E3D1]">2026 · Campus Clubs</div>
              <div className="mt-1 text-sm font-semibold text-[#FFF4E6]">
                3 Technical &amp; Venture Communities
              </div>
              <p className="mt-1 text-xs text-[#d5c7df]">
                Active member of SharkSphere, Student Development Club, and IRIS Club.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#151020]/70 p-4">
              <div className="text-xs font-bold text-[#FF72B6]">2026–2030 · Trajectory</div>
              <div className="mt-1 text-sm font-semibold text-[#FFF4E6]">
                Building AI Products &amp; Open Source
              </div>
              <p className="mt-1 text-xs text-[#d5c7df]">
                Combining software development, AI experimentation, and entrepreneurship.
              </p>
            </div>
          </div>
        </div>

        {/* Collectible Club Membership Emblems */}
        <div className="mt-8">
          <div className="mb-4 flex items-center gap-2">
            <Award className="h-4 w-4 text-[#FF72B6]" />
            <h3 className="font-condensed text-2xl tracking-wider text-[#FFF4E6]">
              CAMPUS CLUB MEMBERSHIPS (ORIGINAL COLLECTIBLE EMBLEMS)
            </h3>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {CLUB_MEMBERSHIPS.map((club) => (
              <article
                key={club.id}
                className="group relative overflow-hidden rounded-3xl border border-white/12 bg-[#1e1736]/85 p-6 transition hover:-translate-y-1 hover:border-white/30"
              >
                <div className="flex items-center justify-between">
                  <ClubEmblem type={club.emblemType} accent={club.accent} />
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase"
                    style={{
                      backgroundColor: `${club.accent}20`,
                      color: club.accent,
                    }}
                  >
                    <Shield className="h-3 w-3" />
                    Member
                  </span>
                </div>

                <h4 className="mt-4 font-display text-2xl tracking-wide text-[#FFF4E6]">
                  {club.name.toUpperCase()}
                </h4>
                <p className="text-xs font-semibold" style={{ color: club.accent }}>
                  {club.focus}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#d5c7df]">
                  {club.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
