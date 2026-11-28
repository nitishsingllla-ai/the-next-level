import React, { memo, useEffect, useRef, useState } from 'react'
import { useAppCore } from '../context/AppContext'
import { attachCssParallax } from '../motion/motionEngine'

interface TropicalBackdropProps {
  interactiveParallax?: boolean
  cameraRef?: React.RefObject<HTMLDivElement | null>
  atmosRef?: React.RefObject<HTMLDivElement | null>
}

export const TropicalBackdrop: React.FC<TropicalBackdropProps> = memo(({
  interactiveParallax = true,
  cameraRef,
  atmosRef,
}) => {
  const { theme, resolvedQuality, reduceMotion } = useAppCore()
  const rootRef = useRef<HTMLDivElement | null>(null)
  const [offscreenPaused, setOffscreenPaused] = useState(false)

  useEffect(() => {
    const enabled =
      interactiveParallax && !reduceMotion && resolvedQuality !== 'lite' && !offscreenPaused
    return attachCssParallax(rootRef.current, enabled)
  }, [interactiveParallax, reduceMotion, resolvedQuality, offscreenPaused])

  // Pause hero environmental animations when homepage scrolls out of viewport
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setOffscreenPaused(!entry.isIntersecting)
      },
      { threshold: 0.02 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Theme lighting via lightweight GPU opacity & gradient tint (avoids CSS filter passes)
  const themeTint =
    theme === 'sunrise'
      ? 'linear-gradient(180deg, rgba(255,172,96,0.22) 0%, rgba(255,114,182,0.10) 45%, rgba(21,16,32,0.82) 100%)'
      : theme === 'midnight'
        ? 'linear-gradient(180deg, rgba(8,10,34,0.72) 0%, rgba(22,15,54,0.56) 48%, rgba(15,11,26,0.92) 100%)'
        : 'linear-gradient(180deg, rgba(21,16,32,0.20) 0%, rgba(37,32,68,0.10) 48%, rgba(21,16,32,0.84) 100%)'

  const parallaxDisabled = reduceMotion || resolvedQuality === 'lite'

  return (
    <div
      ref={rootRef}
      data-paused={offscreenPaused ? 'true' : 'false'}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      style={{ '--px': '0', '--py': '0' } as React.CSSProperties}
    >
      {/* Single High-Efficiency GPU Camera Layer (replaces 3 duplicate masked 1600px images) */}
      <div ref={cameraRef} className="absolute inset-0 will-change-transform">
        <div
          className="absolute inset-[-2.5%] will-change-transform"
          style={{
            transform: parallaxDisabled
              ? 'none'
              : 'translate3d(calc(var(--px) * -10px), calc(var(--py) * -4px), 0) scale(1.03)',
          }}
        >
          <img
            src="/assets/art/ncity-hero-1600.jpg"
            srcSet="/assets/art/ncity-hero-800.jpg 800w, /assets/art/ncity-hero-1600.jpg 1600w"
            sizes="100vw"
            alt=""
            width={1600}
            height={900}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>

      {/* Lightweight GPU Environmental Motion Layer (Clouds, Sunset Lighting, Ocean Reflections) */}
      <div ref={atmosRef} className="absolute inset-0">
        {!parallaxDisabled && (
          <div
            className="hero-cloud-veil absolute inset-x-[-8%] top-[4%] h-[32%] opacity-25 will-change-transform"
            style={{
              background:
                'radial-gradient(ellipse 45% 40% at 30% 45%, rgba(255,224,185,0.34), transparent 72%), radial-gradient(ellipse 38% 35% at 72% 35%, rgba(255,140,180,0.24), transparent 70%)',
            }}
          />
        )}

        <div
          className={parallaxDisabled ? 'absolute inset-0 opacity-45' : 'hero-sun-pulse absolute inset-0'}
          style={{
            background:
              theme === 'midnight'
                ? 'radial-gradient(circle 420px at 78% 42%, rgba(80,227,209,0.14), transparent 70%)'
                : 'radial-gradient(circle 480px at 14% 55%, rgba(255,172,96,0.30), rgba(255,114,182,0.10) 48%, transparent 74%)',
          }}
        />

        {!parallaxDisabled && (
          <div className="absolute bottom-[14%] left-[4%] h-[20%] w-[46%]">
            <div
              className="hero-ocean-glint h-1.5 w-[72%] rounded-full will-change-transform"
              style={{
                background:
                  theme === 'midnight'
                    ? 'linear-gradient(90deg, transparent, rgba(80,227,209,0.4), transparent)'
                    : 'linear-gradient(90deg, transparent, rgba(255,225,175,0.62), rgba(255,114,182,0.4), transparent)',
              }}
            />
            <div
              className="hero-ocean-glint mt-4 ml-10 h-1 w-[54%] rounded-full will-change-transform"
              style={{
                animationDelay: '-2.6s',
                background:
                  theme === 'midnight'
                    ? 'linear-gradient(90deg, transparent, rgba(80,227,209,0.3), transparent)'
                    : 'linear-gradient(90deg, transparent, rgba(255,172,96,0.52), transparent)',
              }}
            />
          </div>
        )}
      </div>

      {/* Atmospheric Theme Grading */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{ background: themeTint }}
      />

      {/* Localized Left-Side Contrast Gradient behind Typography & Introduction Only */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(102deg, rgba(16,11,26,0.86) 0%, rgba(16,11,26,0.60) 38%, rgba(16,11,26,0.16) 64%, rgba(16,11,26,0) 84%)',
        }}
      />

      {/* Bottom Horizon Fade */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#151020] to-transparent" />
    </div>
  )
})
