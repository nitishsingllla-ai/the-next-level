import React, { useEffect, useMemo, useState } from 'react'
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  GitPullRequest,
  RefreshCw,
  Search,
  ShieldCheck,
  XCircle,
} from 'lucide-react'
import { type PullRequestRecord, SAI_REPO, VERIFIED_SAI_PRS_SNAPSHOT } from '../data/portfolioData'
import { fetchSaiPullRequests } from '../utils/githubService'
import { useApp } from '../context/AppContext'
import { PullRequestDetails } from './PullRequestDetails'

type StatusFilter = 'all' | 'merged' | 'open' | 'closed'

export const ContributionDashboard: React.FC = () => {
  const { navigateToSection } = useApp()

  const [prs, setPrs] = useState<PullRequestRecord[]>(VERIFIED_SAI_PRS_SNAPSHOT)
  const [source, setSource] = useState<'live' | 'snapshot'>('snapshot')
  const [lastUpdated, setLastUpdated] = useState<string>(SAI_REPO.snapshotLastVerified)
  const [statusMessage, setStatusMessage] = useState<string>(
    'Initialized from verified local snapshot; syncing with GitHub API...',
  )
  const [loading, setLoading] = useState<boolean>(false)
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [selectedPr, setSelectedPr] = useState<PullRequestRecord | null>(null)

  const refreshFromGitHub = async () => {
    setLoading(true)
    const result = await fetchSaiPullRequests()
    setPrs(result.prs)
    setSource(result.source)
    setLastUpdated(result.lastFetched)
    setStatusMessage(result.statusMessage)
    setLoading(false)
  }

  useEffect(() => {
    let active = true
    fetchSaiPullRequests().then((result) => {
      if (!active) return
      setPrs(result.prs)
      setSource(result.source)
      setLastUpdated(result.lastFetched)
      setStatusMessage(result.statusMessage)
    })
    return () => {
      active = false
    }
  }, [])

  const stats = useMemo(() => {
    const merged = prs.filter((p) => p.merged).length
    const open = prs.filter((p) => !p.merged && p.state === 'open').length
    const closedUnmerged = prs.filter((p) => !p.merged && p.state === 'closed').length
    return { total: prs.length, merged, open, closedUnmerged }
  }, [prs])

  const filteredPrs = useMemo(() => {
    return prs.filter((pr) => {
      if (statusFilter === 'merged' && !pr.merged) return false
      if (statusFilter === 'open' && (pr.merged || pr.state !== 'open')) return false
      if (statusFilter === 'closed' && (pr.merged || pr.state !== 'closed')) return false

      if (!searchQuery.trim()) return true
      const q = searchQuery.toLowerCase()
      return (
        String(pr.number).includes(q) ||
        pr.title.toLowerCase().includes(q) ||
        pr.dayLabel.toLowerCase().includes(q) ||
        pr.labId.toLowerCase().includes(q) ||
        pr.reactConcepts.some((c) => c.toLowerCase().includes(q))
      )
    })
  }, [prs, statusFilter, searchQuery])

  // Group PRs by React curriculum day for the activity bar chart
  const dayDistribution = useMemo(() => {
    const counts = new Map<string, { day: string; open: number; closed: number; merged: number }>()
    prs.forEach((p) => {
      const entry = counts.get(p.dayLabel) || { day: p.dayLabel, open: 0, closed: 0, merged: 0 }
      if (p.merged) entry.merged += 1
      else if (p.state === 'open') entry.open += 1
      else entry.closed += 1
      counts.set(p.dayLabel, entry)
    })
    return Array.from(counts.values())
  }, [prs])

  const getMissionBadge = (pr: PullRequestRecord) => {
    if (pr.merged) {
      return {
        text: 'MISSION COMPLETE',
        color: '#50E3D1',
        Icon: CheckCircle2,
      }
    }
    if (pr.state === 'open') {
      return {
        text: 'ACTIVE MISSION',
        color: '#FFAC60',
        Icon: Clock,
      }
    }
    return {
      text: 'CLOSED — NOT MERGED',
      color: '#FF72B6',
      Icon: XCircle,
    }
  }

  return (
    <section
      id="section-contributions"
      aria-labelledby="heading-contributions"
      className="relative border-b border-white/10 bg-gradient-to-b from-[#171229] via-[#151020] to-[#19132b] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Independent Academic Section Header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#50E3D1]/45 bg-[#50E3D1]/15 px-3 py-1 text-[11px] font-extrabold tracking-[0.22em] text-[#50E3D1] uppercase">
                LOCATION 03 · MISSION HEADQUARTERS · 3.0 / 10 MARKS
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-[#FFF4E6]/80">
                Dedicated Open-Source Section (Separate from Personal Projects)
              </span>
            </div>

            <h2
              id="heading-contributions"
              className="mt-3 font-display text-4xl tracking-wide text-[#FFF4E6] sm:text-6xl"
            >
              S&amp;AI OPEN-SOURCE CONTRIBUTIONS
            </h2>
            <p className="mt-1 font-condensed text-xl tracking-[0.16em] text-[#FFAC60] sm:text-2xl">
              30 DAYS OF REACT · REPOSITORY: {SAI_REPO.fullName}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={refreshFromGitHub}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-[#50E3D1]/45 bg-[#50E3D1]/15 px-4 py-2 text-xs font-bold text-[#50E3D1] transition hover:bg-[#50E3D1]/25 disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Verifying...' : 'Re-Verify via GitHub API'}
            </button>
            <a
              href={SAI_REPO.authorFilteredUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#FFF4E6] px-4 py-2 text-xs font-extrabold text-[#151020] transition hover:bg-[#50E3D1]"
            >
              View Author PRs on GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => navigateToSection('city-map')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-[#FFF4E6] transition hover:border-[#50E3D1]"
            >
              <Compass className="h-3.5 w-3.5 text-[#50E3D1]" />
              Return to Map
            </button>
          </div>
        </div>

        {/* Live Verification Banner */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/12 bg-[#252044]/65 px-5 py-3.5 text-xs">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#50E3D1]" />
            <span className="text-[#FFF4E6]">
              <strong>Query:</strong>{' '}
              <code className="rounded bg-[#151020] px-2 py-0.5 text-[#50E3D1]">
                {SAI_REPO.searchQuery}
              </code>{' '}
              · {statusMessage}
            </span>
          </div>
          <div className="flex items-center gap-3 text-[#d5c7df]">
            <span className="rounded-md border border-white/10 bg-[#151020] px-2 py-0.5 font-semibold uppercase">
              Source: {source === 'live' ? 'Live GitHub REST API' : 'Verified Snapshot Fallback'}
            </span>
            <span>
              Last Verified:{' '}
              {new Date(lastUpdated).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>
        </div>

        {/* KPI Mission Metrics */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-white/12 bg-[#1e1736]/80 p-5">
            <div className="text-[11px] font-bold tracking-widest text-[#d5c7df] uppercase">
              Total Pull Requests
            </div>
            <div className="mt-2 font-display text-4xl text-[#FFF4E6]">{stats.total}</div>
            <div className="mt-1 text-xs text-[#d5c7df]">Authored by @{SAI_REPO.author}</div>
          </div>

          <div className="rounded-2xl border border-[#50E3D1]/35 bg-[#50E3D1]/10 p-5">
            <div className="text-[11px] font-bold tracking-widest text-[#50E3D1] uppercase">
              Merged PRs · MISSION COMPLETE
            </div>
            <div className="mt-2 font-display text-4xl text-[#50E3D1]">{stats.merged}</div>
            <div className="mt-1 text-xs text-[#FFF4E6]/80">
              {stats.merged === 0
                ? '0 merged yet — open PRs are never mislabeled as merged'
                : 'Verified merged into upstream'}
            </div>
          </div>

          <div className="rounded-2xl border border-[#FFAC60]/35 bg-[#FFAC60]/10 p-5">
            <div className="text-[11px] font-bold tracking-widest text-[#FFAC60] uppercase">
              Open PRs · ACTIVE MISSION
            </div>
            <div className="mt-2 font-display text-4xl text-[#FFAC60]">{stats.open}</div>
            <div className="mt-1 text-xs text-[#FFF4E6]/80">
              Awaiting maintainer review in upstream repo
            </div>
          </div>

          <div className="rounded-2xl border border-[#FF72B6]/35 bg-[#FF72B6]/10 p-5">
            <div className="text-[11px] font-bold tracking-widest text-[#FF72B6] uppercase">
              Closed — Not Merged
            </div>
            <div className="mt-2 font-display text-4xl text-[#FF72B6]">{stats.closedUnmerged}</div>
            <div className="mt-1 text-xs text-[#FFF4E6]/80">
              Superseded/closed iterations tracked transparently
            </div>
          </div>
        </div>

        {/* Activity Graph + Curriculum Coverage Timeline */}
        <div className="mt-7 grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-white/12 bg-[#1e1736]/80 p-6 lg:col-span-7">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold tracking-[0.2em] text-[#50E3D1] uppercase">
                  CONTRIBUTION ACTIVITY GRAPH
                </p>
                <h3 className="font-heading text-base font-bold text-[#FFF4E6]">
                  Pull Requests by 30-Days-Of-React Module
                </h3>
              </div>
              <div className="flex items-center gap-3 text-[11px]">
                <span className="inline-flex items-center gap-1 text-[#FFAC60]">
                  <span className="h-2 w-2 rounded-full bg-[#FFAC60]" /> Open
                </span>
                <span className="inline-flex items-center gap-1 text-[#FF72B6]">
                  <span className="h-2 w-2 rounded-full bg-[#FF72B6]" /> Closed-Unmerged
                </span>
                <span className="inline-flex items-center gap-1 text-[#50E3D1]">
                  <span className="h-2 w-2 rounded-full bg-[#50E3D1]" /> Merged
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {dayDistribution.map((item) => {
                const totalForDay = item.open + item.closed + item.merged
                return (
                  <div key={item.day} className="grid grid-cols-12 items-center gap-3 text-xs">
                    <div className="col-span-3 font-semibold text-[#FFF4E6] sm:col-span-2">
                      {item.day}
                    </div>
                    <div className="col-span-7 flex h-5 overflow-hidden rounded-full bg-[#151020] p-0.5 sm:col-span-8">
                      {item.merged > 0 && (
                        <div
                          className="h-full rounded-l-full bg-[#50E3D1]"
                          style={{ width: `${(item.merged / 5) * 100}%` }}
                          title={`${item.merged} Merged`}
                        />
                      )}
                      {item.open > 0 && (
                        <div
                          className="h-full bg-[#FFAC60]"
                          style={{ width: `${(item.open / 5) * 100}%` }}
                          title={`${item.open} Open`}
                        />
                      )}
                      {item.closed > 0 && (
                        <div
                          className="h-full rounded-r-full bg-[#FF72B6]"
                          style={{ width: `${(item.closed / 5) * 100}%` }}
                          title={`${item.closed} Closed-Unmerged`}
                        />
                      )}
                    </div>
                    <div className="col-span-2 text-right font-mono text-[#d5c7df]">
                      {totalForDay} PR{totalForDay > 1 ? 's' : ''}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-white/12 bg-[#1e1736]/80 p-6 lg:col-span-5">
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#FFAC60] uppercase">
              CONTRIBUTION TIMELINE
            </p>
            <h3 className="font-heading text-base font-bold text-[#FFF4E6]">
              Actual Submission Chronology
            </h3>
            <div className="mt-4 space-y-3.5 text-xs">
              <div className="border-l-2 border-[#50E3D1] pl-3.5">
                <div className="font-bold text-[#50E3D1]">Nov 17, 2026 · Kickoff</div>
                <p className="mt-0.5 text-[#d5c7df]">
                  Submitted PR #86 (Day 19 R19-T041 Cat-Gallery Filtering with Playwright reference comparison).
                </p>
              </div>
              <div className="border-l-2 border-[#FFAC60] pl-3.5">
                <div className="font-bold text-[#FFAC60]">Nov 18, 2026 · Core Applied Labs Sprint</div>
                <p className="mt-0.5 text-[#d5c7df]">
                  Submitted Day 2, Day 3, Day 10, Day 14, Day 21, and Day 30 React labs (PRs #87–#101) with deterministic fixtures and automated Playwright checks.
                </p>
              </div>
              <div className="border-l-2 border-[#FF72B6] pl-3.5">
                <div className="font-bold text-[#FF72B6]">Nov 21, 2026 · React Context Isolation</div>
                <p className="mt-0.5 text-[#d5c7df]">
                  Submitted PR #105 (Day 26 R19-T047 Theme Context with nested consumers and independent provider subtree isolation).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Search & Status Filters */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <div className="relative min-w-[240px] flex-1 sm:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#d5c7df]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search PR #, Day, lab ID, or React concept..."
              aria-label="Search S&AI pull requests"
              className="w-full rounded-xl border border-white/15 bg-[#1e1736] py-2.5 pr-4 pl-10 text-xs text-[#FFF4E6] placeholder:text-[#d5c7df]/60 focus:border-[#50E3D1] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter pull requests by status">
            {(
              [
                ['all', `All (${stats.total})`],
                ['open', `Active Mission (${stats.open})`],
                ['closed', `Closed — Not Merged (${stats.closedUnmerged})`],
                ['merged', `Mission Complete (${stats.merged})`],
              ] as [StatusFilter, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setStatusFilter(key)}
                className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                  statusFilter === key
                    ? 'border-[#50E3D1] bg-[#50E3D1] text-[#151020]'
                    : 'border-white/15 bg-[#1e1736] text-[#d5c7df] hover:border-white/30'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Pull Request Cards Grid */}
        {filteredPrs.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-white/12 bg-[#1e1736]/70 p-8 text-center">
            <p className="font-heading text-base font-bold text-[#FFF4E6]">
              No pull requests match the selected filter.
            </p>
            <p className="mt-1 text-xs text-[#d5c7df]">
              {statusFilter === 'merged'
                ? 'Currently 0 PRs are merged upstream — active submissions remain open under review.'
                : 'Try clearing the search query or selecting All.'}
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {filteredPrs.map((pr) => {
              const badge = getMissionBadge(pr)
              const BadgeIcon = badge.Icon
              return (
                <article
                  key={pr.number}
                  className="flex min-w-0 flex-col justify-between rounded-2xl border border-white/12 bg-[#1e1736]/85 p-5 transition hover:border-white/25"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-md bg-[#151020] px-2 py-0.5 font-mono text-xs font-bold text-[#FFF4E6]">
                          <GitPullRequest className="h-3.5 w-3.5 text-[#50E3D1]" />#{pr.number}
                        </span>
                        <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-semibold text-[#50E3D1]">
                          {pr.dayLabel} · {pr.labId}
                        </span>
                      </div>

                      <span
                        className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider uppercase"
                        style={{
                          backgroundColor: `${badge.color}20`,
                          color: badge.color,
                        }}
                      >
                        <BadgeIcon className="h-3 w-3" />
                        {badge.text}
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-sm font-bold leading-snug text-[#FFF4E6] [overflow-wrap:anywhere]">
                      {pr.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-[#d5c7df]">{pr.summary}</p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {pr.reactConcepts.slice(0, 4).map((concept) => (
                        <span
                          key={concept}
                          className="rounded-md border border-white/10 bg-[#151020]/80 px-2 py-0.5 text-[10px] font-medium text-[#FFF4E6]/85"
                        >
                          {concept}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-[11px] text-[#d5c7df]">
                    <span>
                      {new Date(pr.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                      {pr.changedFiles > 0 ? ` · ${pr.changedFiles} files` : ''}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedPr(pr)}
                        className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-[#FFF4E6] transition hover:border-[#50E3D1] hover:text-[#50E3D1]"
                      >
                        Inspect PR
                      </button>
                      <a
                        href={pr.htmlUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#50E3D1]/15 px-2.5 py-1 text-[11px] font-bold text-[#50E3D1] transition hover:bg-[#50E3D1] hover:text-[#151020]"
                      >
                        View on GitHub
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>

      <PullRequestDetails pr={selectedPr} onClose={() => setSelectedPr(null)} />
    </section>
  )
}
