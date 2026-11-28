import React, { memo, useState } from 'react'
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Code2,
  FlaskConical,
  Monitor,
} from 'lucide-react'
import { type PersonalProject } from '../data/portfolioData'

interface ProjectCaseStudyProps {
  project: PersonalProject
}

export const ProjectCaseStudy: React.FC<ProjectCaseStudyProps> = memo(({ project }) => {
  const [stageState, setStageState] = useState<{ projectId: string; idx: number }>({
    projectId: project.id,
    idx: 0,
  })
  const activeStageIdx = stageState.projectId === project.id ? stageState.idx : 0
  const setActiveStageIdx = (idx: number) => setStageState({ projectId: project.id, idx })
  const currentStage = project.architecture[activeStageIdx] || project.architecture[0]

  return (
    <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
      {/* Left Asymmetric Editorial Column: Actual Screenshot + Architecture Pipeline */}
      <div className="space-y-6 lg:col-span-6">
        {/* Actual Live Deployment Screenshot Frame */}
        <figure
          data-vl-project="true"
          data-vl-project-name={project.name}
          data-vl-project-category={project.category}
          data-vl-accent={project.palette.primary}
          className="overflow-hidden rounded-3xl bg-[#110d1b] ring-1 ring-white/15 shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-[#1a142a] px-4 py-2.5 text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-bold tracking-wider text-[#50E3D1] uppercase">
              <Monitor className="h-3.5 w-3.5" />
              Actual Live Deployment Screenshot
            </span>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="truncate max-w-[200px] font-mono text-[#d5c7df] hover:text-[#FFF4E6]"
            >
              {project.liveUrl.replace(/^https?:\/\//, '')}
            </a>
          </div>
          <img
            src={project.screenshotUrl}
            alt={`Live screenshot of ${project.name}`}
            width={1024}
            height={576}
            loading="lazy"
            decoding="async"
            className="aspect-[16/9] w-full object-cover object-top"
          />
        </figure>

        {/* Interactive Architecture Pipeline */}
        <div className="rounded-3xl bg-[#1a142a] p-6 ring-1 ring-white/10">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-condensed text-xl tracking-wider text-[#FFF4E6]">
              SYSTEM ARCHITECTURE PIPELINE
            </h3>
            <span className="text-[11px] font-semibold text-[#50E3D1]">
              Select stage
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {project.architecture.map((stage, idx) => {
              const active = idx === activeStageIdx
              return (
                <React.Fragment key={stage.id}>
                  <button
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    className={`rounded-xl px-3 py-2 text-xs font-bold transition ${
                      active
                        ? 'text-[#151020]'
                        : 'bg-[#151020] text-[#FFF4E6] ring-1 ring-white/12 hover:ring-white/30'
                    }`}
                    style={active ? { backgroundColor: project.palette.primary } : undefined}
                  >
                    {stage.label}
                  </button>
                  {idx < project.architecture.length - 1 && (
                    <ChevronRight className="h-4 w-4 shrink-0 text-[#FFF4E6]/35" />
                  )}
                </React.Fragment>
              )
            })}
          </div>

          {currentStage && (
            <div className="mt-4 rounded-2xl bg-[#151020]/90 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-heading text-sm font-bold text-[#FFF4E6]">
                  {currentStage.label}
                </span>
                <span className="text-[11px] font-bold text-[#50E3D1] uppercase">
                  {currentStage.tech}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#d5c7df]">
                {currentStage.detail}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Right Editorial Column: Story, Stack, Verified vs Conceptual, Launch */}
      <div className="space-y-6 lg:col-span-6">
        <div>
          <p className="text-xs font-bold tracking-[0.22em] text-[#FFAC60] uppercase">
            PROJECT {project.order} · {project.category}
          </p>
          <h3 className="mt-1 font-display text-4xl tracking-wide text-[#FFF4E6] sm:text-5xl">
            {project.name.toUpperCase()}
          </h3>
          {project.contextNote && (
            <p className="mt-2 text-xs font-semibold text-[#50E3D1]">{project.contextNote}</p>
          )}
          <p className="mt-3 text-base leading-relaxed text-[#FFF4E6]/90">{project.summary}</p>
        </div>

        <div className="grid gap-4 border-y border-white/10 py-5 sm:grid-cols-2">
          <div>
            <div className="text-[11px] font-bold tracking-widest text-[#FF72B6] uppercase">
              Problem Addressed
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#d5c7df]">{project.problem}</p>
          </div>
          <div>
            <div className="text-[11px] font-bold tracking-widest text-[#50E3D1] uppercase">
              Solution Approach
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#d5c7df]">{project.solution}</p>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg bg-white/5 px-3 py-1 text-xs font-semibold text-[#FFF4E6]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Verified Features vs Conceptual/Simulated Scope */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-[#16232e]/80 p-4 ring-1 ring-[#50E3D1]/30">
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-widest text-[#50E3D1] uppercase">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Verified Live Features
            </div>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#FFF4E6]/88">
              {project.verifiedPrototypeFeatures.map((feat) => (
                <li key={feat}>• {feat}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#241b2c]/80 p-4 ring-1 ring-[#FFAC60]/30">
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-widest text-[#FFAC60] uppercase">
              <FlaskConical className="h-3.5 w-3.5" />
              Conceptual / Simulated Scope
            </div>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#d5c7df]">
              {project.proposedOrSimulatedCapabilities.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Prominent Launch Actions */}
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-xs font-extrabold tracking-wider text-[#151020] shadow-xl transition hover:scale-[1.02]"
            style={{ backgroundColor: project.palette.primary }}
          >
            {project.launchLabel}
            <ArrowUpRight className="h-4 w-4" />
          </a>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-3.5 text-xs font-bold tracking-wider text-[#FFF4E6] transition hover:border-[#50E3D1] hover:text-[#50E3D1]"
            >
              <Code2 className="h-4 w-4" />
              GITHUB REPOSITORY
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  )
})
