import React, { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  GraduationCap,
  Mail,
} from 'lucide-react'
import {
  ACADEMIC_RUBRIC,
  CLUB_MEMBERSHIPS,
  PERSONAL_INFO,
  PERSONAL_PROJECTS,
  type PullRequestRecord,
  SAI_REPO,
  SKILLS_DATA,
  VERIFIED_SAI_PRS_SNAPSHOT,
} from '../data/portfolioData'
import { fetchSaiPullRequests } from '../utils/githubService'
import { useApp } from '../context/AppContext'

export const FacultyMode: React.FC = () => {
  const { setMode, privacy } = useApp()
  const [prs, setPrs] = useState<PullRequestRecord[]>(VERIFIED_SAI_PRS_SNAPSHOT)
  const [prSource, setPrSource] = useState<'live' | 'snapshot'>('snapshot')

  useEffect(() => {
    let active = true
    fetchSaiPullRequests().then((res) => {
      if (!active) return
      setPrs(res.prs)
      setPrSource(res.source)
    })
    return () => {
      active = false
    }
  }, [])

  const openCount = prs.filter((p) => !p.merged && p.state === 'open').length
  const closedCount = prs.filter((p) => !p.merged && p.state === 'closed').length
  const mergedCount = prs.filter((p) => p.merged).length

  return (
    <main className="min-h-screen bg-[#120e1c] pt-20 text-[#FFF4E6]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Top Academic Evaluation Banner */}
        <div className="rounded-3xl border border-[#50E3D1]/40 bg-[#1b152c] p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#50E3D1]/40 bg-[#50E3D1]/15 px-3 py-1 text-xs font-extrabold tracking-wider text-[#50E3D1] uppercase">
                <GraduationCap className="h-4 w-4" />
                FACULTY MODE · ZERO-DELAY ACADEMIC EVALUATION VIEW
              </span>
              <h1 className="mt-3 font-display text-4xl tracking-wide text-[#FFF4E6] sm:text-5xl">
                {PERSONAL_INFO.name.toUpperCase()} — PORTFOLIO EVALUATION DOSSIER
              </h1>
              <p className="mt-1 text-sm text-[#d5c7df]">
                {PERSONAL_INFO.education.degree} · {PERSONAL_INFO.education.institution} (
                {PERSONAL_INFO.education.period})
              </p>
            </div>

            <button
              type="button"
              onClick={() => setMode('story')}
              className="inline-flex items-center gap-2 rounded-xl border border-[#FF72B6]/50 bg-[#FF72B6]/15 px-4 py-2.5 text-xs font-bold text-[#FF72B6] transition hover:bg-[#FF72B6]/25"
            >
              <ArrowLeft className="h-4 w-4" />
              Switch to Interactive Story Mode
            </button>
          </div>

          {/* One-Click Academic Rubric Coverage Checklist */}
          <div className="mt-6 border-t border-white/10 pt-5">
            <div className="mb-3 flex items-center gap-2 text-xs font-extrabold tracking-widest text-[#FFAC60] uppercase">
              <ClipboardCheck className="h-4 w-4" />
              10-Mark Academic Rubric Quick Jump Checklist
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {ACADEMIC_RUBRIC.map((item) => (
                <a
                  key={item.id}
                  href={`#faculty-${item.id}`}
                  className="flex items-start justify-between gap-2 rounded-xl border border-white/10 bg-[#151020] p-3 text-left transition hover:border-[#50E3D1]"
                >
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#FFF4E6]">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#50E3D1]" />
                      {item.category}
                    </div>
                    <p className="mt-1 text-[11px] text-[#d5c7df]">{item.verificationNote}</p>
                  </div>
                  <span className="shrink-0 rounded-md bg-[#50E3D1]/15 px-2 py-0.5 text-[11px] font-extrabold text-[#50E3D1]">
                    {item.marks}M
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* 1. ABOUT ME (1 Mark) */}
        <section id="faculty-about" className="mt-8 rounded-3xl border border-white/12 bg-[#1a1428] p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="font-display text-3xl text-[#FFF4E6]">1. ABOUT ME</h2>
            <span className="rounded-lg bg-[#FF72B6]/20 px-2.5 py-1 text-xs font-bold text-[#FF72B6]">
              1.0 Mark
            </span>
          </div>
          <div className="mt-4 grid gap-6 md:grid-cols-3">
            <div className="space-y-2 text-xs text-[#d5c7df]">
              <p>
                <strong className="text-[#FFF4E6]">Name:</strong> {PERSONAL_INFO.name}
              </p>
              <p>
                <strong className="text-[#FFF4E6]">Hometown:</strong>{' '}
                {privacy.hideHometown ? 'Hidden via privacy setting' : PERSONAL_INFO.hometown}
              </p>
              <p>
                <strong className="text-[#FFF4E6]">Status:</strong>{' '}
                {PERSONAL_INFO.education.status}
              </p>
              <p>
                <strong className="text-[#FFF4E6]">Identity:</strong> {PERSONAL_INFO.identity}
              </p>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-[#FFF4E6]/90 md:col-span-2">
              {PERSONAL_INFO.bioParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        {/* 2. SKILLS (1.5 Marks) */}
        <section id="faculty-skills" className="mt-8 rounded-3xl border border-white/12 bg-[#1a1428] p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="font-display text-3xl text-[#FFF4E6]">2. SKILLS</h2>
            <span className="rounded-lg bg-[#FFAC60]/20 px-2.5 py-1 text-xs font-bold text-[#FFAC60]">
              1.5 Marks
            </span>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {(['PROGRAMMING', 'DEVELOPMENT', 'BUSINESS & ENTREPRENEURSHIP'] as const).map(
              (cat) => (
                <div key={cat} className="rounded-2xl border border-white/10 bg-[#151020] p-4">
                  <h3 className="text-xs font-extrabold tracking-widest text-[#50E3D1] uppercase">
                    {cat}
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {SKILLS_DATA.filter((s) => s.category === cat).map((s) => (
                      <li key={s.id} className="border-b border-white/5 pb-2 last:border-0">
                        <div className="text-sm font-bold text-[#FFF4E6]">{s.name}</div>
                        <div className="mt-0.5 text-xs text-[#d5c7df]">{s.description}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              ),
            )}
          </div>
        </section>

        {/* 3. S&AI OPEN-SOURCE CONTRIBUTIONS (3 Marks — Dedicated Section) */}
        <section
          id="faculty-contributions"
          className="mt-8 rounded-3xl border border-[#50E3D1]/40 bg-[#1a1428] p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <div>
              <h2 className="font-display text-3xl text-[#FFF4E6]">
                3. S&amp;AI OPEN-SOURCE CONTRIBUTIONS (30 DAYS OF REACT)
              </h2>
              <p className="text-xs text-[#50E3D1]">
                Repository: {SAI_REPO.fullName} · Author: @{SAI_REPO.author} · Source:{' '}
                {prSource === 'live' ? 'Live GitHub API' : 'Verified Local Snapshot (2026-11-28)'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={SAI_REPO.authorFilteredUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#50E3D1] px-3 py-1.5 text-xs font-extrabold text-[#151020]"
              >
                Verify All PRs on GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <span className="rounded-lg bg-[#50E3D1]/20 px-2.5 py-1 text-xs font-bold text-[#50E3D1]">
                3.0 Marks
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-white/10 bg-[#151020] p-3 text-xs">
              <div className="text-[#d5c7df]">Total PRs</div>
              <div className="font-display text-2xl text-[#FFF4E6]">{prs.length}</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#151020] p-3 text-xs">
              <div className="text-[#50E3D1]">Merged (Complete)</div>
              <div className="font-display text-2xl text-[#50E3D1]">{mergedCount}</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#151020] p-3 text-xs">
              <div className="text-[#FFAC60]">Open (Active Mission)</div>
              <div className="font-display text-2xl text-[#FFAC60]">{openCount}</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#151020] p-3 text-xs">
              <div className="text-[#FF72B6]">Closed — Not Merged</div>
              <div className="font-display text-2xl text-[#FF72B6]">{closedCount}</div>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#151020] text-[11px] uppercase text-[#d5c7df]">
                <tr>
                  <th className="px-3 py-2.5">PR #</th>
                  <th className="px-3 py-2.5">Title &amp; Day</th>
                  <th className="px-3 py-2.5">Status</th>
                  <th className="px-3 py-2.5">Submitted</th>
                  <th className="px-3 py-2.5">Verify</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 bg-[#181226]">
                {prs.map((pr) => (
                  <tr key={pr.number}>
                    <td className="px-3 py-2.5 font-mono font-bold">#{pr.number}</td>
                    <td className="px-3 py-2.5 text-[#FFF4E6]">{pr.title}</td>
                    <td className="px-3 py-2.5 font-bold">
                      {pr.merged ? (
                        <span className="text-[#50E3D1]">MISSION COMPLETE (Merged)</span>
                      ) : pr.state === 'open' ? (
                        <span className="text-[#FFAC60]">ACTIVE MISSION (Open)</span>
                      ) : (
                        <span className="text-[#FF72B6]">CLOSED — NOT MERGED</span>
                      )}
                    </td>
                    <td className="px-3 py-2.5 text-[#d5c7df]">
                      {new Date(pr.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </td>
                    <td className="px-3 py-2.5">
                      <a
                        href={pr.htmlUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-[#50E3D1] hover:underline"
                      >
                        GitHub <ExternalLink className="h-3 w-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. PERSONAL PROJECTS (2.5 Marks) */}
        <section id="faculty-projects" className="mt-8 rounded-3xl border border-white/12 bg-[#1a1428] p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="font-display text-3xl text-[#FFF4E6]">4. PERSONAL PROJECTS</h2>
            <span className="rounded-lg bg-[#9254DE]/25 px-2.5 py-1 text-xs font-bold text-[#FF72B6]">
              2.5 Marks
            </span>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {PERSONAL_PROJECTS.map((proj) => (
              <article
                key={proj.id}
                className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#151020] p-5"
              >
                <div>
                  <div className="text-[11px] font-bold tracking-widest text-[#50E3D1] uppercase">
                    Project {proj.order} · {proj.category}
                  </div>
                  <h3 className="mt-1 font-display text-2xl text-[#FFF4E6]">
                    {proj.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#d5c7df]">{proj.summary}</p>
                  <div className="mt-3 text-xs">
                    <strong className="text-[#50E3D1]">Verified Live Features:</strong>
                    <ul className="mt-1 list-disc space-y-1 pl-4 text-[#FFF4E6]/85">
                      {proj.verifiedPrototypeFeatures.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-2.5 text-xs">
                    <strong className="text-[#FFAC60]">Conceptual / Simulated Scope:</strong>
                    <ul className="mt-1 list-disc space-y-1 pl-4 text-[#d5c7df]">
                      {proj.proposedOrSimulatedCapabilities.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-3">
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-extrabold text-[#151020]"
                    style={{ backgroundColor: proj.palette.primary }}
                  >
                    Live Website <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-bold text-[#FFF4E6]"
                    >
                      GitHub Repo <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 5. EDUCATION & ACHIEVEMENTS (1 Mark) */}
        <section id="faculty-education" className="mt-8 rounded-3xl border border-white/12 bg-[#1a1428] p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="font-display text-3xl text-[#FFF4E6]">
              5. EDUCATION &amp; CLUB MEMBERSHIPS
            </h2>
            <span className="rounded-lg bg-[#FFAC60]/20 px-2.5 py-1 text-xs font-bold text-[#FFAC60]">
              1.0 Mark
            </span>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#151020] p-4">
              <div className="text-xs font-bold text-[#50E3D1]">
                {PERSONAL_INFO.education.period} · {PERSONAL_INFO.education.status}
              </div>
              <div className="mt-1 text-base font-bold text-[#FFF4E6]">
                {PERSONAL_INFO.education.institution}
              </div>
              <div className="text-xs text-[#d5c7df]">{PERSONAL_INFO.education.degree}</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#151020] p-4">
              <div className="text-xs font-bold text-[#FF72B6]">Campus Club Memberships</div>
              <ul className="mt-2 space-y-1.5 text-xs text-[#FFF4E6]">
                {CLUB_MEMBERSHIPS.map((c) => (
                  <li key={c.id}>
                    <strong>{c.name}</strong> — {c.focus}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 6. CONTACT (1 Mark) */}
        <section id="faculty-contact" className="mt-8 rounded-3xl border border-white/12 bg-[#1a1428] p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="font-display text-3xl text-[#FFF4E6]">6. CONTACT</h2>
            <span className="rounded-lg bg-[#FF72B6]/20 px-2.5 py-1 text-xs font-bold text-[#FF72B6]">
              1.0 Mark
            </span>
          </div>
          <div className="mt-4 flex flex-wrap gap-3 text-xs">
            <a
              href={PERSONAL_INFO.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#151020] px-4 py-2.5 font-bold text-[#50E3D1]"
            >
              GitHub: @{PERSONAL_INFO.links.githubUsername} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PERSONAL_INFO.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#151020] px-4 py-2.5 font-bold text-[#FF72B6]"
            >
              LinkedIn: Nitish Singla <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#151020] px-4 py-2.5 font-semibold text-[#FFF4E6]">
              <Mail className="h-3.5 w-3.5 text-[#FFAC60]" />
              {privacy.hideEmail ? 'Hidden via privacy setting' : PERSONAL_INFO.links.email}
            </span>
          </div>
        </section>
      </div>
    </main>
  )
}
