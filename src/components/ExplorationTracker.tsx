import React from 'react'
import { Sparkles, X } from 'lucide-react'
import { useApp } from '../context/AppContext'

/**
 * Journey Completion Celebration Toast.
 * - Triggers ONLY ONCE when the visitor genuinely explores all 6 destinations.
 * - Automatically dismisses after ~4.2 seconds (managed in AppContext).
 * - Never remains permanently visible across sections.
 */
export const ExplorationTracker: React.FC = () => {
  const { journeyToastVisible, dismissJourneyToast } = useApp()

  if (!journeyToastVisible) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-5 z-50 max-w-xs rounded-2xl border border-[#50E3D1]/60 bg-[#151020]/96 p-4 shadow-2xl backdrop-blur-md"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-widest text-[#50E3D1] uppercase">
          <Sparkles className="h-4 w-4" />
          JOURNEY COMPLETE
        </div>
        <button
          type="button"
          onClick={dismissJourneyToast}
          className="text-[#d5c7df] hover:text-[#FFF4E6]"
          aria-label="Dismiss Journey Complete notification"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      <p className="mt-1 font-condensed text-base tracking-wider text-[#FFF4E6]">
        SIX DESTINATIONS. ONE EXTRAORDINARY BEGINNING.
      </p>
    </div>
  )
}
