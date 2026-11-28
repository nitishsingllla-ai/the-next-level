import React, { useState } from 'react'
import { CheckCircle2, Sparkles, X } from 'lucide-react'
import { CITY_LOCATIONS } from '../data/portfolioData'
import { useApp } from '../context/AppContext'

export const ExplorationTracker: React.FC = () => {
  const { visitedLocations, navigateToSection } = useApp()
  const [dismissedBanner, setDismissedBanner] = useState(false)

  const count = visitedLocations.length
  const total = CITY_LOCATIONS.length
  const completed = count === total

  return (
    <div className="fixed bottom-4 left-4 z-30 hidden md:block">
      {completed && !dismissedBanner ? (
        <div className="max-w-xs rounded-2xl border border-[#50E3D1]/60 bg-[#151020]/95 p-4 shadow-2xl backdrop-blur-md">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-widest text-[#50E3D1] uppercase">
              <Sparkles className="h-4 w-4" />
              JOURNEY COMPLETE
            </div>
            <button
              type="button"
              onClick={() => setDismissedBanner(true)}
              className="text-[#d5c7df] hover:text-[#FFF4E6]"
              aria-label="Minimize Journey Complete notice"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-1 font-condensed text-base tracking-wider text-[#FFF4E6]">
            SIX DESTINATIONS. ONE EXTRAORDINARY BEGINNING.
          </p>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => navigateToSection('city-map')}
          className="flex items-center gap-2.5 rounded-2xl border border-white/15 bg-[#151020]/90 px-3.5 py-2 text-left shadow-lg backdrop-blur-md transition hover:border-[#50E3D1]/50"
          title="Visitor Exploration Tracker (Click to open N-City Map)"
        >
          <CheckCircle2
            className={`h-4 w-4 ${completed ? 'text-[#50E3D1]' : 'text-[#FFAC60]'}`}
          />
          <div>
            <div className="text-[10px] font-bold tracking-widest text-[#d5c7df] uppercase">
              EXPLORATION TRACKER
            </div>
            <div className="text-xs font-extrabold text-[#FFF4E6]">
              {count}/{total} Districts Visited
            </div>
          </div>
        </button>
      )}
    </div>
  )
}
