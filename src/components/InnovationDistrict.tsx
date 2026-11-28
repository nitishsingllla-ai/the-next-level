import React, { memo, useEffect } from 'react'
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react'
import { PERSONAL_PROJECTS } from '../data/portfolioData'
import { useAppCore } from '../context/AppContext'
import { setEngineProjectWorld } from '../motion/scrollEngineStore'
import { WorldTransformationEngine } from './WorldTransformationEngine'
import { ProjectCaseStudy } from './ProjectCaseStudy'

export const InnovationDistrict: React.FC = memo(() => {
  const { activeProjectId, setActiveProjectId, navigateToSection } = useAppCore()

  useEffect(() => {
    setEngineProjectWorld(activeProjectId)
  }, [activeProjectId])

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
      className="perf-section scroll-mt-20 border-b border-white/10 bg-[#151020]/28 py-20 lg:py-28"
    >
      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.26em] text-[#C79DFF] uppercase">
              INNOVATION DISTRICT · PERSONAL PROJECTS
            </p>
            <h2
              id="heading-projects"
              className="mt-1 font-display text-4xl tracking-wide text-[#FFF4E6] sm:text-6xl"
            >
              FOUR INTERACTIVE WORLDS
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex items-center gap-1 rounded-xl bg-white/5 px-3 py-2 text-xs font-semibold text-[#FFF4E6] hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Prev World
            </button>
            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-1 rounded-xl bg-white/5 px-3 py-2 text-xs font-semibold text-[#FFF4E6] hover:bg-white/10"
            >
              Next World
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => navigateToSection('city-map')}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#d5c7df] hover:text-[#50E3D1]"
            >
              <Compass className="h-3.5 w-3.5 text-[#50E3D1]" />
              Map
            </button>
          </div>
        </div>

        {/* Clean World Tabs */}
        <div
          className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          role="tablist"
          aria-label="Personal Project Worlds"
        >
          {PERSONAL_PROJECTS.map((proj) => {
            const active = proj.id === activeProject.id
            const tabAccent = proj.id === 'nebula' ? '#C79DFF' : proj.palette.primary
            return (
              <button
                key={proj.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-vl-project="true"
                data-vl-project-name={proj.name}
                data-vl-project-category={proj.category}
                data-vl-accent={tabAccent}
                onClick={() => setActiveProjectId(proj.id)}
                className={`rounded-2xl p-4 text-left transition duration-150 ${
                  active
                    ? 'bg-[#252044] ring-2'
                    : 'bg-[#151020]/70 ring-1 ring-white/10 hover:bg-[#1e1736]'
                }`}
                style={
                  active
                    ? ({ '--tw-ring-color': tabAccent } as React.CSSProperties)
                    : undefined
                }
              >
                <div className="text-[10px] font-extrabold tracking-widest uppercase" style={{ color: tabAccent }}>
                  {proj.order} · {proj.missionTitle}
                </div>
                <div className="mt-1 font-display text-2xl tracking-wide text-[#FFF4E6]">
                  {proj.name.toUpperCase()}
                </div>
              </button>
            )
          })}
        </div>

        {/* Active Project World Canvas (Only active world renders) */}
        <WorldTransformationEngine project={activeProject} />

        {/* Asymmetric Editorial Case Study (in-place update avoids 51 DOM node teardown/reflows) */}
        <ProjectCaseStudy project={activeProject} />
      </div>
    </section>
  )
})
