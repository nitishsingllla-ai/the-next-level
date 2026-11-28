import React, { useState } from 'react'
import {
  Award,
  Briefcase,
  ChevronLeft,
  ExternalLink,
  GitPullRequest,
  Layers,
  Map,
  Settings,
  User,
  X,
} from 'lucide-react'
import { type GraphicsQuality, PERSONAL_INFO, type ThemeMode } from '../data/portfolioData'
import { useApp } from '../context/AppContext'

export const VirtualPhone: React.FC = () => {
  const {
    phoneOpen,
    setPhoneOpen,
    navigateToSection,
    theme,
    setTheme,
    graphicsQuality,
    setGraphicsQuality,
    reduceMotion,
    setReduceMotion,
    privacy,
    setPrivacy,
  } = useApp()

  const [inPhoneSettings, setInPhoneSettings] = useState(false)

  if (!phoneOpen) return null

  const apps = [
    {
      id: 'maps',
      label: 'MAPS',
      icon: Map,
      color: '#50E3D1',
      action: () => {
        setPhoneOpen(false)
        navigateToSection('city-map')
      },
    },
    {
      id: 'profile',
      label: 'PROFILE',
      icon: User,
      color: '#FF72B6',
      action: () => {
        setPhoneOpen(false)
        navigateToSection('about')
      },
    },
    {
      id: 'garage',
      label: 'GARAGE',
      icon: Briefcase,
      color: '#FFAC60',
      action: () => {
        setPhoneOpen(false)
        navigateToSection('skills')
      },
    },
    {
      id: 'missions',
      label: 'MISSIONS',
      icon: GitPullRequest,
      color: '#50E3D1',
      action: () => {
        setPhoneOpen(false)
        navigateToSection('contributions')
      },
    },
    {
      id: 'projects',
      label: 'PROJECTS',
      icon: Layers,
      color: '#9254DE',
      action: () => {
        setPhoneOpen(false)
        navigateToSection('projects')
      },
    },
    {
      id: 'achievements',
      label: 'HALL OF FAME',
      icon: Award,
      color: '#FFAC60',
      action: () => {
        setPhoneOpen(false)
        navigateToSection('education')
      },
    },
    {
      id: 'github',
      label: 'GITHUB',
      icon: ExternalLink,
      color: '#FFF4E6',
      action: () => window.open(PERSONAL_INFO.links.github, '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'linkedin',
      label: 'LINKEDIN',
      icon: ExternalLink,
      color: '#50E3D1',
      action: () => window.open(PERSONAL_INFO.links.linkedin, '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'settings',
      label: 'SETTINGS',
      icon: Settings,
      color: '#FF72B6',
      action: () => setInPhoneSettings(true),
    },
  ]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="N-City Virtual Smartphone"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0c0814]/70 p-3 backdrop-blur-sm sm:items-center sm:justify-end sm:p-6"
    >
      <div className="relative w-full max-w-[330px] overflow-hidden rounded-[2.4rem] border-4 border-[#3a2d61] bg-[#151020] shadow-2xl">
        {/* Phone Status Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#1e1736] px-5 py-3 text-[11px] font-bold text-[#FFF4E6]">
          <span className="text-[#50E3D1]">N-CELL 5G</span>
          <div className="h-2.5 w-14 rounded-full bg-[#151020]" />
          <button
            type="button"
            onClick={() => {
              setInPhoneSettings(false)
              setPhoneOpen(false)
            }}
            className="rounded-full p-1 text-[#FFF4E6]/75 hover:text-[#FF72B6]"
            aria-label="Close Virtual Smartphone"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Screen Body */}
        <div className="min-h-[420px] bg-gradient-to-b from-[#252044]/60 to-[#151020] p-5">
          {!inPhoneSettings ? (
            <>
              <div className="mb-4 text-center">
                <p className="text-[10px] font-bold tracking-[0.26em] text-[#FFAC60] uppercase">
                  NITISH SINGLA OS
                </p>
                <p className="font-display text-2xl tracking-wide text-[#FFF4E6]">
                  N-CITY POCKET HUB
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {apps.map((app) => {
                  const Icon = app.icon
                  return (
                    <button
                      key={app.id}
                      type="button"
                      onClick={app.action}
                      className="group flex flex-col items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3 transition hover:-translate-y-0.5 hover:border-white/30"
                    >
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: `${app.color}20`,
                          color: app.color,
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-[9.5px] font-bold tracking-wider text-[#FFF4E6]">
                        {app.label}
                      </span>
                    </button>
                  )
                })}
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => setInPhoneSettings(false)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#50E3D1]"
              >
                <ChevronLeft className="h-4 w-4" />
                Back to Apps
              </button>

              <div>
                <div className="mb-1.5 text-[10px] font-bold tracking-widest text-[#FFAC60] uppercase">
                  Atmospheric Theme
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['sunrise', 'sunset', 'midnight'] as ThemeMode[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTheme(t)}
                      className={`rounded-lg border py-1.5 text-[11px] font-bold capitalize ${
                        theme === t
                          ? 'border-[#50E3D1] bg-[#50E3D1] text-[#151020]'
                          : 'border-white/15 bg-white/5 text-[#FFF4E6]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-1.5 text-[10px] font-bold tracking-widest text-[#50E3D1] uppercase">
                  Graphics Quality
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['auto', 'ultra', 'balanced', 'lite'] as GraphicsQuality[]).map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => setGraphicsQuality(q)}
                      className={`rounded-lg border py-1.5 text-[11px] font-bold uppercase ${
                        graphicsQuality === q
                          ? 'border-[#FF72B6] bg-[#FF72B6] text-[#151020]'
                          : 'border-white/15 bg-white/5 text-[#FFF4E6]'
                      }`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2 border-t border-white/10 pt-3">
                <label className="flex cursor-pointer items-center justify-between text-xs text-[#FFF4E6]">
                  <span>Reduce Animations</span>
                  <input
                    type="checkbox"
                    checked={reduceMotion}
                    onChange={(e) => setReduceMotion(e.target.checked)}
                    className="h-4 w-4 accent-[#50E3D1]"
                  />
                </label>

                <label className="flex cursor-pointer items-center justify-between text-xs text-[#FFF4E6]">
                  <span>Hide Email (Privacy)</span>
                  <input
                    type="checkbox"
                    checked={privacy.hideEmail}
                    onChange={(e) => setPrivacy((p) => ({ ...p, hideEmail: e.target.checked }))}
                    className="h-4 w-4 accent-[#FFAC60]"
                  />
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Home Pill */}
        <div className="border-t border-white/10 bg-[#151020] py-2.5 text-center">
          <div className="mx-auto h-1 w-24 rounded-full bg-white/30" />
        </div>
      </div>
    </div>
  )
}
