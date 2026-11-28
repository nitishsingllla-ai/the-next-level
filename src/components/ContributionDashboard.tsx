import React, { memo, useEffect, useMemo, useState } from 'react'
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  ExternalLink,
  GitPullRequest,
  RefreshCw,
  Search,
  ShieldCheck,
  XCircle,
} from 'lucide-react'
import {
  type PullRequestRecord,
  SAI_REPO,
  VERIFIED_SAI_PRS_SNAPSHOT,
} from '../data/portfolioData'
import { fetchSaiPullRequests } from '../utils/githubService'
import { useAppActions } from '../context/AppContext'
import { viceFmEngine } from '../audio/viceFmEngine'
import { PullRequestDetails } from './PullRequestDetails'

type StatusFilter = 'all' | 'merged' | 'open' | 'closed'

const SESSION_CACHE_KEY = 'tnl_sai_prs_cache_v1'

interface CachedSaiData {
  prs: PullRequestRecord[]
  source: 'live' | 'snapshot'
  lastFetched: string
  statusMessage: string
}

function readCachedSaiData(): CachedSaiData | null {
  try {
    const raw = window.sessionStorage.getItem(SESSION_CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as CachedSaiData
    return parsed?.prs?.length ? parsed : null
  } catch {
    return null
  }
}

export const ContributionDashboard: React.FC = memo(() => {
  const { navigateToSection } = useAppActions()

  const initialCache = useMemo(() => readCachedSaiData(), [])
  const [prs, setPrs] = useState<PullRequestRecord[]>(
    () => initialCache?.prs ?? VERIFIED_SAI_PRS_SNAPSHOT,
  )
  const [source, setSource] = useState<'live' | 'snapshot'>(
    () => initialCache?.source ?? 'snapshot',
  )
  const [lastUpdated, setLastUpdated] = useState<string>(
    () => initialCache?.lastFetched ?? SAI_REPO.snapshotLastVerified,
  )
  const [statusMessage, setStatusMessage] = useState<string>(
    () =>
      initialCache?.statusMessage ??
      'Verified local snapshot ready; revalidating against GitHub API.',
  )
  const [loading, setLoading] = useState<boolean>(false)
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [showAll, setShowAll] = useState<boolean>(false)
  const [selectedPr, setSelectedPr] = useState<PullRequestRecord | null>(null)

  const refreshFromGitHub = async () => {
    setLoading(true)
    const result = await fetchSaiPullRequests()
    setPrs(result.prs)
    setSource(result.source)
    setLastUpdated(result.lastFetched)
    setStatusMessage(result.statusMessage)
    try {
      window.sessionStorage.setItem(SESSION_CACHE_KEY, JSON.stringify(result))
    } catch {
      // ignore
    }
    setLoading(false)
  }

  // Defer live GitHub check until browser is idle & cache per session so we never spam or block initial paint
  useEffect(() => {
    if (initialCache) return

    let active = true
    const timer = window.setTimeout(() => {
      fetchSaiPullRequests().then((result) => {
        if (!active) return
        setPrs(result.prs)
        setSource(result.source)
        setLastUpdated(result.lastFetched)
        setStatusMessage(result.statusMessage)
        try {
          window.sessionStorage.setItem(SESSION_CACHE_KEY, JSON.stringify(result))
        } catch {
          // ignore
        }
      })
    }, 900)

    return () => {
      active = false
      window.clearTimeout(timer)
    }
  }, [initialCache])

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
        pr.summary.toLowerCase().includes(q) ||
        pr.dayLabel.toLowerCase().includes(q) ||
        pr.labId.toLowerCase().includes(q) ||
        pr.reactConcepts.some((c) => c.toLowerCase().includes(q))
      )
    })
  }, [prs, statusFilter, searchQuery])

  // Show compact initial slice (6 PRs) unless expanded or searching/filtering
  const isFiltering = Boolean(searchQuery.trim()) || statusFilter !== 'all'
  const visiblePrs = showAll || isFiltering ? filteredPrs : filteredPrs.slice(0, 6)

  const getMissionBadge = (pr: PullRequestRecord) => {
    if (pr.merged) {
      return { text: 'MISSION COMPLETE', color: '#50E3D1', Icon: CheckCircle2 }
    }
    if (pr.state === 'open') {
      return { text: 'ACTIVE MISSION', color: '#FFAC60', Icon: Clock }
    }
    return { text: 'CLOSED — NOT MERGED', color: '#FF72B6', Icon: XCircle }
  }

  return (
    <section
      id="section-contributions"
      aria-labelledby="heading-contributions"
      className="perf-section scroll-mt-20 border-b border-white/10 bg-[#151020]/30 py-20 lg:py-28"
    >
      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.26em] text-[#50E3D1] uppercase">
              MISSION HEADQUARTERS · DEDICATED OPEN-SOURCE ARCHIVE
            </p>
            <h2
              id="heading-contributions"
              className="mt-1 font-display text-4xl tracking-wide text-[#FFF4E6] sm:text-6xl"
            >
              S&amp;AI OPEN-SOURCE CONTRIBUTIONS
            </h2>
            <p className="mt-1 font-condensed text-xl tracking-[0.16em] text-[#FFAC60] sm:text-2xl">
              {SAI_REPO.fullName} · AUTHOR @{SAI_REPO.author}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={refreshFromGitHub}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-[#50E3D1]/45 bg-[#50E3D1]/12 px-4 py-2 text-xs font-bold text-[#50E3D1] transition hover:bg-[#50E3D1]/20 disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Revalidating...' : 'Revalidate GitHub'}
            </button>
            <a
              href={SAI_REPO.authorFilteredUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#FFF4E6] px-4 py-2 text-xs font-extrabold text-[#151020] transition hover:bg-[#50E3D1]"
            >
              Verify on GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => navigateToSection('city-map')}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#d5c7df] hover:text-[#FFF4E6]"
            >
              <Compass className="h-3.5 w-3.5 text-[#50E3D1]" />
              Map
            </button>
          </div>
        </div>

        {/* Clean Top-Level Summary Strip */}
        <div className="grid gap-4 rounded-3xl bg-[#1b142d] p-6 ring-1 ring-white/10 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <div className="text-[11px] font-bold tracking-widest text-[#d5c7df] uppercase">
              Total PRs
            </div>
            <div className="mt-1 font-display text-4xl text-[#FFF4E6]">{stats.total}</div>
          </div>
          <div>
            <div className="text-[11px] font-bold tracking-widest text-[#FFAC60] uppercase">
              Open (Active)
            </div>
            <div className="mt-1 font-display text-4xl text-[#FFAC60]">{stats.open}</div>
          </div>
          <div>
            <div className="text-[11px] font-bold tracking-widest text-[#50E3D1] uppercase">
              Merged
            </div>
            <div className="mt-1 font-display text-4xl text-[#50E3D1]">{stats.merged}</div>
          </div>
          <div>
            <div className="text-[11px] font-bold tracking-widest text-[#FF72B6] uppercase">
              Closed-Unmerged
            </div>
            <div className="mt-1 font-display text-4xl text-[#FF72B6]">{stats.closedUnmerged}</div>
          </div>
          <div className="flex flex-col justify-center border-t border-white/10 pt-3 text-xs lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5">
            <div className="flex items-center gap-1.5 font-bold text-[#50E3D1]">
              <ShieldCheck className="h-4 w-4" />
              {source === 'live' ? 'Live GitHub Verified' : 'Snapshot Fallback'}
            </div>
            <div className="mt-1 text-[#d5c7df]">
              Verified:{' '}
              {new Date(lastUpdated).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </div>
            <div className="mt-0.5 line-clamp-2 text-[11px] text-[#d5c7df]/80">{statusMessage}</div>
          </div>
        </div>

        {/* Chronological Timeline Strip */}
        <div className="mt-6 grid gap-4 rounded-2xl bg-[#181228] p-5 text-xs md:grid-cols-3">
          <div className="border-l-2 border-[#50E3D1] pl-3">
            <strong className="text-[#50E3D1]">Nov 17, 2026</strong> — Kickoff PR #86 (Day 19 Cat-Gallery reference comparison lab).
          </div>
          <div className="border-l-2 border-[#FFAC60] pl-3">
            <strong className="text-[#FFAC60]">Nov 18, 2026</strong> — Core sprint PRs #87–#101 across Days 2, 3, 10, 14, 21 &amp; 30 with Playwright checks.
          </div>
          <div className="border-l-2 border-[#FF72B6] pl-3">
            <strong className="text-[#FF72B6]">Nov 21, 2026</strong> — PR #105 (Day 26 ThemeContext nested consumers &amp; subtree isolation).
          </div>
        </div>

        {/* Immediate Search & Status Filters */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <div className="relative min-w-[240px] flex-1 sm:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#d5c7df]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search PR #, Day, lab ID, or concept..."
              aria-label="Search S&AI pull requests"
              className="w-full rounded-xl border border-white/15 bg-[#1b142d] py-2.5 pr-4 pl-10 text-xs text-[#FFF4E6] placeholder:text-[#d5c7df]/60 focus:border-[#50E3D1] focus:outline-none"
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
                className={`rounded-xl px-3 py-2 text-xs font-bold transition ${
                  statusFilter === key
                    ? 'bg-[#50E3D1] text-[#151020]'
                    : 'bg-[#1b142d] text-[#d5c7df] ring-1 ring-white/12 hover:ring-white/30'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* PR Archive Grid */}
        {visiblePrs.length === 0 ? (
          <div className="mt-6 rounded-2xl bg-[#1b142d] p-8 text-center">
            <p className="font-heading text-base font-bold text-[#FFF4E6]">
              No pull requests match the selected filter.
            </p>
            <p className="mt-1 text-xs text-[#d5c7df]">
              {statusFilter === 'merged'
                ? 'Currently 0 PRs are merged upstream — active submissions remain open under review.'
                : 'Clear the search query or switch back to All.'}
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {visiblePrs.map((pr) => {
              const badge = getMissionBadge(pr)
              const BadgeIcon = badge.Icon
              return (
                <article
                  key={pr.number}
                  data-vl-pr={`#${pr.number}`}
                  className="group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl bg-[#1b142d]/90 p-5 ring-1 ring-white/10 transition hover:ring-[#50E3D1]/45"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-md bg-[#151020] px-2 py-0.5 font-mono text-xs font-bold text-[#FFF4E6]">
                          <GitPullRequest className="h-3.5 w-3.5 text-[#50E3D1]" />#{pr.number}
                        </span>
                        <span className="text-[11px] font-semibold text-[#50E3D1]">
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
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-[11px] text-[#d5c7df]">
                    <span>
                      {new Date(pr.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          viceFmEngine.playSfx('pr-scan').catch(() => {})
                          if (pr.merged) {
                            viceFmEngine.playSfx('merged-pr').catch(() => {})
                          }
                          setSelectedPr(pr)
                        }}
                        className="rounded-lg bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-[#FFF4E6] hover:text-[#50E3D1]"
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

        {/* View All / Collapse Toggle */}
        {!isFiltering && filteredPrs.length > 6 && (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#50E3D1]/45 bg-[#50E3D1]/12 px-5 py-2.5 text-xs font-extrabold tracking-wider text-[#50E3D1] transition hover:bg-[#50E3D1]/20"
            >
              {showAll ? (
                <>
                  Show Compact Archive (Top 6)
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  View All {filteredPrs.length} Contributions
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      <PullRequestDetails pr={selectedPr} onClose={() => setSelectedPr(null)} />
    </section>
  )
})
