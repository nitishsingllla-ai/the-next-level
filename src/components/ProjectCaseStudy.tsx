import React, { useState } from 'react'
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Code2,
  Cpu,
  FlaskConical,
} from 'lucide-react'
import { type PersonalProject } from '../data/portfolioData'

interface ProjectCaseStudyProps {
  project: PersonalProject
}

export const ProjectCaseStudy: React.FC<ProjectCaseStudyProps> = ({ project }) => {
  const [activeStageIdx, setActiveStageIdx] = useState(0)

  const currentStage = project.architecture[activeStageIdx] || project.architecture[0]

  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-12">
      {/* Left: Narrative, Problem/Solution & Launch Actions */}
      <div className="space-y-5 lg:col-span-7">
        <div
          className="rounded-3xl border bg-[#1e1736]/85 p-6"
          style={{ borderColor: `${project.palette.primary}4D` }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className="rounded-full px-3 py-1 text-[11px] font-extrabold tracking-widest uppercase"
              style={{
                backgroundColor: `${project.palette.primary}20`,
                color: project.palette.primary,
              }}
            >
              PROJECT {project.order} · {project.missionTitle}
            </span>
            <span className="text-xs font-semibold text-[#50E3D1]">{project.category}</span>
          </div>

          <h3 className="mt-3 font-display text-4xl tracking-wide text-[#FFF4E6] sm:text-5xl">
            {project.name.toUpperCase()}
          </h3>

          {project.contextNote && (
            <p className="mt-2 inline-block rounded-lg border border-white/10 bg-[#151020]/80 px-3 py-1.5 text-xs font-medium text-[#FFAC60]">
              {project.contextNote}
            </p>
          )}

          <p className="mt-3 text-sm leading-relaxed text-[#FFF4E6]/90 sm:text-base">
            {project.summary}
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#151020]/75 p-4">
              <div className="text-[11px] font-bold tracking-widest text-[#FF72B6] uppercase">
                Problem Addressed
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#d5c7df]">{project.problem}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#151020]/75 p-4">
              <div className="text-[11px] font-bold tracking-widest text-[#50E3D1] uppercase">
                Proposed Solution
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#d5c7df]">{project.solution}</p>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="mt-5">
            <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-[#FFAC60] uppercase">
              <Cpu className="h-3.5 w-3.5" />
              Technology Stack
            </div>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/15 bg-[#151020] px-3 py-1 text-xs font-semibold text-[#FFF4E6]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-extrabold tracking-wider text-[#151020] shadow-lg transition hover:scale-[1.02]"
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
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-xs font-bold tracking-wider text-[#FFF4E6] transition hover:border-[#50E3D1] hover:text-[#50E3D1]"
              >
                <Code2 className="h-4 w-4" />
                VIEW REPOSITORY
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Interactive Architecture Visualization Pipeline */}
        <div className="rounded-3xl border border-white/12 bg-[#1e1736]/80 p-6">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="font-condensed text-xl tracking-wider text-[#FFF4E6]">
              INTERACTIVE ARCHITECTURE PIPELINE
            </h4>
            <span className="text-[11px] text-[#50E3D1]">Click any stage to inspect</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {project.architecture.map((stage, idx) => {
              const active = idx === activeStageIdx
              return (
                <React.Fragment key={stage.id}>
                  <button
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      active
                        ? 'text-[#151020]'
                        : 'border-white/15 bg-[#151020]/75 text-[#FFF4E6] hover:border-white/35'
                    }`}
                    style={
                      active
                        ? {
                            backgroundColor: project.palette.primary,
                            borderColor: project.palette.primary,
                          }
                        : undefined
                    }
                  >
                    {stage.label}
                  </button>
                  {idx < project.architecture.length - 1 && (
                    <ChevronRight className="h-4 w-4 shrink-0 text-[#FFF4E6]/40" />
                  )}
                </React.Fragment>
              )
            })}
          </div>

          {currentStage && (
            <div className="mt-4 rounded-2xl border border-white/10 bg-[#151020]/85 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-heading text-sm font-bold text-[#FFF4E6]">
                  {currentStage.label}
                </span>
                <span
                  className="rounded-md px-2 py-0.5 text-[10px] font-bold uppercase"
                  style={{
                    backgroundColor: `${project.palette.secondary}22`,
                    color: project.palette.secondary,
                  }}
                >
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

      {/* Right: Honest Distinction — Verified Prototype vs Proposed/Simulated */}
      <div className="flex flex-col gap-5 lg:col-span-5">
        <div className="rounded-3xl border border-[#50E3D1]/35 bg-[#1b2434]/80 p-6">
          <div className="flex items-center gap-2 text-xs font-extrabold tracking-widest text-[#50E3D1] uppercase">
            <CheckCircle2 className="h-4 w-4" />
            Verified Working Prototype Features
          </div>
          <p className="mt-1 text-[11px] text-[#d5c7df]">
            Observed directly on the deployed website:
          </p>
          <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#FFF4E6]/90">
            {project.verifiedPrototypeFeatures.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#50E3D1]" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-[#FFAC60]/35 bg-[#241b2c]/80 p-6">
          <div className="flex items-center gap-2 text-xs font-extrabold tracking-widest text-[#FFAC60] uppercase">
            <FlaskConical className="h-4 w-4" />
            Proposed / Conceptual &amp; Simulated Scope
          </div>
          <p className="mt-1 text-[11px] text-[#d5c7df]">
            Clearly distinguished from production claims:
          </p>
          <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#FFF4E6]/85">
            {project.proposedOrSimulatedCapabilities.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFAC60]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
