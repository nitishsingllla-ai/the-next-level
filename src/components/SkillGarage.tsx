import React, { useMemo, useState } from 'react'
import { Briefcase, Code2, Compass, Cpu, Wrench } from 'lucide-react'
import { SKILLS_DATA, type SkillItem } from '../data/portfolioData'
import { useApp } from '../context/AppContext'

const CATEGORIES: SkillItem['category'][] = [
  'PROGRAMMING',
  'DEVELOPMENT',
  'BUSINESS & ENTREPRENEURSHIP',
]

const PROJECT_NODES = [
  { id: 'UrbanPulse AI', y: 55, color: '#FFAC60' },
  { id: 'SpringSage', y: 125, color: '#50E3D1' },
  { id: 'NEBULA LAB', y: 195, color: '#9254DE' },
  { id: 'NEURALVERSE', y: 265, color: '#FF72B6' },
  { id: 'S&AI 30-Days-Of-React', y: 335, color: '#FFF4E6' },
]

export const SkillGarage: React.FC = () => {
  const { navigateToSection } = useApp()
  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILLS_DATA[0].id)

  const selectedSkill = useMemo(
    () => SKILLS_DATA.find((s) => s.id === selectedSkillId) || SKILLS_DATA[0],
    [selectedSkillId],
  )

  const categoryIcon = (cat: SkillItem['category']) => {
    if (cat === 'PROGRAMMING') return <Code2 className="h-4 w-4 text-[#50E3D1]" />
    if (cat === 'DEVELOPMENT') return <Cpu className="h-4 w-4 text-[#FF72B6]" />
    return <Briefcase className="h-4 w-4 text-[#FFAC60]" />
  }

  return (
    <section
      id="section-skills"
      aria-labelledby="heading-skills"
      className="relative border-b border-white/10 bg-[#151020] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.26em] text-[#FFAC60] uppercase">
              LOCATION 02 · THE TECHNOLOGY GARAGE · 1.5 MARKS
            </p>
            <h2
              id="heading-skills"
              className="mt-1 font-display text-4xl tracking-wide text-[#FFF4E6] sm:text-6xl"
            >
              SKILLS &amp; CAPABILITIES
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#d5c7df]">
              Select any capability module below to inspect how technical engineering and entrepreneurial thinking power real projects—presented clearly without arbitrary proficiency percentages.
            </p>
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

        {/* 3 Organized Skill Category Columns */}
        <div className="grid gap-5 md:grid-cols-3">
          {CATEGORIES.map((category) => {
            const items = SKILLS_DATA.filter((s) => s.category === category)
            return (
              <div
                key={category}
                className="rounded-3xl border border-white/12 bg-[#1e1736]/75 p-5"
              >
                <div className="mb-4 flex items-center gap-2 border-b border-white/10 pb-3">
                  {categoryIcon(category)}
                  <h3 className="font-condensed text-xl tracking-wider text-[#FFF4E6]">
                    {category}
                  </h3>
                </div>

                <div className="space-y-2.5">
                  {items.map((skill) => {
                    const active = skill.id === selectedSkill.id
                    return (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => setSelectedSkillId(skill.id)}
                        className={`w-full rounded-2xl border p-3.5 text-left transition ${
                          active
                            ? 'bg-[#252044] shadow-lg'
                            : 'border-white/10 bg-[#151020]/70 hover:border-white/25'
                        }`}
                        style={{
                          borderColor: active ? skill.accent : undefined,
                          boxShadow: active ? `0 0 24px ${skill.accent}22` : undefined,
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-heading text-sm font-bold text-[#FFF4E6]">
                            {skill.name}
                          </span>
                          <span
                            className="shrink-0 whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-bold uppercase"
                            style={{
                              backgroundColor: `${skill.accent}20`,
                              color: skill.accent,
                            }}
                          >
                            {skill.connectedProjects.length} Links
                          </span>
                        </div>
                        <p className="mt-1 line-clamp-2 text-xs text-[#d5c7df]">
                          {skill.description}
                        </p>
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* Assembled Technology Module + Live Skill Connection Graph */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Assembled Module Inspector */}
          <div
            className="rounded-3xl border bg-[#252044]/75 p-6 transition-all duration-300 lg:col-span-6"
            style={{ borderColor: `${selectedSkill.accent}66` }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-widest uppercase"
                style={{
                  backgroundColor: `${selectedSkill.accent}22`,
                  color: selectedSkill.accent,
                }}
              >
                <Wrench className="h-3.5 w-3.5" />
                MODULE ASSEMBLED · {selectedSkill.category}
              </span>
            </div>

            <h3 className="mt-4 font-display text-3xl tracking-wide text-[#FFF4E6]">
              {selectedSkill.name.toUpperCase()}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#FFF4E6]/90">
              {selectedSkill.description}
            </p>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <h4 className="text-[11px] font-bold tracking-[0.2em] text-[#50E3D1] uppercase">
                  Practical Applications
                </h4>
                <ul className="mt-2 space-y-2 text-xs text-[#d5c7df]">
                  {selectedSkill.applications.map((app) => (
                    <li key={app} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: selectedSkill.accent }}
                      />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-[11px] font-bold tracking-[0.2em] text-[#FFAC60] uppercase">
                  Technologies &amp; Practices
                </h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedSkill.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/15 bg-[#151020]/75 px-2.5 py-1 text-xs font-medium text-[#FFF4E6]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <h4 className="mt-4 text-[11px] font-bold tracking-[0.2em] text-[#FF72B6] uppercase">
                  Applied In
                </h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedSkill.connectedProjects.map((proj) => (
                    <span
                      key={proj}
                      className="rounded-lg border px-2.5 py-1 text-xs font-bold"
                      style={{
                        borderColor: `${selectedSkill.accent}55`,
                        backgroundColor: `${selectedSkill.accent}18`,
                        color: '#FFF4E6',
                      }}
                    >
                      {proj}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Skill-to-Project Connection Graph */}
          <div className="rounded-3xl border border-white/12 bg-[#1b142d] p-6 lg:col-span-6">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold tracking-[0.22em] text-[#50E3D1] uppercase">
                  SKILL CONNECTION GRAPH
                </p>
                <h3 className="font-heading text-base font-bold text-[#FFF4E6]">
                  How {selectedSkill.name} Connects to Real Work
                </h3>
              </div>
              <span className="text-[11px] text-[#d5c7df]">Click skills on the left</span>
            </div>

            <svg
              viewBox="0 0 600 390"
              className="w-full"
              role="img"
              aria-label="Interactive skill to project connection graph"
            >
              <defs>
                <filter id="energy-glow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Edges between all skills (left) and projects (right) */}
              {SKILLS_DATA.map((skill, sIdx) => {
                const sy = 36 + sIdx * 44
                const isSelected = skill.id === selectedSkill.id
                return PROJECT_NODES.map((proj) => {
                  const connected = skill.connectedProjects.includes(proj.id)
                  if (!connected) return null
                  const pathD = `M 195 ${sy} C 310 ${sy}, 300 ${proj.y}, 405 ${proj.y}`
                  return (
                    <g key={`${skill.id}-${proj.id}`}>
                      <path
                        d={pathD}
                        fill="none"
                        stroke={isSelected ? skill.accent : '#ffffff'}
                        strokeOpacity={isSelected ? 0.9 : 0.08}
                        strokeWidth={isSelected ? 2.8 : 1}
                        filter={isSelected ? 'url(#energy-glow)' : undefined}
                      />
                      {isSelected && (
                        <circle r="4" fill="#FFF4E6">
                          <animateMotion dur="2s" repeatCount="indefinite" path={pathD} />
                        </circle>
                      )}
                    </g>
                  )
                })
              })}

              {/* Left Skill Nodes */}
              {SKILLS_DATA.map((skill, idx) => {
                const y = 36 + idx * 44
                const active = skill.id === selectedSkill.id
                return (
                  <g
                    key={skill.id}
                    transform={`translate(12, ${y - 14})`}
                    className="cursor-pointer"
                    onClick={() => setSelectedSkillId(skill.id)}
                  >
                    <rect
                      width="183"
                      height="28"
                      rx="8"
                      fill={active ? '#252044' : '#151020'}
                      stroke={active ? skill.accent : 'rgba(255,255,255,0.16)'}
                      strokeWidth={active ? 2 : 1}
                    />
                    <text
                      x="12"
                      y="18"
                      fill={active ? '#FFF4E6' : '#d5c7df'}
                      fontSize="11"
                      fontWeight={active ? '700' : '500'}
                    >
                      {skill.name}
                    </text>
                  </g>
                )
              })}

              {/* Right Project Nodes */}
              {PROJECT_NODES.map((proj) => {
                const isHighlighted = selectedSkill.connectedProjects.includes(proj.id)
                return (
                  <g key={proj.id} transform={`translate(405, ${proj.y - 18})`}>
                    <rect
                      width="184"
                      height="36"
                      rx="10"
                      fill={isHighlighted ? '#252044' : '#151020'}
                      stroke={isHighlighted ? proj.color : 'rgba(255,255,255,0.14)'}
                      strokeWidth={isHighlighted ? 2.2 : 1}
                    />
                    <circle cx="15" cy="18" r="4.5" fill={proj.color} />
                    <text
                      x="28"
                      y="22"
                      fill={isHighlighted ? '#FFF4E6' : '#a89bb8'}
                      fontSize="11"
                      fontWeight="700"
                    >
                      {proj.id}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
