import React, { useState } from 'react'
import {
  Compass,
  Film,
  GraduationCap,
  Menu,
  Moon,
  Settings,
  Smartphone,
  Sun,
  Sunset,
  X,
} from 'lucide-react'
import { BRAND, CITY_LOCATIONS, type ThemeMode } from '../data/portfolioData'
import { useApp } from '../context/AppContext'

export const PersistentNavbar: React.FC = () => {
  const {
    mode,
    setMode,
    theme,
    setTheme,
    activeLocation,
    visitedLocations,
    navigateToSection,
    setDirectorOpen,
    setPhoneOpen,
    setSettingsOpen,
    setExplorerOpen,
  } = useApp()

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const themeOrder: ThemeMode[] = ['sunrise', 'sunset', 'midnight']
  const nextTheme = () => {
    const idx = themeOrder.indexOf(theme)
    setTheme(themeOrder[(idx + 1) % themeOrder.length])
  }

  const ThemeIcon = theme === 'sunrise' ? Sun : theme === 'sunset' ? Sunset : Moon

  const handleNavClick = (id: 'home' | (typeof CITY_LOCATIONS)[number]['id']) => {
    setMobileMenuOpen(false)
    if (mode === 'faculty') {
      if (id === 'home') {
        setMode('story')
        return
      }
      const el = document.getElementById(`faculty-${id}`)
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    navigateToSection(id)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#151020]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2.5 lg:px-6">
        {/* Brand Identity */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="group flex items-center gap-2.5 text-left"
          aria-label="Go to Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#FF72B6]/40 bg-gradient-to-br from-[#FF72B6]/25 to-[#50E3D1]/20 font-display text-lg text-[#FFF4E6] transition-transform group-hover:scale-105">
            NS
          </span>
          <span className="leading-tight">
            <span className="block font-display text-base tracking-wider text-[#FFF4E6] sm:text-lg">
              {BRAND.siteName}
            </span>
            <span className="block text-[10px] font-medium tracking-[0.2em] text-[#50E3D1] uppercase">
              {BRAND.cityName} · {mode === 'faculty' ? 'FACULTY MODE' : 'NITISH SINGLA'}
            </span>
          </span>
        </button>

        {/* Primary Desktop Navigation — Exact Required Labels */}
        <nav aria-label="Primary Portfolio Navigation" className="hidden items-center gap-1 xl:flex">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="rounded-md px-2.5 py-1.5 text-xs font-semibold tracking-wider text-[#FFF4E6]/85 transition hover:bg-white/10 hover:text-[#50E3D1]"
          >
            HOME
          </button>

          {CITY_LOCATIONS.map((loc) => {
            const isActive = activeLocation === loc.id && mode === 'story'
            const isVisited = visitedLocations.includes(loc.id)
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => handleNavClick(loc.id)}
                className={`relative rounded-md px-2.5 py-1.5 text-xs font-semibold tracking-wider transition ${
                  isActive
                    ? 'bg-[#FF72B6]/20 text-[#FF72B6]'
                    : 'text-[#FFF4E6]/85 hover:bg-white/10 hover:text-[#FFF4E6]'
                }`}
              >
                {loc.navLabel}
                {isVisited && mode === 'story' && (
                  <span
                    aria-hidden="true"
                    className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-[#50E3D1] align-middle"
                  />
                )}
              </button>
            )
          })}

          <button
            type="button"
            onClick={() => setMode(mode === 'faculty' ? 'story' : 'faculty')}
            className={`ml-1 inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-bold tracking-wider transition ${
              mode === 'faculty'
                ? 'border-[#50E3D1] bg-[#50E3D1] text-[#151020]'
                : 'border-[#50E3D1]/45 bg-[#50E3D1]/10 text-[#50E3D1] hover:bg-[#50E3D1]/20'
            }`}
          >
            <GraduationCap className="h-3.5 w-3.5" />
            {mode === 'faculty' ? 'STORY MODE' : 'FACULTY MODE'}
          </button>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {mode === 'story' && (
            <>
              <button
                type="button"
                onClick={() => setExplorerOpen(true)}
                className="hidden items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-[#FFF4E6] transition hover:border-[#FFAC60]/60 hover:text-[#FFAC60] md:inline-flex"
                title="Optional City Explorer"
              >
                <Compass className="h-3.5 w-3.5 text-[#FFAC60]" />
                <span>Explore</span>
              </button>

              <button
                type="button"
                onClick={() => setDirectorOpen(true)}
                className="hidden items-center gap-1.5 rounded-lg border border-[#FF72B6]/40 bg-[#FF72B6]/15 px-2.5 py-1.5 text-xs font-semibold text-[#FF72B6] transition hover:bg-[#FF72B6]/25 sm:inline-flex"
                title="Guided 60-90s Presentation Mode"
              >
                <Film className="h-3.5 w-3.5" />
                <span>Director</span>
              </button>

              <button
                type="button"
                onClick={() => setPhoneOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-[#FFF4E6] transition hover:border-[#50E3D1]/60 hover:text-[#50E3D1]"
                aria-label="Open Virtual Smartphone"
                title="Virtual Smartphone"
              >
                <Smartphone className="h-3.5 w-3.5 text-[#50E3D1]" />
                <span className="hidden md:inline">Phone</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={nextTheme}
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-[#FFF4E6] capitalize transition hover:border-[#FFAC60]/60"
            aria-label={`Switch atmospheric theme (current: ${theme})`}
            title={`Theme: ${theme}`}
          >
            <ThemeIcon className="h-3.5 w-3.5 text-[#FFAC60]" />
            <span className="hidden sm:inline">{theme}</span>
          </button>

          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#FFF4E6]/85 transition hover:border-white/40 hover:text-[#FFF4E6]"
            aria-label="Graphics, Motion & Privacy Settings"
            title="Settings"
          >
            <Settings className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setMode(mode === 'faculty' ? 'story' : 'faculty')}
            className="inline-flex items-center gap-1 rounded-lg border border-[#50E3D1]/50 bg-[#50E3D1]/15 px-2.5 py-1.5 text-xs font-bold text-[#50E3D1] xl:hidden"
          >
            <GraduationCap className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{mode === 'faculty' ? 'STORY' : 'FACULTY'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#FFF4E6] xl:hidden"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Tablet / Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#151020]/98 px-4 py-4 xl:hidden">
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-left text-xs font-bold tracking-wider text-[#FFF4E6]"
            >
              HOME — N-CITY SKYLINE
            </button>
            {CITY_LOCATIONS.map((loc) => (
              <button
                key={loc.id}
                type="button"
                onClick={() => handleNavClick(loc.id)}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-left text-xs font-bold tracking-wider text-[#FFF4E6]"
              >
                <span>{loc.navLabel}</span>
                <span className="text-[10px] font-medium text-[#50E3D1]">{loc.districtName}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false)
                setMode(mode === 'faculty' ? 'story' : 'faculty')
              }}
              className="rounded-lg border border-[#50E3D1]/40 bg-[#50E3D1]/15 px-3 py-2.5 text-left text-xs font-bold tracking-wider text-[#50E3D1]"
            >
              {mode === 'faculty' ? 'RETURN TO STORY MODE' : 'FACULTY MODE (10-MARK VIEW)'}
            </button>
          </div>
          {mode === 'story' && (
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false)
                  setDirectorOpen(true)
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#FF72B6]/40 bg-[#FF72B6]/15 px-3 py-2 text-xs font-semibold text-[#FF72B6]"
              >
                <Film className="h-3.5 w-3.5" />
                Director Mode
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false)
                  setExplorerOpen(true)
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#FFAC60]/40 bg-[#FFAC60]/15 px-3 py-2 text-xs font-semibold text-[#FFAC60]"
              >
                <Compass className="h-3.5 w-3.5" />
                City Explorer
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  )
}
