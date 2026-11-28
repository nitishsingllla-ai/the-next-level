import React from 'react'
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react'
import { PERSONAL_PROJECTS } from '../data/portfolioData'
import { useApp } from '../context/AppContext'
import { WorldTransformationEngine } from './WorldTransformationEngine'
import { ProjectCaseStudy } from './ProjectCaseStudy'

export const InnovationDistrict: React.FC = () => {
  const { activeProjectId, setActiveProjectId, navigateToSection } = useApp()

  const activeIdx = Math.max(
    0,
    PERSONAL_PROJECTS.findIndex((p) => p.id === activeProjectId),
  )
  const activeProject = PERSONAL_PROJECTS[activeIdx] || PERSONAL_PROJECTS[0]

  const goPrev = () => {
    const prevIdx = (activeIdx - 1 + PERSONAL_PROJECTS.length) % PERSONAL_PROJECTS.length
    setActiveProjectId(PERSONAL_PROJECTS[prevIdx].id)
  }

  const goNext = () => {
    const nextIdx = (activeIdx + 1) % PERSONAL_PROJECTS.length
    setActiveProjectId(PERSONAL_PROJECTS[nextIdx].id)
  }

  return (
    <section
      id="section-projects"
      aria-labelledby="heading-projects"
      className="relative border-b border-white/10 bg-[#151020] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.26em] text-[#9254DE] uppercase">
              LOCATION 04 · THE INNOVATION DISTRICT · 2.5 / 10 MARKS
            </p>
            <h2
              id="heading-projects"
              className="mt-1 font-display text-4xl tracking-wide text-[#FFF4E6] sm:text-6xl"
            >
              PERSONAL PROJECTS
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#d5c7df]">
              Four distinct interactive worlds linked by the World Transformation Engine—each clearly separating verified live prototype features from conceptual system architecture.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-[#FFF4E6] hover:border-[#FF72B6]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Prev World
            </button>
            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-[#FFF4E6] hover:border-[#50E3D1]"
            >
              Next World
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => navigateToSection('city-map')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-[#FFF4E6] hover:border-[#50E3D1]"
            >
              <Compass className="h-3.5 w-3.5 text-[#50E3D1]" />
              Return to Map
            </button>
          </div>
        </div>

        {/* 4 Independent Project World Tabs */}
        <div
          className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          role="tablist"
          aria-label="Personal Project Worlds"
        >
          {PERSONAL_PROJECTS.map((proj) => {
            const active = proj.id === activeProject.id
            return (
              <button
                key={proj.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveProjectId(proj.id)}
                className={`rounded-2xl border p-4 text-left transition ${
                  active
                    ? 'bg-[#252044] shadow-xl'
                    : 'border-white/10 bg-[#1e1736]/60 hover:border-white/25'
                }`}
                style={{
                  borderColor: active ? proj.palette.primary : undefined,
                }}
              >
                <div className="flex items-center justify-between text-[10px] font-extrabold tracking-widest uppercase">
                  <span style={{ color: proj.palette.primary }}>PROJECT {proj.order}</span>
                  <span className="text-[#FFF4E6]/60">{proj.missionTitle}</span>
                </div>
                <div className="mt-1.5 font-display text-2xl tracking-wide text-[#FFF4E6]">
                  {proj.name.toUpperCase()}
                </div>
                <div className="mt-0.5 line-clamp-1 text-xs text-[#d5c7df]">{proj.category}</div>
              </button>
            )
          })}
        </div>

        {/* Signature Morphing Environmental Stage */}
        <WorldTransformationEngine project={activeProject} />

        {/* Full Case Study for Selected Project */}
        <ProjectCaseStudy key={activeProject.id} project={activeProject} />
      </div>
    </section>
  )
}
