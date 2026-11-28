import React, { useEffect, useRef, useState } from 'react'
import { useApp } from '../context/AppContext'
import { attachCssParallax } from '../motion/motionEngine'

interface TropicalBackdropProps {
  interactiveParallax?: boolean
  cameraRef?: React.RefObject<HTMLDivElement | null>
  atmosRef?: React.RefObject<HTMLDivElement | null>
}

export const TropicalBackdrop: React.FC<TropicalBackdropProps> = ({
  interactiveParallax = true,
  cameraRef,
  atmosRef,
}) => {
  const { theme, resolvedQuality, reduceMotion } = useApp()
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

  const themeTint =
    theme === 'sunrise'
      ? 'linear-gradient(180deg, rgba(255,172,96,0.18) 0%, rgba(255,114,182,0.08) 45%, rgba(21,16,32,0.82) 100%)'
      : theme === 'midnight'
        ? 'linear-gradient(180deg, rgba(10,12,36,0.68) 0%, rgba(28,18,62,0.48) 48%, rgba(15,11,26,0.92) 100%)'
        : 'linear-gradient(180deg, rgba(21,16,32,0.22) 0%, rgba(37,32,68,0.12) 48%, rgba(21,16,32,0.86) 100%)'

  const skyImageFilter =
    theme === 'midnight'
      ? 'brightness(0.64) saturate(1.15) hue-rotate(12deg)'
      : theme === 'sunrise'
        ? 'brightness(1.06) saturate(1.08) sepia(0.1)'
        : 'brightness(0.96) saturate(1.08)'

  const parallaxDisabled = reduceMotion || resolvedQuality === 'lite'

  return (
    <div
      ref={rootRef}
      data-paused={offscreenPaused ? 'true' : 'false'}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      style={{ '--px': '0', '--py': '0' } as React.CSSProperties}
    >
      {/* Unified Camera Wrapper (driven smoothly by GSAP intro camera push) */}
      <div ref={cameraRef} className="absolute inset-0 will-change-transform">
        {/* Layer 1: Sky & Distant Horizon Plane (restrained depth parallax) */}
        <div
          className="absolute inset-[-2.5%] will-change-transform"
          style={{
            transform: parallaxDisabled
              ? 'none'
              : 'translate3d(calc(var(--px) * -6px), calc(var(--py) * -3px), 0) scale(1.02)',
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
            className="h-full w-full object-cover object-center transition-[filter] duration-700"
            style={{ filter: skyImageFilter }}
          />
        </div>

        {/* Layer 2: Masked Waterfront, Ocean Bay & Coastal Boulevard Plane (midground 2.5D depth) */}
        {!parallaxDisabled && (
          <div
            className="absolute inset-[-2.5%] will-change-transform"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 46%, black 60%, black 100%)',
              maskImage:
                'linear-gradient(to bottom, transparent 46%, black 60%, black 100%)',
              transform:
                'translate3d(calc(var(--px) * -13px), calc(var(--py) * -5px), 0) scale(1.03)',
            }}
          >
            <img
              src="/assets/art/ncity-hero-1600.jpg"
              srcSet="/assets/art/ncity-hero-800.jpg 800w, /assets/art/ncity-hero-1600.jpg 1600w"
              sizes="100vw"
              alt=""
              width={1600}
              height={900}
              decoding="async"
              className="h-full w-full object-cover object-center"
              style={{ filter: skyImageFilter }}
            />
          </div>
        )}

        {/* Layer 3: Masked Foreground Painted Palm Corners (deeper parallax using original artwork) */}
        {!parallaxDisabled && (
          <div
            className="absolute inset-[-3%] will-change-transform"
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse 34% 38% at 6% 94%, black 25%, transparent 72%), radial-gradient(ellipse 30% 42% at 96% 86%, black 20%, transparent 72%)',
              maskImage:
                'radial-gradient(ellipse 34% 38% at 6% 94%, black 25%, transparent 72%), radial-gradient(ellipse 30% 42% at 96% 86%, black 20%, transparent 72%)',
              transform:
                'translate3d(calc(var(--px) * -22px), calc(var(--py) * -8px), 0) scale(1.04)',
            }}
          >
            <img
              src="/assets/art/ncity-hero-1600.jpg"
              srcSet="/assets/art/ncity-hero-800.jpg 800w, /assets/art/ncity-hero-1600.jpg 1600w"
              sizes="100vw"
              alt=""
              width={1600}
              height={900}
              decoding="async"
              className="h-full w-full object-cover object-center"
              style={{ filter: skyImageFilter }}
            />
          </div>
        )}
      </div>

      {/* Atmospheric Environmental Motion Layer (Clouds, Sunset Lighting, Ocean Reflections) */}
      <div ref={atmosRef} className="absolute inset-0">
        {/* Soft Drifting Cloud Veil across Upper Sky */}
        {!parallaxDisabled && (
          <div
            className="hero-cloud-veil absolute inset-x-[-8%] top-[4%] h-[34%] opacity-25"
            style={{
              background:
                'radial-gradient(ellipse 45% 40% at 30% 45%, rgba(255,224,185,0.38), transparent 72%), radial-gradient(ellipse 38% 35% at 72% 35%, rgba(255,140,180,0.28), transparent 70%)',
            }}
          />
        )}

        {/* Warm Horizon Sunset Atmospheric Glow */}
        <div
          className={parallaxDisabled ? 'absolute inset-0 opacity-45' : 'hero-sun-pulse absolute inset-0'}
          style={{
            background:
              theme === 'midnight'
                ? 'radial-gradient(circle 420px at 78% 42%, rgba(80,227,209,0.14), transparent 70%)'
                : 'radial-gradient(circle 480px at 14% 55%, rgba(255,172,96,0.34), rgba(255,114,182,0.12) 48%, transparent 74%)',
          }}
        />

        {/* Subtle Ocean Sunlight Reflections */}
        {!parallaxDisabled && (
          <div className="absolute bottom-[14%] left-[4%] h-[20%] w-[46%]">
            <div
              className="hero-ocean-glint h-1.5 w-[72%] rounded-full"
              style={{
                background:
                  theme === 'midnight'
                    ? 'linear-gradient(90deg, transparent, rgba(80,227,209,0.4), transparent)'
                    : 'linear-gradient(90deg, transparent, rgba(255,225,175,0.65), rgba(255,114,182,0.45), transparent)',
              }}
            />
            <div
              className="hero-ocean-glint mt-4 ml-10 h-1 w-[54%] rounded-full"
              style={{
                animationDelay: '-2.6s',
                background:
                  theme === 'midnight'
                    ? 'linear-gradient(90deg, transparent, rgba(80,227,209,0.3), transparent)'
                    : 'linear-gradient(90deg, transparent, rgba(255,172,96,0.55), transparent)',
              }}
            />
            <div
              className="hero-ocean-glint mt-5 ml-4 h-1 w-[40%] rounded-full"
              style={{
                animationDelay: '-4.2s',
                background:
                  'linear-gradient(90deg, transparent, rgba(255,244,230,0.45), transparent)',
              }}
            />
          </div>
        )}
      </div>

      {/* Atmospheric Theme Grading */}
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{ background: themeTint }}
      />

      {/* Localized Left-Side Contrast Gradient behind Typography & Introduction Only */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(102deg, rgba(16,11,26,0.86) 0%, rgba(16,11,26,0.62) 38%, rgba(16,11,26,0.18) 64%, rgba(16,11,26,0) 84%)',
        }}
      />

      {/* Subtle Bottom Horizon Fade into Map Section */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#151020] to-transparent" />
    </div>
  )
}
