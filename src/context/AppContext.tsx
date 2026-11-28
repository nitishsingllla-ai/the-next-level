import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import {
  type AppViewMode,
  CITY_LOCATIONS,
  type CityLocation,
  type GraphicsQuality,
  type PersonalProject,
  type ThemeMode,
} from '../data/portfolioData'

export interface PrivacySettings {
  hideEmail: boolean
  hideHometown: boolean
}

export interface CameraCue {
  label: string
  accent: string
  timestamp: number
}

interface AppContextValue {
  mode: AppViewMode
  setMode: (mode: AppViewMode) => void
  theme: ThemeMode
  setTheme: (theme: ThemeMode) => void
  graphicsQuality: GraphicsQuality
  setGraphicsQuality: (q: GraphicsQuality) => void
  resolvedQuality: 'ultra' | 'balanced' | 'lite'
  reduceMotion: boolean
  setReduceMotion: (val: boolean) => void
  privacy: PrivacySettings
  setPrivacy: React.Dispatch<React.SetStateAction<PrivacySettings>>
  visitedLocations: CityLocation['id'][]
  journeyToastVisible: boolean
  dismissJourneyToast: () => void
  markLocationVisited: (id: CityLocation['id']) => void
  resetExploration: () => void
  activeLocation: CityLocation['id'] | 'home'
  setActiveLocation: (id: CityLocation['id'] | 'home') => void
  activeProjectId: PersonalProject['id']
  setActiveProjectId: (id: PersonalProject['id']) => void
  cameraCue: CameraCue | null
  clearCameraCue: () => void
  navigateToSection: (
    id: CityLocation['id'] | 'home' | 'city-map',
    options?: { projectId?: PersonalProject['id']; withCameraCue?: boolean },
  ) => void
  introActive: boolean
  skipIntro: () => void
  replayIntro: () => void
  directorOpen: boolean
  setDirectorOpen: (val: boolean) => void
  phoneOpen: boolean
  setPhoneOpen: (val: boolean) => void
  explorerOpen: boolean
  setExplorerOpen: (val: boolean) => void
  assistantOpen: boolean
  setAssistantOpen: (val: boolean) => void
  settingsOpen: boolean
  setSettingsOpen: (val: boolean) => void
}

const AppContext = createContext<AppContextValue | null>(null)

function readInitialMode(): AppViewMode {
  if (typeof window === 'undefined') return 'story'
  const path = window.location.pathname.toLowerCase()
  const hash = window.location.hash.toLowerCase()
  if (path.endsWith('/faculty') || path === '/faculty' || hash.includes('faculty')) {
    return 'faculty'
  }
  return 'story'
}

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setModeState] = useState<AppViewMode>(() => readInitialMode())
  const [theme, setThemeState] = useState<ThemeMode>(() =>
    readStored<ThemeMode>('tnl_theme', 'sunset'),
  )
  const [graphicsQuality, setGraphicsQualityState] = useState<GraphicsQuality>(() =>
    readStored<GraphicsQuality>('tnl_graphics', 'auto'),
  )

  const [autoTier, setAutoTier] = useState<'ultra' | 'balanced' | 'lite'>(() => {
    if (typeof window === 'undefined') return 'balanced'
    const cores = navigator.hardwareConcurrency || 4
    const isSmall = window.innerWidth < 768
    if (isSmall) return 'balanced'
    return cores >= 6 ? 'ultra' : 'balanced'
  })

  const [reduceMotion, setReduceMotionState] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    const stored = readStored<boolean | null>('tnl_reduce_motion', null)
    if (stored !== null) return stored
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  })

  const [privacy, setPrivacy] = useState<PrivacySettings>(() =>
    readStored<PrivacySettings>('tnl_privacy', { hideEmail: false, hideHometown: false }),
  )

  const [visitedLocations, setVisitedLocations] = useState<CityLocation['id'][]>(() =>
    readStored<CityLocation['id'][]>('tnl_visited', []),
  )
  const [journeyCelebrated, setJourneyCelebrated] = useState<boolean>(() =>
    readStored<boolean>('tnl_journey_celebrated', false),
  )
  const [journeyToastVisible, setJourneyToastVisible] = useState<boolean>(false)
  const journeyTimerRef = useRef<number | null>(null)

  const [activeLocation, setActiveLocation] = useState<CityLocation['id'] | 'home'>('home')
  const [activeProjectId, setActiveProjectId] = useState<PersonalProject['id']>('urbanpulse')
  const [cameraCue, setCameraCue] = useState<CameraCue | null>(null)

  const [introActive, setIntroActive] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    if (readInitialMode() === 'faculty') return false
    const seen = window.sessionStorage.getItem('tnl_intro_seen') === 'true'
    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    return !seen && !prefersReduced
  })

  const [directorOpen, setDirectorOpen] = useState(false)
  const [phoneOpen, setPhoneOpen] = useState(false)
  const [explorerOpen, setExplorerOpen] = useState(false)
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      window.localStorage.setItem('tnl_theme', JSON.stringify(theme))
    } catch {
      // ignore
    }
  }, [theme])

  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', reduceMotion)
    try {
      window.localStorage.setItem('tnl_reduce_motion', JSON.stringify(reduceMotion))
    } catch {
      // ignore
    }
  }, [reduceMotion])

  useEffect(() => {
    try {
      window.localStorage.setItem('tnl_graphics', JSON.stringify(graphicsQuality))
    } catch {
      // ignore
    }
  }, [graphicsQuality])

  useEffect(() => {
    try {
      window.localStorage.setItem('tnl_privacy', JSON.stringify(privacy))
    } catch {
      // ignore
    }
  }, [privacy])

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        window.localStorage.setItem('tnl_visited', JSON.stringify(visitedLocations))
      } catch {
        // ignore
      }
    }, 350)
    return () => window.clearTimeout(id)
  }, [visitedLocations])

  useEffect(() => {
    try {
      window.localStorage.setItem('tnl_journey_celebrated', JSON.stringify(journeyCelebrated))
    } catch {
      // ignore
    }
  }, [journeyCelebrated])

  // Deferred single-pass idle FPS check for 'auto' quality (never blocks initial load)
  useEffect(() => {
    if (graphicsQuality !== 'auto' || mode === 'faculty' || reduceMotion) return
    let rafId = 0
    const timeoutId = window.setTimeout(() => {
      let frames = 0
      const start = performance.now()
      const step = (now: number) => {
        frames += 1
        const elapsed = now - start
        if (elapsed >= 1200) {
          const fps = (frames * 1000) / elapsed
          if (fps < 34) setAutoTier('lite')
          else if (fps < 48) setAutoTier('balanced')
          return
        }
        rafId = window.requestAnimationFrame(step)
      }
      rafId = window.requestAnimationFrame(step)
    }, 3500)

    return () => {
      window.clearTimeout(timeoutId)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [graphicsQuality, mode, reduceMotion])

  // Sync browser popstate / hashchange for /faculty
  useEffect(() => {
    const onPop = () => setModeState(readInitialMode())
    window.addEventListener('popstate', onPop)
    window.addEventListener('hashchange', onPop)
    return () => {
      window.removeEventListener('popstate', onPop)
      window.removeEventListener('hashchange', onPop)
    }
  }, [])

  const setMode = useCallback((nextMode: AppViewMode) => {
    setModeState(nextMode)
    if (nextMode === 'faculty') {
      setIntroActive(false)
      setDirectorOpen(false)
      setExplorerOpen(false)
      setCameraCue(null)
      try {
        window.history.pushState({}, '', '/faculty')
      } catch {
        window.location.hash = '#/faculty'
      }
    } else {
      try {
        window.history.pushState({}, '', '/')
      } catch {
        window.location.hash = '#/'
      }
    }
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
    })
  }, [])

  const setTheme = useCallback((t: ThemeMode) => setThemeState(t), [])
  const setGraphicsQuality = useCallback((q: GraphicsQuality) => setGraphicsQualityState(q), [])
  const setReduceMotion = useCallback((v: boolean) => setReduceMotionState(v), [])

  const resolvedQuality: 'ultra' | 'balanced' | 'lite' = useMemo(() => {
    if (mode === 'faculty' || reduceMotion) return 'lite'
    if (graphicsQuality === 'auto') return autoTier
    return graphicsQuality
  }, [graphicsQuality, autoTier, mode, reduceMotion])

  const dismissJourneyToast = useCallback(() => {
    setJourneyToastVisible(false)
    if (journeyTimerRef.current) {
      window.clearTimeout(journeyTimerRef.current)
      journeyTimerRef.current = null
    }
  }, [])

  const markLocationVisited = useCallback(
    (id: CityLocation['id']) => {
      setVisitedLocations((prev) => {
        if (prev.includes(id)) return prev
        const next = [...prev, id]
        if (next.length === CITY_LOCATIONS.length && !journeyCelebrated) {
          setJourneyCelebrated(true)
          setJourneyToastVisible(true)
          if (journeyTimerRef.current) window.clearTimeout(journeyTimerRef.current)
          journeyTimerRef.current = window.setTimeout(() => {
            setJourneyToastVisible(false)
            journeyTimerRef.current = null
          }, 4200)
        }
        return next
      })
    },
    [journeyCelebrated],
  )

  const resetExploration = useCallback(() => {
    setVisitedLocations([])
    setJourneyCelebrated(false)
    dismissJourneyToast()
  }, [dismissJourneyToast])

  const clearCameraCue = useCallback(() => setCameraCue(null), [])

  const skipIntro = useCallback(() => {
    setIntroActive(false)
    try {
      window.sessionStorage.setItem('tnl_intro_seen', 'true')
    } catch {
      // ignore
    }
  }, [])

  const replayIntro = useCallback(() => {
    if (mode === 'faculty') setMode('story')
    setDirectorOpen(false)
    setExplorerOpen(false)
    setIntroActive(true)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [mode, setMode])

  const navigateToSection = useCallback(
    (
      id: CityLocation['id'] | 'home' | 'city-map',
      options?: { projectId?: PersonalProject['id']; withCameraCue?: boolean },
    ) => {
      if (options?.projectId) {
        setActiveProjectId(options.projectId)
      }
      if (id !== 'home' && id !== 'city-map') {
        setActiveLocation(id)
        markLocationVisited(id)
        if (options?.withCameraCue && !reduceMotion) {
          const loc = CITY_LOCATIONS.find((l) => l.id === id)
          if (loc) {
            setCameraCue({
              label: loc.districtName,
              accent: loc.accent,
              timestamp: Date.now(),
            })
          }
        }
      } else if (id === 'home') {
        setActiveLocation('home')
      }

      const targetId =
        id === 'home' ? 'hero-section' : id === 'city-map' ? 'city-map-section' : `section-${id}`
      const el = document.getElementById(targetId)
      if (el) {
        el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
      }
    },
    [markLocationVisited, reduceMotion],
  )

  // Accurate Scroll-Spy across Home + 6 Sections
  useEffect(() => {
    if (mode !== 'story' || introActive) return

    const observedIds: Array<{ domId: string; locId: CityLocation['id'] | 'home' }> = [
      { domId: 'hero-section', locId: 'home' },
      ...CITY_LOCATIONS.map((l) => ({ domId: `section-${l.id}`, locId: l.id })),
    ]

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const match = observedIds.find((o) => o.domId === entry.target.id)
            if (match) {
              setActiveLocation(match.locId)
              if (match.locId !== 'home') {
                markLocationVisited(match.locId)
              }
            }
          }
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 },
    )

    observedIds.forEach(({ domId }) => {
      const el = document.getElementById(domId)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [mode, introActive, markLocationVisited])

  const value: AppContextValue = {
    mode,
    setMode,
    theme,
    setTheme,
    graphicsQuality,
    setGraphicsQuality,
    resolvedQuality,
    reduceMotion,
    setReduceMotion,
    privacy,
    setPrivacy,
    visitedLocations,
    journeyToastVisible,
    dismissJourneyToast,
    markLocationVisited,
    resetExploration,
    activeLocation,
    setActiveLocation,
    activeProjectId,
    setActiveProjectId,
    cameraCue,
    clearCameraCue,
    navigateToSection,
    introActive,
    skipIntro,
    replayIntro,
    directorOpen,
    setDirectorOpen,
    phoneOpen,
    setPhoneOpen,
    explorerOpen,
    setExplorerOpen,
    assistantOpen,
    setAssistantOpen,
    settingsOpen,
    setSettingsOpen,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
