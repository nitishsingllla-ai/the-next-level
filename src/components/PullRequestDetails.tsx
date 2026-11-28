import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  FileCode2,
  GitPullRequest,
  X,
  XCircle,
} from 'lucide-react'
import { type PullRequestRecord, SAI_REPO } from '../data/portfolioData'

interface PullRequestDetailsProps {
  pr: PullRequestRecord | null
  onClose: () => void
}

export const PullRequestDetails: React.FC<PullRequestDetailsProps> = ({ pr, onClose }) => {
  const cardRef = useRef<HTMLDivElement | null>(null)
  const scanBarRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!pr || !cardRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, scale: 0.96, y: 10 },
        { opacity: 1, scale: 1, y: 0, duration: 0.28, ease: 'power3.out' },
      )
      if (scanBarRef.current) {
        gsap.fromTo(
          scanBarRef.current,
          { yPercent: -100, opacity: 0.9 },
          { yPercent: 600, opacity: 0, duration: 0.42, ease: 'power2.out' },
        )
      }
    }, cardRef)
    return () => ctx.revert()
  }, [pr])

  if (!pr) return null

  const missionStatus = pr.merged
    ? { label: 'MISSION COMPLETE', color: '#50E3D1', Icon: CheckCircle2 }
    : pr.state === 'open'
      ? { label: 'ACTIVE MISSION', color: '#FFAC60', Icon: Clock }
      : { label: 'CLOSED — NOT MERGED', color: '#FF72B6', Icon: XCircle }

  const StatusIcon = missionStatus.Icon

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Pull Request #${pr.number} Verification Details`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d0916]/85 p-4 backdrop-blur-md"
    >
      <div
        ref={cardRef}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#1b142d] p-6 shadow-2xl"
      >
        <div
          ref={scanBarRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#50E3D1]/25 to-transparent"
        />
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 rounded-lg border border-white/15 bg-white/5 p-2 text-[#FFF4E6]/80 hover:text-[#FF72B6]"
          aria-label="Close PR details"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Status Header */}
        <div className="flex flex-wrap items-center gap-2 pr-10">
          <span className="rounded-lg border border-white/15 bg-[#151020] px-2.5 py-1 font-mono text-xs font-bold text-[#FFF4E6]">
            PR #{pr.number}
          </span>
          <span
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-extrabold tracking-wider uppercase"
            style={{
              backgroundColor: `${missionStatus.color}20`,
              color: missionStatus.color,
            }}
          >
            <StatusIcon className="h-3.5 w-3.5" />
            {missionStatus.label}
          </span>
          <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-semibold text-[#50E3D1]">
            {pr.dayLabel} · {pr.labId}
          </span>
        </div>

        <h3 className="mt-4 font-heading text-xl font-bold leading-snug text-[#FFF4E6] [overflow-wrap:anywhere]">
          {pr.title}
        </h3>

        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#d5c7df]">
          <span className="inline-flex items-center gap-1.5">
            <GitPullRequest className="h-3.5 w-3.5 text-[#50E3D1]" />
            {SAI_REPO.fullName}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#FFAC60]" />
            Submitted: {new Date(pr.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            })}
          </span>
          {pr.changedFiles > 0 && (
            <span className="inline-flex items-center gap-1.5">
              <FileCode2 className="h-3.5 w-3.5 text-[#FF72B6]" />
              {pr.changedFiles} files changed (+{pr.additions} / -{pr.deletions})
            </span>
          )}
        </div>

        {/* Merged Celebration Callout (when merged) */}
        {pr.merged && (
          <div className="mt-4 rounded-2xl border border-[#50E3D1]/60 bg-[#50E3D1]/15 p-4">
            <p className="text-xs font-extrabold tracking-widest text-[#50E3D1] uppercase">
              MISSION COMPLETE — VERIFIED MERGED CONTRIBUTION
            </p>
            <p className="mt-1 text-xs text-[#FFF4E6]">
              Merged on {pr.mergedAt ? new Date(pr.mergedAt).toLocaleString() : 'GitHub'}.
            </p>
          </div>
        )}

        <div className="mt-5 rounded-2xl border border-white/10 bg-[#151020]/80 p-4">
          <div className="text-[11px] font-bold tracking-widest text-[#50E3D1] uppercase">
            Verified Contribution Summary
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[#FFF4E6]/90">{pr.summary}</p>
        </div>

        {/* React Concepts */}
        <div className="mt-5">
          <div className="text-[11px] font-bold tracking-widest text-[#FFAC60] uppercase">
            Relevant React Concepts
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {pr.reactConcepts.map((c) => (
              <span
                key={c}
                className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-[#FFF4E6]"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* Changed Files */}
        {pr.files.length > 0 && (
          <div className="mt-5">
            <div className="text-[11px] font-bold tracking-widest text-[#FF72B6] uppercase">
              Key Files Changed
            </div>
            <ul className="mt-2 max-h-40 space-y-1 overflow-y-auto rounded-xl border border-white/10 bg-[#151020] p-3 font-mono text-[11px] text-[#d5c7df]">
              {pr.files.map((file) => (
                <li key={file} className="truncate">
                  {file}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-[#d5c7df] hover:text-[#FFF4E6]"
          >
            Close Inspector
          </button>
          <a
            href={pr.htmlUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#50E3D1] px-5 py-2.5 text-xs font-extrabold tracking-wider text-[#151020] transition hover:brightness-110"
          >
            VERIFY PR #{pr.number} ON GITHUB
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  )
}
