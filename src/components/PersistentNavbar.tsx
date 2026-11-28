import React, { useEffect, useRef, useState } from 'react'
import {
  Compass,
  Film,
  GraduationCap,
  Menu,
  Moon,
  Pause,
  Play,
  Settings,
  SlidersHorizontal,
  Smartphone,
  Sun,
  Sunset,
  X,
} from 'lucide-react'
import { BRAND, CITY_LOCATIONS, type ThemeMode } from '../data/portfolioData'
import { useApp } from '../context/AppContext'
import { ViceFmSettingsPanel } from './ViceFmSettingsPanel'

export const PersistentNavbar: React.FC = () => {
  const {
    mode,
    setMode,
    theme,
    resolvedTheme,
    setTheme,
    pauseBackground,
    setPauseBackground,
    cursorMode,
    setCursorMode,
    cursorContextEffects,
    setCursorContextEffects,
    cursorGpsTrail,
    setCursorGpsTrail,
    cursorClickEffects,
    setCursorClickEffects,
    activeLocation,
    navigateToSection,
    setDirectorOpen,
    setPhoneOpen,
    setSettingsOpen,
    setExplorerOpen,
  } = useApp()

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [utilityOpen, setUtilityOpen] = useState(false)
  const experienceMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!utilityOpen) return

    const handlePointerDownOutside = (event: PointerEvent) => {
      const target = event.target as Node | null
      if (experienceMenuRef.current && target && !experienceMenuRef.current.contains(target)) {
        setUtilityOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setUtilityOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDownOutside, true)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDownOutside, true)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [utilityOpen])

  const themeOrder: ThemeMode[] = ['auto', 'day', 'sunset', 'night']
  const nextTheme = () => {
    const idx = themeOrder.indexOf(theme)
    setTheme(themeOrder[(idx + 1) % themeOrder.length])
  }
  const ThemeIcon = resolvedTheme === 'day' ? Sun : resolvedTheme === 'sunset' ? Sunset : Moon

  const handleNavClick = (id: 'home' | (typeof CITY_LOCATIONS)[number]['id']) => {
    setMobileMenuOpen(false)
    setUtilityOpen(false)
    if (mode === 'faculty') {
      if (id === 'home') {
        setMode('story')
        return
      }
      document.getElementById(`faculty-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    navigateToSection(id)
  }

  return (
    <header className="fixed inset-x-0 top-3 z-40 px-3 sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-2xl border border-white/12 bg-[#151020]/94 px-3.5 py-2 shadow-2xl">
        {/* Brand Button — Accessible name matches visible text */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 text-left"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#FF72B6]/45 bg-[#252044] font-display text-base text-[#FFF4E6]">
            NS
          </span>
          <span className="leading-tight">
            <span className="block font-display text-sm tracking-wider text-[#FFF4E6] sm:text-base">
              {BRAND.siteName}
            </span>
            <span className="block text-[10px] font-semibold tracking-[0.18em] text-[#50E3D1] uppercase">
              {mode === 'faculty' ? 'FACULTY MODE' : BRAND.cityName}
            </span>
          </span>
        </button>

        {/* Primary Desktop Links */}
        <nav aria-label="Primary Portfolio Navigation" className="hidden items-center gap-0.5 lg:flex">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className={`relative rounded-lg px-2.5 py-1.5 text-xs font-semibold tracking-wider transition duration-150 ${
              activeLocation === 'home' && mode === 'story'
                ? 'text-[#50E3D1]'
                : 'text-[#FFF4E6]/82 hover:text-[#FFF4E6]'
            }`}
          >
            HOME
            {activeLocation === 'home' && mode === 'story' && (
              <span className="absolute inset-x-2.5 bottom-0.5 h-0.5 rounded-full bg-[#50E3D1]" />
            )}
          </button>

          {CITY_LOCATIONS.map((loc) => {
            const isActive = activeLocation === loc.id && mode === 'story'
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => handleNavClick(loc.id)}
                className={`relative rounded-lg px-2.5 py-1.5 text-xs font-semibold tracking-wider transition duration-150 ${
                  isActive ? 'text-[#50E3D1]' : 'text-[#FFF4E6]/82 hover:text-[#FFF4E6]'
                }`}
              >
                {loc.navLabel}
                {isActive && (
                  <span className="absolute inset-x-2.5 bottom-0.5 h-0.5 rounded-full bg-[#50E3D1]" />
                )}
              </button>
            )
          })}
        </nav>

        {/* Right Controls: Utility Popover + Prominent Faculty Mode */}
        <div className="relative flex items-center gap-2">
          {mode === 'story' && (
            <div ref={experienceMenuRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false)
                  setUtilityOpen((v) => !v)
                }}
                aria-expanded={utilityOpen}
                aria-label="Experience and Settings"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#FFF4E6] transition hover:border-[#FFAC60]/60"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#FFAC60]" />
                <span className="hidden sm:inline">Experience</span>
              </button>

              {utilityOpen && (
                <div className="absolute right-0 mt-2 max-h-[82vh] w-72 overflow-y-auto rounded-2xl border border-white/15 bg-[#1b142d] p-2.5 shadow-2xl">
                  <button
                    type="button"
                    onClick={() => {
                      setUtilityOpen(false)
                      setDirectorOpen(true)
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-[#FFF4E6] hover:bg-white/10"
                  >
                    <Film className="h-4 w-4 text-[#FF72B6]" />
                    Director Mode Tour
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setUtilityOpen(false)
                      setExplorerOpen(true)
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-[#FFF4E6] hover:bg-white/10"
                  >
                    <Compass className="h-4 w-4 text-[#FFAC60]" />
                    City Explorer
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setUtilityOpen(false)
                      setPhoneOpen(true)
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-[#FFF4E6] hover:bg-white/10"
                  >
                    <Smartphone className="h-4 w-4 text-[#50E3D1]" />
                    Virtual Smartphone
                  </button>
                  <div className="px-3 py-1.5">
                    <div className="mb-1.5 flex items-center justify-between text-[10px] font-bold tracking-widest text-[#FFAC60] uppercase">
                      <span className="inline-flex items-center gap-1.5">
                        <ThemeIcon className="h-3.5 w-3.5" />
                        N-City Sky
                      </span>
                      <span className="text-[#50E3D1]">
                        {theme === 'auto' ? `AUTO • ${resolvedTheme}` : resolvedTheme}
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-1" role="group" aria-label="Theme Mode">
                      {(['auto', 'day', 'sunset', 'night'] as ThemeMode[]).map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTheme(t)}
                          className={`rounded-lg py-1 text-[10px] font-bold uppercase transition ${
                            theme === t
                              ? 'bg-[#FFAC60] text-[#151020]'
                              : 'bg-white/5 text-[#FFF4E6]/80 hover:bg-white/10'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={nextTheme}
                      className="sr-only"
                    >
                      Cycle Theme
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPauseBackground(!pauseBackground)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold text-[#FFF4E6] hover:bg-white/10"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      {pauseBackground ? (
                        <Play className="h-4 w-4 text-[#50E3D1]" />
                      ) : (
                        <Pause className="h-4 w-4 text-[#FF72B6]" />
                      )}
                      Background Motion
                    </span>
                    <span className="text-[10px] uppercase text-[#50E3D1]">
                      {pauseBackground ? 'Paused' : 'Live'}
                    </span>
                  </button>

                  {/* Vice Lens Cursor Controls inside Experience menu */}
                  <div className="my-1.5 border-t border-white/10 pt-2">
                    <div className="px-3 pb-1.5 text-[10px] font-extrabold tracking-widest text-[#FF72B6] uppercase">
                      Vice Lens Cursor
                    </div>
                    <div className="grid grid-cols-3 gap-1 px-1 pb-2" role="group" aria-label="Cursor Mode">
                      {(
                        [
                          ['vice-lens', 'Vice Lens'],
                          ['minimal', 'Minimal'],
                          ['native', 'Native'],
                        ] as const
                      ).map(([modeKey, label]) => (
                        <button
                          key={modeKey}
                          type="button"
                          onClick={() => setCursorMode(modeKey)}
                          className={`rounded-lg py-1.5 text-[10px] font-bold transition ${
                            cursorMode === modeKey
                              ? 'bg-[#50E3D1] text-[#151020]'
                              : 'bg-white/5 text-[#FFF4E6]/80 hover:bg-white/10'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setCursorContextEffects(!cursorContextEffects)}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-left text-[11px] font-medium text-[#FFF4E6]/90 hover:bg-white/10"
                    >
                      <span>Context-Aware Effects</span>
                      <span className={cursorContextEffects ? 'text-[#50E3D1]' : 'text-[#a89bb8]'}>
                        {cursorContextEffects ? 'On' : 'Off'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCursorGpsTrail(!cursorGpsTrail)}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-left text-[11px] font-medium text-[#FFF4E6]/90 hover:bg-white/10"
                    >
                      <span>GPS Trail</span>
                      <span className={cursorGpsTrail ? 'text-[#50E3D1]' : 'text-[#a89bb8]'}>
                        {cursorGpsTrail ? 'On' : 'Off'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCursorClickEffects(!cursorClickEffects)}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-left text-[11px] font-medium text-[#FFF4E6]/90 hover:bg-white/10"
                    >
                      <span>Click Effects</span>
                      <span className={cursorClickEffects ? 'text-[#50E3D1]' : 'text-[#a89bb8]'}>
                        {cursorClickEffects ? 'On' : 'Off'}
                      </span>
                    </button>
                    <div className="mt-2.5 border-t border-white/10 pt-2">
                      <ViceFmSettingsPanel />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setUtilityOpen(false)
                      setSettingsOpen(true)
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-[#FFF4E6] hover:bg-white/10"
                  >
                    <Settings className="h-4 w-4 text-[#d5c7df]" />
                    Graphics &amp; Privacy
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Prominent Faculty Mode Toggle with clear accessible label */}
          <button
            type="button"
            onClick={() => setMode(mode === 'faculty' ? 'story' : 'faculty')}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold tracking-wider transition ${
              mode === 'faculty'
                ? 'border-[#50E3D1] bg-[#50E3D1] text-[#151020]'
                : 'border-[#50E3D1]/50 bg-[#50E3D1]/15 text-[#50E3D1] hover:bg-[#50E3D1]/25'
            }`}
          >
            <GraduationCap className="h-3.5 w-3.5" />
            <span>{mode === 'faculty' ? 'STORY MODE' : 'FACULTY MODE'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#FFF4E6] lg:hidden"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-white/15 bg-[#151020]/96 p-4 shadow-2xl backdrop-blur-lg lg:hidden">
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="rounded-xl bg-white/5 px-3 py-2.5 text-left text-xs font-bold tracking-wider text-[#FFF4E6]"
            >
              HOME — N-CITY SKYLINE
            </button>
            {CITY_LOCATIONS.map((loc) => (
              <button
                key={loc.id}
                type="button"
                onClick={() => handleNavClick(loc.id)}
                className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2.5 text-left text-xs font-bold tracking-wider text-[#FFF4E6]"
              >
                <span>{loc.navLabel}</span>
                <span className="text-[10px] text-[#50E3D1]">{loc.districtName}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
