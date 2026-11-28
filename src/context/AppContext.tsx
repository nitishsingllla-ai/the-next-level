import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'
import {
  type AppViewMode,
  CITY_LOCATIONS,
  type CityLocation,
  type GraphicsQuality,
  type PersonalProject,
  type ResolvedTheme,
  type ThemeMode,
  type ThemePreference,
} from '../data/portfolioData'
import { type AmbienceId } from '../audio/viceFmCatalog'
import { viceFmEngine } from '../audio/viceFmEngine'
import { nCityTimeEngine } from '../time/timeEngine'
import { type CursorMode, viceLensStore } from '../motion/viceLensStore'

export interface PrivacySettings {
  hideEmail: boolean
  hideHometown: boolean
}

export interface CameraCue {
  label: string
  accent: string
  timestamp: number
}

// External micro-store for high-frequency scroll-spy & visited location state
// so scrolling across sections NEVER re-renders unrelated page sections.
type Listener = () => void

const locationStore = {
  activeLocation: 'home' as CityLocation['id'] | 'home',
  visitedLocations: [] as CityLocation['id'][],
  listeners: new Set<Listener>(),
  emit() {
    this.listeners.forEach((l) => l())
  },
  subscribe(listener: Listener) {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  },
}

interface AppActionsValue {
  setMode: (mode: AppViewMode) => void
  setTheme: (theme: ThemeMode) => void
  setGraphicsQuality: (q: GraphicsQuality) => void
  setReduceMotion: (val: boolean) => void
  setPauseBackground: (val: boolean) => void
  dismissThemeNotification: () => void
  setCursorMode: (mode: CursorMode) => void
  setCursorContextEffects: (val: boolean) => void
  setCursorGpsTrail: (val: boolean) => void
  setCursorClickEffects: (val: boolean) => void
  setSoundEnabled: (val: boolean) => void
  setPrivacy: React.Dispatch<React.SetStateAction<PrivacySettings>>
  markLocationVisited: (id: CityLocation['id']) => void
  resetExploration: () => void
  setActiveProjectId: (id: PersonalProject['id']) => void
  clearCameraCue: () => void
  dismissJourneyToast: () => void
  navigateToSection: (
    id: CityLocation['id'] | 'home' | 'city-map',
    options?: { projectId?: PersonalProject['id']; withCameraCue?: boolean },
  ) => void
  skipIntro: () => void
  replayIntro: () => void
  setDirectorOpen: (val: boolean) => void
  setPhoneOpen: (val: boolean) => void
  setExplorerOpen: (val: boolean) => void
  setAssistantOpen: (val: boolean) => void
  setSettingsOpen: (val: boolean) => void
}

interface AppStateValue {
  mode: AppViewMode
  theme: ThemePreference
  resolvedTheme: ResolvedTheme
  themeNotification: string | null
  graphicsQuality: GraphicsQuality
  resolvedQuality: 'ultra' | 'balanced' | 'lite'
  reduceMotion: boolean
  pauseBackground: boolean
  cursorMode: CursorMode
  cursorContextEffects: boolean
  cursorGpsTrail: boolean
  cursorClickEffects: boolean
  soundEnabled: boolean
  privacy: PrivacySettings
  journeyToastVisible: boolean
  activeProjectId: PersonalProject['id']
  cameraCue: CameraCue | null
  introActive: boolean
  directorOpen: boolean
  phoneOpen: boolean
  explorerOpen: boolean
  assistantOpen: boolean
  settingsOpen: boolean
}

const AppActionsContext = createContext<AppActionsValue | null>(null)
const AppStateContext = createContext<AppStateValue | null>(null)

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

// Initialize external visited store once
if (typeof window !== 'undefined') {
  locationStore.visitedLocations = readStored<CityLocation['id'][]>('tnl_visited', [])
}

function readInitialThemePref(): ThemePreference {
  if (typeof window === 'undefined') return 'auto'
  const pref = readStored<string | null>('tnl_theme_pref', null)
  if (pref === 'auto' || pref === 'day' || pref === 'sunset' || pref === 'night') return pref
  const legacy = readStored<string | null>('tnl_theme', null)
  if (legacy === 'sunrise' || legacy === 'day') return 'day'
  if (legacy === 'midnight' || legacy === 'night') return 'night'
  if (legacy === 'sunset') return 'sunset'
  return 'auto'
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setModeState] = useState<AppViewMode>(() => readInitialMode())
  const [theme, setThemeState] = useState<ThemePreference>(() => readInitialThemePref())
  const [autoClockTheme, setAutoClockTheme] = useState<ResolvedTheme>(
    () => nCityTimeEngine.getSnapshot().resolvedTheme,
  )
  const [themeNotification, setThemeNotification] = useState<string | null>(null)
  const themeToastTimerRef = useRef<number | null>(null)
  const lastAutoNotifiedRef = useRef<ResolvedTheme | null>(null)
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

  const [pauseBackground, setPauseBackgroundState] = useState<boolean>(() =>
    readStored<boolean>('tnl_pause_bg', false),
  )

  const [cursorMode, setCursorModeState] = useState<CursorMode>(() =>
    readStored<CursorMode>('tnl_cursor_mode', 'vice-lens'),
  )
  const [cursorContextEffects, setCursorContextEffectsState] = useState<boolean>(() =>
    readStored<boolean>('tnl_cursor_context', true),
  )
  const [cursorGpsTrail, setCursorGpsTrailState] = useState<boolean>(() =>
    readStored<boolean>('tnl_cursor_gps', true),
  )
  const [cursorClickEffects, setCursorClickEffectsState] = useState<boolean>(() =>
    readStored<boolean>('tnl_cursor_clicks', true),
  )
  const [soundEnabled, setSoundEnabledState] = useState<boolean>(() =>
    readStored<boolean>('tnl_ui_sound', false),
  )

  const [privacy, setPrivacy] = useState<PrivacySettings>(() =>
    readStored<PrivacySettings>('tnl_privacy', { hideEmail: false, hideHometown: false }),
  )

  const journeyCelebratedRef = useRef<boolean>(readStored<boolean>('tnl_journey_celebrated', false))
  const [journeyToastVisible, setJourneyToastVisible] = useState<boolean>(false)
  const journeyTimerRef = useRef<number | null>(null)
  const visitedSaveTimerRef = useRef<number | null>(null)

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

  const resolvedTheme: ResolvedTheme = theme === 'auto' ? autoClockTheme : theme

  // Subscribe to Dynamic Time Engine ONLY for theme-period changes (zero per-minute App re-renders)
  useEffect(() => {
    nCityTimeEngine.ensureRunning()
    const onTimeUpdate = () => {
      const nextResolved = nCityTimeEngine.getSnapshot().resolvedTheme
      setAutoClockTheme((prev) => (prev === nextResolved ? prev : nextResolved))
    }
    onTimeUpdate()
    return nCityTimeEngine.subscribe(onTimeUpdate)
  }, [])

  // Apply active theme attribute cleanly & run smooth automatic transition notification + Vice FM time sync
  const mountedThemeRef = useRef(false)
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', resolvedTheme)
    try {
      window.localStorage.setItem('tnl_theme_pref', JSON.stringify(theme))
    } catch {
      // ignore
    }

    const isAutoTransition = mountedThemeRef.current && theme === 'auto'
    mountedThemeRef.current = true

    if (isAutoTransition && lastAutoNotifiedRef.current !== resolvedTheme) {
      lastAutoNotifiedRef.current = resolvedTheme
      const label =
        resolvedTheme === 'day' ? 'DAY MODE' : resolvedTheme === 'sunset' ? 'SUNSET MODE' : 'NIGHT MODE'
      setThemeNotification(`N-CITY HAS ENTERED ${label}.`)
      if (themeToastTimerRef.current) window.clearTimeout(themeToastTimerRef.current)
      themeToastTimerRef.current = window.setTimeout(() => {
        setThemeNotification(null)
        themeToastTimerRef.current = null
      }, 3300)
      viceFmEngine.playSfx('theme-shift').catch(() => {})
    } else if (!isAutoTransition) {
      lastAutoNotifiedRef.current = resolvedTheme
    }

    viceFmEngine.syncTimeThemeTrack(resolvedTheme, isAutoTransition).catch(() => {})
  }, [theme, resolvedTheme])

  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', reduceMotion)
    try {
      window.localStorage.setItem('tnl_reduce_motion', JSON.stringify(reduceMotion))
    } catch {
      // ignore
    }
  }, [reduceMotion])

  useEffect(() => {
    document.documentElement.classList.toggle('pause-background', pauseBackground)
    try {
      window.localStorage.setItem('tnl_pause_bg', JSON.stringify(pauseBackground))
    } catch {
      // ignore
    }
  }, [pauseBackground])

  useEffect(() => {
    viceFmEngine.setFacultyMode(mode === 'faculty')
  }, [mode])

  // Map active scroll section + active project world -> smooth 2.4s environmental ambience crossfade
  useEffect(() => {
    if (mode !== 'story') return
    const syncAmbience = () => {
      const loc = locationStore.activeLocation
      let amb: AmbienceId = resolvedTheme === 'night' ? 'contact-night' : 'hero-coastline'
      if (loc === 'about') amb = 'about-boulevard'
      else if (loc === 'skills') amb = 'skills-workshop'
      else if (loc === 'contributions') amb = 'sai-mission'
      else if (loc === 'education') amb = 'education-campus'
      else if (loc === 'contact') amb = 'contact-night'
      else if (loc === 'projects') {
        if (activeProjectId === 'springsage') amb = 'springsage-valley'
        else if (activeProjectId === 'nebula') amb = 'nebula-lab'
        else if (activeProjectId === 'neuralverse') amb = 'neuralverse-cosmos'
        else amb = 'urbanpulse-city'
      }
      viceFmEngine.setSectionAmbience(amb)
    }
    syncAmbience()
    return locationStore.subscribe(syncAmbience)
  }, [mode, activeProjectId, resolvedTheme])

  // Delegated tactile hover-tick & button click SFX (single listener, zero React re-renders)
  useEffect(() => {
    if (mode === 'faculty' || typeof document === 'undefined') return
    let lastHoverTarget: Element | null = null
    const onPointerOver = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const target = e.target instanceof Element ? e.target.closest('button, a, [role="tab"]') : null
      if (!target || target === lastHoverTarget) return
      lastHoverTarget = target
      viceFmEngine.playSfx('hover-tick', 0.75).catch(() => {})
    }
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const target = e.target instanceof Element ? e.target.closest('button, a, [role="tab"]') : null
      if (target && !target.hasAttribute('data-vl-pr') && !target.hasAttribute('data-vl-project')) {
        viceFmEngine.playSfx('click-confirm', 0.85).catch(() => {})
      }
    }
    document.addEventListener('pointerover', onPointerOver, { passive: true })
    document.addEventListener('pointerdown', onPointerDown, { passive: true })
    return () => {
      document.removeEventListener('pointerover', onPointerOver)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [mode])

  useEffect(() => {
    try {
      window.localStorage.setItem('tnl_cursor_mode', JSON.stringify(cursorMode))
      window.localStorage.setItem('tnl_cursor_context', JSON.stringify(cursorContextEffects))
      window.localStorage.setItem('tnl_cursor_gps', JSON.stringify(cursorGpsTrail))
      window.localStorage.setItem('tnl_cursor_clicks', JSON.stringify(cursorClickEffects))
      window.localStorage.setItem('tnl_ui_sound', JSON.stringify(soundEnabled))
    } catch {
      // ignore
    }
    viceLensStore.setConfig({
      enabled: mode === 'story' && !introActive,
      mode: cursorMode,
      resolvedTheme,
      contextEffects: cursorContextEffects,
      gpsTrail: cursorGpsTrail,
      clickEffects: cursorClickEffects,
      soundEnabled,
      reduceMotion,
    })
  }, [
    mode,
    introActive,
    cursorMode,
    resolvedTheme,
    cursorContextEffects,
    cursorGpsTrail,
    cursorClickEffects,
    soundEnabled,
    reduceMotion,
  ])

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

  // Deferred single-pass idle FPS check for 'auto' quality
  useEffect(() => {
    if (graphicsQuality !== 'auto' || mode === 'faculty' || reduceMotion) return
    let rafId = 0
    const timeoutId = window.setTimeout(() => {
      let frames = 0
      const start = performance.now()
      const step = (now: number) => {
        frames += 1
        const elapsed = now - start
        if (elapsed >= 1000) {
          const fps = (frames * 1000) / elapsed
          if (fps < 28) setAutoTier('lite')
          else if (fps < 48) setAutoTier('balanced')
          return
        }
        rafId = window.requestAnimationFrame(step)
      }
      rafId = window.requestAnimationFrame(step)
    }, 6500)

    return () => {
      window.clearTimeout(timeoutId)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [graphicsQuality, mode, reduceMotion])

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

  const setTheme = useCallback((t: ThemeMode) => {
    setThemeState(t)
    if (t === 'auto') {
      viceFmEngine.clearManualTrackOverride()
    }
    viceFmEngine.playSfx('theme-shift').catch(() => {})
  }, [])
  const dismissThemeNotification = useCallback(() => {
    setThemeNotification(null)
    if (themeToastTimerRef.current) {
      window.clearTimeout(themeToastTimerRef.current)
      themeToastTimerRef.current = null
    }
  }, [])
  const setGraphicsQuality = useCallback((q: GraphicsQuality) => setGraphicsQualityState(q), [])
  const setReduceMotion = useCallback((v: boolean) => setReduceMotionState(v), [])
  const setPauseBackground = useCallback((v: boolean) => setPauseBackgroundState(v), [])
  const setCursorMode = useCallback((m: CursorMode) => setCursorModeState(m), [])
  const setCursorContextEffects = useCallback((v: boolean) => setCursorContextEffectsState(v), [])
  const setCursorGpsTrail = useCallback((v: boolean) => setCursorGpsTrailState(v), [])
  const setCursorClickEffects = useCallback((v: boolean) => setCursorClickEffectsState(v), [])
  const setSoundEnabled = useCallback((v: boolean) => {
    setSoundEnabledState(v)
    viceFmEngine.updatePrefs({ sfxEnabled: v })
  }, [])
  const setActiveProject = useCallback((id: PersonalProject['id']) => {
    setActiveProjectId((prev) => {
      if (prev !== id) {
        viceFmEngine.playSfx('project-select', 0.9).catch(() => {})
        viceFmEngine.playSfx('world-transform', 0.85).catch(() => {})
      }
      return id
    })
  }, [])
  const handleSetPhoneOpen = useCallback((val: boolean) => {
    if (val) viceFmEngine.playSfx('phone-open').catch(() => {})
    setPhoneOpen(val)
  }, [])
  const handleSetExplorerOpen = useCallback((val: boolean) => {
    if (val) viceFmEngine.playSfx('map-nav').catch(() => {})
    setExplorerOpen(val)
  }, [])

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

  const markLocationVisited = useCallback((id: CityLocation['id']) => {
    if (locationStore.visitedLocations.includes(id)) return
    const next = [...locationStore.visitedLocations, id]
    locationStore.visitedLocations = next
    locationStore.emit()

    if (visitedSaveTimerRef.current) window.clearTimeout(visitedSaveTimerRef.current)
    visitedSaveTimerRef.current = window.setTimeout(() => {
      try {
        window.localStorage.setItem('tnl_visited', JSON.stringify(next))
      } catch {
        // ignore
      }
    }, 450)

    if (next.length === CITY_LOCATIONS.length && !journeyCelebratedRef.current) {
      journeyCelebratedRef.current = true
      viceFmEngine.playSfx('achievement').catch(() => {})
      try {
        window.localStorage.setItem('tnl_journey_celebrated', 'true')
      } catch {
        // ignore
      }
      setJourneyToastVisible(true)
      if (journeyTimerRef.current) window.clearTimeout(journeyTimerRef.current)
      journeyTimerRef.current = window.setTimeout(() => {
        setJourneyToastVisible(false)
        journeyTimerRef.current = null
      }, 4200)
    }
  }, [])

  const resetExploration = useCallback(() => {
    locationStore.visitedLocations = []
    locationStore.emit()
    journeyCelebratedRef.current = false
    try {
      window.localStorage.setItem('tnl_visited', '[]')
      window.localStorage.setItem('tnl_journey_celebrated', 'false')
    } catch {
      // ignore
    }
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
    setModeState('story')
    setDirectorOpen(false)
    setExplorerOpen(false)
    setIntroActive(true)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const reduceMotionRef = useRef(reduceMotion)
  useEffect(() => {
    reduceMotionRef.current = reduceMotion
  }, [reduceMotion])

  const navigateToSection = useCallback(
    (
      id: CityLocation['id'] | 'home' | 'city-map',
      options?: { projectId?: PersonalProject['id']; withCameraCue?: boolean },
    ) => {
      if (options?.projectId) {
        setActiveProject(options.projectId)
      }
      viceFmEngine.playSfx('nav-whoosh', 0.85).catch(() => {})
      if (id !== 'home' && id !== 'city-map') {
        if (locationStore.activeLocation !== id) {
          locationStore.activeLocation = id
          locationStore.emit()
        }
        markLocationVisited(id)
        if (options?.withCameraCue && !reduceMotionRef.current) {
          const loc = CITY_LOCATIONS.find((l) => l.id === id)
          if (loc) {
            setCameraCue({
              label: loc.districtName,
              accent: loc.accent,
              timestamp: Date.now(),
            })
          }
        }
      } else if (id === 'home' && locationStore.activeLocation !== 'home') {
        locationStore.activeLocation = 'home'
        locationStore.emit()
      }

      const targetId =
        id === 'home' ? 'hero-section' : id === 'city-map' ? 'city-map-section' : `section-${id}`
      const el = document.getElementById(targetId)
      if (el) {
        el.scrollIntoView({ behavior: reduceMotionRef.current ? 'auto' : 'smooth', block: 'start' })
      }
    },
    [markLocationVisited, setActiveProject],
  )

  // Scroll-Spy updates ONLY external locationStore -> ZERO re-renders across page sections!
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
              if (locationStore.activeLocation !== match.locId) {
                locationStore.activeLocation = match.locId
                locationStore.emit()
              }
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

  const actions: AppActionsValue = useMemo(
    () => ({
      setMode,
      setTheme,
      setGraphicsQuality,
      setReduceMotion,
      setPauseBackground,
      dismissThemeNotification,
      setCursorMode,
      setCursorContextEffects,
      setCursorGpsTrail,
      setCursorClickEffects,
      setSoundEnabled,
      setPrivacy,
      markLocationVisited,
      resetExploration,
      setActiveProjectId: setActiveProject,
      clearCameraCue,
      dismissJourneyToast,
      navigateToSection,
      skipIntro,
      replayIntro,
      setDirectorOpen,
      setPhoneOpen: handleSetPhoneOpen,
      setExplorerOpen: handleSetExplorerOpen,
      setAssistantOpen,
      setSettingsOpen,
    }),
    [
      setMode,
      setTheme,
      setGraphicsQuality,
      setReduceMotion,
      setPauseBackground,
      dismissThemeNotification,
      setCursorMode,
      setCursorContextEffects,
      setCursorGpsTrail,
      setCursorClickEffects,
      setSoundEnabled,
      markLocationVisited,
      resetExploration,
      setActiveProject,
      handleSetPhoneOpen,
      handleSetExplorerOpen,
      clearCameraCue,
      dismissJourneyToast,
      navigateToSection,
      skipIntro,
      replayIntro,
    ],
  )

  const state: AppStateValue = useMemo(
    () => ({
      mode,
      theme,
      resolvedTheme,
      themeNotification,
      graphicsQuality,
      resolvedQuality,
      reduceMotion,
      pauseBackground,
      cursorMode,
      cursorContextEffects,
      cursorGpsTrail,
      cursorClickEffects,
      soundEnabled,
      privacy,
      journeyToastVisible,
      activeProjectId,
      cameraCue,
      introActive,
      directorOpen,
      phoneOpen,
      explorerOpen,
      assistantOpen,
      settingsOpen,
    }),
    [
      mode,
      theme,
      resolvedTheme,
      themeNotification,
      graphicsQuality,
      resolvedQuality,
      reduceMotion,
      pauseBackground,
      cursorMode,
      cursorContextEffects,
      cursorGpsTrail,
      cursorClickEffects,
      soundEnabled,
      privacy,
      journeyToastVisible,
      activeProjectId,
      cameraCue,
      introActive,
      directorOpen,
      phoneOpen,
      explorerOpen,
      assistantOpen,
      settingsOpen,
    ],
  )

  return (
    <AppActionsContext.Provider value={actions}>
      <AppStateContext.Provider value={state}>{children}</AppStateContext.Provider>
    </AppActionsContext.Provider>
  )
}

export function useAppActions(): AppActionsValue {
  const ctx = useContext(AppActionsContext)
  if (!ctx) throw new Error('useAppActions must be used inside AppProvider')
  return ctx
}

export function useActiveLocation(): CityLocation['id'] | 'home' {
  return useSyncExternalStore(
    (cb) => locationStore.subscribe(cb),
    () => locationStore.activeLocation,
  )
}

export function useVisitedLocations(): CityLocation['id'][] {
  return useSyncExternalStore(
    (cb) => locationStore.subscribe(cb),
    () => locationStore.visitedLocations,
  )
}

export function useApp() {
  const state = useContext(AppStateContext)
  const actions = useContext(AppActionsContext)
  const activeLocation = useActiveLocation()
  const visitedLocations = useVisitedLocations()
  if (!state || !actions) throw new Error('useApp must be used inside AppProvider')
  return { ...state, ...actions, activeLocation, visitedLocations }
}

export function useAppCore() {
  const state = useContext(AppStateContext)
  const actions = useContext(AppActionsContext)
  if (!state || !actions) throw new Error('useAppCore must be used inside AppProvider')
  return { ...state, ...actions }
}
