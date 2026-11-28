import {
  type PullRequestRecord,
  SAI_REPO,
  VERIFIED_SAI_PRS_SNAPSHOT,
} from '../data/portfolioData'

export interface GitHubFetchResult {
  prs: PullRequestRecord[]
  source: 'live' | 'snapshot'
  lastFetched: string
  statusMessage: string
  errorDetail?: string
}

interface SearchIssueItem {
  number: number
  title: string
  state: 'open' | 'closed'
  created_at: string
  updated_at: string
  html_url: string
  body?: string | null
  pull_request?: {
    merged_at?: string | null
  }
}

function extractDayAndLab(title: string): { dayLabel: string; labId: string } {
  const dayMatch = title.match(/Day\s+(\d+)/i)
  const labMatch = title.match(/(R\d+-T\d+)/i)
  return {
    dayLabel: dayMatch ? `Day ${dayMatch[1]}` : 'React Lab',
    labId: labMatch ? labMatch[1].toUpperCase() : 'LAB',
  }
}

function deriveSummaryFromSnapshotOrBody(
  num: number,
  body: string | null | undefined,
  snapshotMap: Map<number, PullRequestRecord>,
): Pick<PullRequestRecord, 'reactConcepts' | 'summary' | 'files' | 'changedFiles' | 'additions' | 'deletions'> {
  const snap = snapshotMap.get(num)
  if (snap) {
    return {
      reactConcepts: snap.reactConcepts,
      summary: snap.summary,
      files: snap.files,
      changedFiles: snap.changedFiles,
      additions: snap.additions,
      deletions: snap.deletions,
    }
  }
  const cleanBody = (body || '').replace(/[#*`]/g, '').trim()
  return {
    reactConcepts: ['React', 'Applied Lab'],
    summary: cleanBody.slice(0, 220) || 'Applied React lab contribution in S-AI-Projects/30-Days-Of-React.',
    files: [],
    changedFiles: 0,
    additions: 0,
    deletions: 0,
  }
}

export async function fetchSaiPullRequests(): Promise<GitHubFetchResult> {
  const snapshotMap = new Map(VERIFIED_SAI_PRS_SNAPSHOT.map((p) => [p.number, p]))
  const q = encodeURIComponent(SAI_REPO.searchQuery)

  try {
    const allItems: SearchIssueItem[] = []
    let page = 1
    let keepFetching = true

    while (keepFetching && page <= 5) {
      const response = await fetch(
        `https://api.github.com/search/issues?q=${q}&per_page=100&page=${page}`,
        {
          headers: {
            Accept: 'application/vnd.github+json',
          },
        },
      )

      if (!response.ok) {
        const rateRemaining = response.headers.get('x-ratelimit-remaining')
        const reason =
          response.status === 403 || rateRemaining === '0'
            ? 'GitHub API unauthenticated rate limit reached. Displaying verified local snapshot.'
            : `GitHub API returned HTTP ${response.status}. Displaying verified local snapshot.`

        return {
          prs: VERIFIED_SAI_PRS_SNAPSHOT,
          source: 'snapshot',
          lastFetched: SAI_REPO.snapshotLastVerified,
          statusMessage: reason,
          errorDetail: `HTTP ${response.status}`,
        }
      }

      const json = (await response.json()) as { total_count?: number; items?: SearchIssueItem[] }
      const items = json.items || []
      allItems.push(...items)

      if (items.length < 100 || allItems.length >= (json.total_count || items.length)) {
        keepFetching = false
      } else {
        page += 1
      }
    }

    if (allItems.length === 0) {
      return {
        prs: VERIFIED_SAI_PRS_SNAPSHOT,
        source: 'snapshot',
        lastFetched: SAI_REPO.snapshotLastVerified,
        statusMessage: 'Live query returned 0 items; displaying verified local snapshot.',
      }
    }

    const mapped: PullRequestRecord[] = allItems.map((item) => {
      const mergedAt = item.pull_request?.merged_at ?? null
      const { dayLabel, labId } = extractDayAndLab(item.title)
      const enriched = deriveSummaryFromSnapshotOrBody(item.number, item.body, snapshotMap)
      return {
        number: item.number,
        title: item.title.trim(),
        state: item.state,
        merged: Boolean(mergedAt),
        mergedAt,
        createdAt: item.created_at,
        updatedAt: item.updated_at,
        htmlUrl: item.html_url,
        changedFiles: enriched.changedFiles,
        additions: enriched.additions,
        deletions: enriched.deletions,
        files: enriched.files,
        dayLabel,
        labId,
        reactConcepts: enriched.reactConcepts,
        summary: enriched.summary,
      }
    })

    mapped.sort((a, b) => b.number - a.number)

    return {
      prs: mapped,
      source: 'live',
      lastFetched: new Date().toISOString(),
      statusMessage: `Verified live via GitHub REST Search API (${mapped.length} PRs retrieved).`,
    }
  } catch (err) {
    return {
      prs: VERIFIED_SAI_PRS_SNAPSHOT,
      source: 'snapshot',
      lastFetched: SAI_REPO.snapshotLastVerified,
      statusMessage: 'Offline or network restriction encountered. Displaying verified local snapshot.',
      errorDetail: err instanceof Error ? err.message : 'Network error',
    }
  }
}
