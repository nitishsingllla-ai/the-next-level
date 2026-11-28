import React, { memo, useEffect, useMemo, useRef, useState } from 'react'
import { Briefcase, Code2, Compass, Cpu, Wrench } from 'lucide-react'
import { SKILLS_DATA, type SkillItem } from '../data/portfolioData'
import { useAppActions, useAppCore } from '../context/AppContext'
import { setEngineSkillAccent } from '../motion/scrollEngineStore'
import { viceLensStore } from '../motion/viceLensStore'

const CATEGORIES: Array<{ id: SkillItem['category']; label: string }> = [
  { id: 'PROGRAMMING', label: 'Programming' },
  { id: 'DEVELOPMENT', label: 'Development' },
  { id: 'BUSINESS & ENTREPRENEURSHIP', label: 'Entrepreneurship & Business' },
]

const PROJECT_NODES = [
  { id: 'UrbanPulse AI', y: 52, color: '#FFAC60' },
  { id: 'SpringSage', y: 120, color: '#50E3D1' },
  { id: 'NEBULA LAB', y: 188, color: '#C79DFF' },
  { id: 'NEURALVERSE', y: 256, color: '#FF72B6' },
  { id: 'S&AI 30-Days-Of-React', y: 324, color: '#FFF4E6' },
]

export const SkillGarage: React.FC = memo(() => {
  const { navigateToSection } = useAppActions()
  const { cursorMode, cursorContextEffects, reduceMotion, mode } = useAppCore()
  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILLS_DATA[0].id)
  const svgRef = useRef<SVGSVGElement | null>(null)
  const gravityNodesRef = useRef<Array<SVGCircleElement | null>>([])

  const gravityEnabled =
    mode === 'story' && !reduceMotion && cursorMode === 'vice-lens' && cursorContextEffects

  // Restrained magnetic attraction/repulsion strictly on decorative SVG node dots (never clickable DOM/text)
  useEffect(() => {
    if (!gravityEnabled) {
      gravityNodesRef.current.forEach((el) => {
        if (el) el.removeAttribute('transform')
      })
      return
    }
    return viceLensStore.subscribe((f) => {
      const svg = svgRef.current
      if (!svg || !f.inside || f.isTouch || f.zone !== 'skills-gravity') {
        gravityNodesRef.current.forEach((el) => {
          if (el && el.hasAttribute('transform')) el.removeAttribute('transform')
        })
        return
      }
      const rect = svg.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return
      // Convert pointer viewport position once into SVG 600x375 coordinates (zero per-node reflow!)
      const ptrSvgX = ((f.sx - rect.left) / rect.width) * 600
      const ptrSvgY = ((f.sy - rect.top) / rect.height) * 375

      gravityNodesRef.current.forEach((el, idx) => {
        const proj = PROJECT_NODES[idx]
        if (!el || !proj) return
        const nodeX = 419
        const nodeY = proj.y
        const dx = ptrSvgX - nodeX
        const dy = ptrSvgY - nodeY
        const dist = Math.hypot(dx, dy)
        if (dist > 150 || dist < 1) {
          if (el.hasAttribute('transform')) el.removeAttribute('transform')
          return
        }
        const dir = idx % 2 === 0 ? 1 : -0.7
        const force = (1 - dist / 150) * 6.5 * dir
        el.setAttribute(
          'transform',
          `translate(${((dx / dist) * force).toFixed(2)}, ${((dy / dist) * force).toFixed(2)})`,
        )
      })
    })
  }, [gravityEnabled])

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
      className="perf-section scroll-mt-20 border-b border-white/10 bg-[#151020]/28 py-20 lg:py-28"
    >
      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.26em] text-[#FFAC60] uppercase">
              SKILL GARAGE · INTERACTIVE WORKSHOP
            </p>
            <h2
              id="heading-skills"
              className="mt-1 font-display text-4xl tracking-wide text-[#FFF4E6] sm:text-6xl"
            >
              SKILLS &amp; CAPABILITIES
            </h2>
          </div>

          <button
            type="button"
            onClick={() => navigateToSection('city-map')}
            className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[#d5c7df] hover:text-[#50E3D1]"
          >
            <Compass className="h-3.5 w-3.5 text-[#50E3D1]" />
            Back to Map
          </button>
        </div>

        {/* Compact Workshop Selector Row */}
        <div className="grid gap-6 md:grid-cols-3">
          {CATEGORIES.map((cat) => {
            const items = SKILLS_DATA.filter((s) => s.category === cat.id)
            return (
              <div key={cat.id} className="space-y-2.5">
                <div className="flex items-center gap-2 pb-1 text-xs font-bold tracking-widest text-[#FFF4E6]/80 uppercase">
                  {categoryIcon(cat.id)}
                  <span>{cat.label}</span>
                </div>

                <div className="space-y-2">
                  {items.map((skill) => {
                    const active = skill.id === selectedSkill.id
                    return (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => {
                          setSelectedSkillId(skill.id)
                          setEngineSkillAccent(skill.accent)
                        }}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left transition duration-150 ${
                          active
                            ? 'bg-[#252044] text-[#FFF4E6] ring-1'
                            : 'bg-[#151020]/70 text-[#d5c7df] hover:bg-[#1e1736]'
                        }`}
                        style={
                          active
                            ? ({ '--tw-ring-color': skill.accent } as React.CSSProperties)
                            : undefined
                        }
                      >
                        <span className="font-heading text-sm font-bold">{skill.name}</span>
                        <span
                          className="shrink-0 whitespace-nowrap text-[11px] font-bold"
                          style={{ color: skill.accent }}
                        >
                          {skill.connectedProjects.length} projects
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* Asymmetric Workbench: Assembled Skill Module + Clean SVG Graph */}
        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-3xl bg-[#151020]/85 p-7 ring-1 ring-white/10 lg:col-span-6">
            <div>
              <span
                className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-widest uppercase"
                style={{ color: selectedSkill.accent }}
              >
                <Wrench className="h-3.5 w-3.5" />
                WORKSHOP MODULE · {selectedSkill.category}
              </span>
              <h3 className="mt-2 font-display text-3xl tracking-wide text-[#FFF4E6]">
                {selectedSkill.name.toUpperCase()}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#FFF4E6]/90">
                {selectedSkill.description}
              </p>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-[11px] font-bold tracking-widest text-[#50E3D1] uppercase">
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
                  <h4 className="text-[11px] font-bold tracking-widest text-[#FFAC60] uppercase">
                    Tools &amp; Concepts
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedSkill.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-white/5 px-2.5 py-1 text-xs font-medium text-[#FFF4E6]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <span className="text-[11px] font-bold tracking-widest text-[#FF72B6] uppercase">
                Connected Builds:{' '}
              </span>
              <span className="text-xs font-semibold text-[#FFF4E6]">
                {selectedSkill.connectedProjects.join(' · ')}
              </span>
            </div>
          </div>

          {/* Crisp Lightweight SVG Connection Matrix (Zero heavy SVG filters) */}
          <div className="rounded-3xl bg-[#151020]/85 p-6 ring-1 ring-white/10 lg:col-span-6">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-heading text-sm font-bold text-[#FFF4E6]">
                Skill-to-Project Connections ({selectedSkill.name})
              </h3>
              <span className="text-[11px] text-[#50E3D1]">No synthetic % scores</span>
            </div>

            <svg
              ref={svgRef}
              viewBox="0 0 600 375"
              className="w-full"
              role="img"
              aria-label="Interactive skill to project connection graph"
            >
              {SKILLS_DATA.map((skill, sIdx) => {
                const sy = 34 + sIdx * 43
                const isSelected = skill.id === selectedSkill.id
                return PROJECT_NODES.map((proj) => {
                  if (!skill.connectedProjects.includes(proj.id)) return null
                  const pathD = `M 196 ${sy} C 305 ${sy}, 305 ${proj.y}, 404 ${proj.y}`
                  return (
                    <path
                      key={`${skill.id}-${proj.id}`}
                      d={pathD}
                      fill="none"
                      stroke={isSelected ? skill.accent : '#ffffff'}
                      strokeOpacity={isSelected ? 0.92 : 0.07}
                      strokeWidth={isSelected ? 2.5 : 1}
                      className="transition-all duration-300"
                    />
                  )
                })
              })}

              {SKILLS_DATA.map((skill, idx) => {
                const y = 34 + idx * 43
                const active = skill.id === selectedSkill.id
                return (
                  <g
                    key={skill.id}
                    transform={`translate(10, ${y - 14})`}
                    className="cursor-pointer"
                    onClick={() => setSelectedSkillId(skill.id)}
                  >
                    <rect
                      width="186"
                      height="28"
                      rx="8"
                      fill={active ? '#252044' : '#1b142d'}
                      stroke={active ? skill.accent : 'rgba(255,255,255,0.12)'}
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

              {PROJECT_NODES.map((proj, idx) => {
                const isHighlighted = selectedSkill.connectedProjects.includes(proj.id)
                return (
                  <g key={proj.id} transform={`translate(404, ${proj.y - 18})`}>
                    <rect
                      width="186"
                      height="36"
                      rx="10"
                      fill={isHighlighted ? '#252044' : '#1b142d'}
                      stroke={isHighlighted ? proj.color : 'rgba(255,255,255,0.1)'}
                      strokeWidth={isHighlighted ? 2 : 1}
                    />
                    <circle
                      ref={(el) => {
                        gravityNodesRef.current[idx] = el
                      }}
                      cx="15"
                      cy="18"
                      r="4.5"
                      fill={proj.color}
                    />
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
})
