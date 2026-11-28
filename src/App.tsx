import React, { Suspense, lazy } from 'react'
import { AppProvider, useApp } from './context/AppContext'
import { BRAND } from './data/portfolioData'
import { PersistentNavbar } from './components/PersistentNavbar'
import { CinematicIntro } from './components/CinematicIntro'
import { HeroEnvironment } from './components/HeroEnvironment'
import { PortfolioCity } from './components/PortfolioCity'
import { PlayerProfile } from './components/PlayerProfile'
import { SkillGarage } from './components/SkillGarage'
import { ContributionDashboard } from './components/ContributionDashboard'
import { InnovationDistrict } from './components/InnovationDistrict'
import { AchievementGallery } from './components/AchievementGallery'
import { ContactSection } from './components/ContactSection'
import { ExplorationTracker } from './components/ExplorationTracker'
import { PortfolioAssistant } from './components/PortfolioAssistant'
import { FacultyMode } from './components/FacultyMode'

const DirectorMode = lazy(() =>
  import('./components/DirectorMode').then((m) => ({ default: m.DirectorMode })),
)
const CityExplorer = lazy(() =>
  import('./components/CityExplorer').then((m) => ({ default: m.CityExplorer })),
)
const VirtualPhone = lazy(() =>
  import('./components/VirtualPhone').then((m) => ({ default: m.VirtualPhone })),
)
const SettingsModal = lazy(() =>
  import('./components/SettingsModal').then((m) => ({ default: m.SettingsModal })),
)

const AppShell: React.FC = () => {
  const { mode, directorOpen, explorerOpen, phoneOpen, settingsOpen, setMode } = useApp()

  return (
    <div className="min-h-screen bg-[#151020] text-[#FFF4E6]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-[#50E3D1] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#151020]"
      >
        Skip to main content
      </a>

      <CinematicIntro />
      <PersistentNavbar />

      <div id="main-content">
        {mode === 'faculty' ? (
          <FacultyMode />
        ) : (
          <main>
            <HeroEnvironment />
            <PortfolioCity />
            <PlayerProfile />
            <SkillGarage />
            <ContributionDashboard />
            <InnovationDistrict />
            <AchievementGallery />
            <ContactSection />
          </main>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0e0a16] px-4 pt-8 pb-32 text-center text-xs text-[#d5c7df]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4">
          <p className="font-semibold text-[#FFF4E6]">
            {BRAND.siteName} — {BRAND.owner} · {BRAND.primaryTagline}
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMode(mode === 'faculty' ? 'story' : 'faculty')}
              className="font-semibold text-[#50E3D1] hover:underline"
            >
              {mode === 'faculty' ? 'Switch to Story Mode' : 'Open Faculty Mode (/faculty)'}
            </button>
          </div>
        </div>
      </footer>

      {mode === 'story' && !directorOpen && (
        <>
          <ExplorationTracker />
          <PortfolioAssistant />
        </>
      )}

      <Suspense fallback={null}>
        {directorOpen && <DirectorMode />}
        {explorerOpen && <CityExplorer />}
        {phoneOpen && <VirtualPhone />}
        {settingsOpen && <SettingsModal />}
      </Suspense>
    </div>
  )
}

export function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  )
}

export default App
