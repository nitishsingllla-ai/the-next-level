import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { MOTION_EASE, setActiveCameraTimeline } from '../motion/motionEngine'
import { useApp } from '../context/AppContext'

/**
 * Unified Cinematic Camera System Overlay.
 * When navigating from N-City Map districts, plays a brief interruptible GPU-composited
 * lens sweep (scale + opacity mask) that never blocks interaction.
 */
export const CameraTransitionOverlay: React.FC = () => {
  const { cameraCue, clearCameraCue, reduceMotion } = useApp()
  const overlayRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!cameraCue || !overlayRef.current) return
    if (reduceMotion) {
      clearCameraCue()
      return
    }

    const tl = gsap.timeline({
      onComplete: () => clearCameraCue(),
    })

    tl.fromTo(
      overlayRef.current,
      { opacity: 0, scale: 1.06 },
      { opacity: 1, scale: 1, duration: 0.24, ease: MOTION_EASE.crisp },
    ).to(overlayRef.current, {
      opacity: 0,
      scale: 0.98,
      duration: 0.34,
      delay: 0.12,
      ease: MOTION_EASE.smoothOut,
    })

    setActiveCameraTimeline(tl)
  }, [cameraCue, clearCameraCue, reduceMotion])

  if (!cameraCue || reduceMotion) return null

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center bg-[#151020]/55 opacity-0"
    >
      <div
        className="rounded-full border px-6 py-2.5 text-center backdrop-blur-sm"
        style={{
          borderColor: `${cameraCue.accent}88`,
          backgroundColor: 'rgba(21, 16, 32, 0.85)',
        }}
      >
        <div
          className="text-[10px] font-bold tracking-[0.28em] uppercase"
          style={{ color: cameraCue.accent }}
        >
          ENTERING SECTOR
        </div>
        <div className="font-display text-2xl tracking-wider text-[#FFF4E6] sm:text-3xl">
          {cameraCue.label}
        </div>
      </div>
    </div>
  )
}
