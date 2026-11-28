import React, { useEffect, useRef } from 'react'
import { useApp } from '../context/AppContext'

interface TropicalBackdropProps {
  compact?: boolean
  interactiveParallax?: boolean
}

export const TropicalBackdrop: React.FC<TropicalBackdropProps> = ({
  compact = false,
  interactiveParallax = true,
}) => {
  const { theme, resolvedQuality, reduceMotion } = useApp()
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const skylineRef = useRef<HTMLDivElement | null>(null)
  const palmsRef = useRef<HTMLDivElement | null>(null)

  // Subtle GPU-only mouse parallax on capable desktop devices
  useEffect(() => {
    if (!interactiveParallax || reduceMotion || resolvedQuality === 'lite') return
    if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) return

    let raf = 0
    let targetX = 0
    let targetY = 0
    let curX = 0
    let curY = 0

    const onMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2
      targetY = (e.clientY / window.innerHeight - 0.5) * 2
    }

    const tick = () => {
      curX += (targetX - curX) * 0.06
      curY += (targetY - curY) * 0.06
      if (skylineRef.current) {
        skylineRef.current.style.transform = `translate3d(${-curX * 10}px, ${-curY * 5}px, 0)`
      }
      if (palmsRef.current) {
        palmsRef.current.style.transform = `translate3d(${-curX * 18}px, ${-curY * 7}px, 0)`
      }
      raf = window.requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    raf = window.requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.cancelAnimationFrame(raf)
    }
  }, [interactiveParallax, reduceMotion, resolvedQuality])

  // Lightweight atmospheric particle canvas (pauses off-screen and on hidden tab)
  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container || reduceMotion || resolvedQuality === 'lite') return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const count = resolvedQuality === 'ultra' ? 36 : 18
    let width = container.clientWidth
    let height = container.clientHeight
    const dpr = Math.min(window.devicePixelRatio || 1, resolvedQuality === 'ultra' ? 2 : 1.5)

    const resize = () => {
      width = container.clientWidth
      height = container.clientHeight
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.72,
      r: 0.9 + (i % 3) * 0.65,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.08 - Math.random() * 0.16,
      alpha: 0.25 + Math.random() * 0.45,
      hue: i % 2 === 0 ? '#50E3D1' : theme === 'sunrise' ? '#FFAC60' : '#FF72B6',
    }))

    let isVisible = true
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
      },
      { threshold: 0.05 },
    )
    observer.observe(container)

    let rafId = 0
    const render = () => {
      if (isVisible && !document.hidden) {
        ctx.clearRect(0, 0, width, height)
        for (const p of particles) {
          p.x += p.vx
          p.y += p.vy
          if (p.y < -10) {
            p.y = height * 0.74
            p.x = Math.random() * width
          }
          if (p.x < -10) p.x = width + 10
          if (p.x > width + 10) p.x = -10

          ctx.globalAlpha = p.alpha
          ctx.fillStyle = p.hue
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.globalAlpha = 1
      }
      rafId = window.requestAnimationFrame(render)
    }

    window.addEventListener('resize', resize, { passive: true })
    rafId = window.requestAnimationFrame(render)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', resize)
      window.cancelAnimationFrame(rafId)
    }
  }, [theme, resolvedQuality, reduceMotion])

  const sunTopClass =
    theme === 'sunrise' ? 'top-[22%]' : theme === 'sunset' ? 'top-[32%]' : 'top-[14%]'

  const windowGlowColor =
    theme === 'midnight' ? '#50E3D1' : theme === 'sunrise' ? '#FFAC60' : '#FF72B6'

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${compact ? 'opacity-90' : ''}`}
      style={{
        background: `linear-gradient(180deg, var(--sky-top) 0%, var(--sky-mid) 46%, var(--sky-horizon) 78%, var(--sky-glow) 100%)`,
        transition: 'background 0.8s ease',
      }}
    >
      {/* Celestial Orb (Sun / Moon) */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 transition-all duration-1000 ease-out ${sunTopClass}`}
        style={{
          width: compact ? '180px' : 'min(340px, 44vw)',
          height: compact ? '180px' : 'min(340px, 44vw)',
          borderRadius: '9999px',
          background:
            theme === 'midnight'
              ? 'radial-gradient(circle at 35% 35%, #ffffff 0%, #c9f7ff 45%, rgba(80,227,209,0.22) 72%, transparent 100%)'
              : 'radial-gradient(circle, var(--sun-core) 0%, var(--sun-rim) 58%, transparent 78%)',
          boxShadow:
            theme === 'midnight'
              ? '0 0 80px rgba(80,227,209,0.25)'
              : '0 0 120px rgba(255,172,96,0.45)',
          opacity: theme === 'midnight' ? 0.8 : 0.92,
        }}
      />

      {/* Starfield in Midnight Mode */}
      {theme === 'midnight' && (
        <div
          className="absolute inset-0 opacity-70 transition-opacity duration-700"
          style={{
            backgroundImage:
              'radial-gradient(1.5px 1.5px at 12% 18%, #FFF4E6 99%, transparent), radial-gradient(1px 1px at 28% 12%, #50E3D1 99%, transparent), radial-gradient(1.5px 1.5px at 46% 24%, #FFF4E6 99%, transparent), radial-gradient(1px 1px at 67% 14%, #FF72B6 99%, transparent), radial-gradient(1.5px 1.5px at 84% 21%, #FFF4E6 99%, transparent), radial-gradient(1px 1px at 91% 9%, #50E3D1 99%, transparent)',
          }}
        />
      )}

      {/* Drifting Clouds */}
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="animate-cloud absolute top-[6%] left-[-5%] w-[110%] opacity-35"
      >
        <path
          d="M120 120 Q180 75 260 110 Q320 82 390 118 Q440 124 460 142 L95 142 Q90 124 120 120Z"
          fill="var(--warm-ivory)"
          fillOpacity="0.22"
        />
        <path
          d="M840 90 Q910 42 995 80 Q1065 55 1140 92 Q1190 98 1210 118 L810 118 Q806 96 840 90Z"
          fill="var(--warm-ivory)"
          fillOpacity="0.18"
        />
        <path
          d="M460 190 Q535 150 610 182 Q670 162 725 192 L435 196 Z"
          fill="var(--accent-warm)"
          fillOpacity="0.14"
        />
      </svg>

      {/* Atmospheric Particles Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Distant Mountain / Coastal Ridge + N-CITY Skyline Silhouette */}
      <div
        ref={skylineRef}
        className="absolute inset-x-0 bottom-[18%] h-[42%] transition-transform duration-300 ease-out"
      >
        <svg
          viewBox="0 0 1440 360"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          {/* Back skyline haze */}
          <path
            d="M0 360 L0 265 L65 265 L65 215 L110 215 L110 245 L175 245 L175 180 L230 180 L230 235 L310 235 L310 160 L365 160 L365 220 L435 220 L435 135 L490 135 L490 210 L560 210 L560 170 L625 170 L625 240 L710 240 L710 148 L770 148 L770 205 L840 205 L840 120 L905 120 L905 198 L980 198 L980 165 L1050 165 L1050 225 L1130 225 L1130 150 L1195 150 L1195 210 L1275 210 L1275 185 L1340 185 L1340 235 L1440 235 L1440 360 Z"
            fill="#1f1636"
            fillOpacity="0.72"
          />
          {/* Foreground architectural towers */}
          <path
            d="M0 360 L0 290 L85 290 L85 230 L145 230 L145 275 L210 275 L210 205 L270 205 L270 268 L345 268 L345 190 L410 190 L410 250 L495 250 L495 165 L555 165 L555 260 L645 260 L645 195 L700 195 L700 268 L790 268 L790 155 L855 155 L855 245 L930 245 L930 180 L1005 180 L1005 265 L1085 265 L1085 205 L1155 205 L1155 275 L1235 275 L1235 195 L1310 195 L1310 268 L1380 268 L1380 235 L1440 235 L1440 360 Z"
            fill="#151020"
          />
          {/* Illuminated neon skyscraper strips & windows */}
          <rect x="218" y="212" width="44" height="4" fill={windowGlowColor} fillOpacity="0.85" />
          <rect x="353" y="198" width="48" height="4" fill="#50E3D1" fillOpacity="0.8" />
          <rect x="504" y="172" width="42" height="5" fill="#FF72B6" fillOpacity="0.9" />
          <rect x="798" y="164" width="48" height="4" fill="#FFAC60" fillOpacity="0.9" />
          <rect x="938" y="188" width="58" height="4" fill="#50E3D1" fillOpacity="0.85" />
          <rect x="1244" y="202" width="56" height="4" fill="#FF72B6" fillOpacity="0.85" />
          {/* Tower beacon */}
          <line x1="827" y1="120" x2="827" y2="155" stroke="#50E3D1" strokeWidth="2" />
          <circle cx="827" cy="118" r="4" fill="#FF72B6" />
        </svg>
      </div>

      {/* Reflective Ocean Surface */}
      <div
        className="absolute inset-x-0 bottom-0 h-[20%]"
        style={{
          background:
            theme === 'midnight'
              ? 'linear-gradient(180deg, #1b173a 0%, #0e0a1a 100%)'
              : 'linear-gradient(180deg, rgba(80,227,209,0.22) 0%, #1d1534 45%, #151020 100%)',
        }}
      >
        <div
          className="animate-shimmer mx-auto mt-2 h-1.5 w-[45%] rounded-full"
          style={{
            background:
              theme === 'midnight'
                ? 'linear-gradient(90deg, transparent, rgba(80,227,209,0.55), transparent)'
                : 'linear-gradient(90deg, transparent, rgba(255,172,96,0.75), rgba(255,114,182,0.75), transparent)',
          }}
        />
        <div
          className="animate-shimmer mx-auto mt-3 h-1 w-[30%] rounded-full"
          style={{
            animationDelay: '1.2s',
            background:
              'linear-gradient(90deg, transparent, rgba(255,244,230,0.45), transparent)',
          }}
        />
        {/* Coastal Boulevard Strip */}
        <div className="absolute inset-x-0 bottom-0 h-5 border-t border-white/10 bg-[#120d1c]" />
      </div>

      {/* Foreground Swaying Tropical Palms */}
      <div ref={palmsRef} className="absolute inset-0">
        {/* Left Palm Silhouette */}
        <svg
          viewBox="0 0 260 360"
          className="animate-palm absolute bottom-0 -left-10 h-[44%] w-auto opacity-95 md:left-0"
        >
          <path
            d="M70 360 Q85 240 120 130 L132 132 Q102 240 92 360 Z"
            fill="#0d0916"
          />
          <g fill="#0d0916">
            <path d="M126 132 Q65 95 16 122 Q68 118 122 140 Z" />
            <path d="M126 130 Q75 62 32 58 Q85 84 124 134 Z" />
            <path d="M128 128 Q125 58 108 18 Q138 66 132 128 Z" />
            <path d="M130 130 Q182 72 232 82 Q180 96 132 134 Z" />
            <path d="M130 135 Q195 122 246 156 Q188 142 128 140 Z" />
          </g>
        </svg>

        {/* Right Palm Silhouette */}
        <svg
          viewBox="0 0 260 360"
          className="animate-palm absolute -right-10 bottom-0 h-[40%] w-auto opacity-95 md:right-0"
          style={{ animationDelay: '-2.5s' }}
        >
          <path
            d="M190 360 Q175 245 140 138 L128 140 Q158 245 168 360 Z"
            fill="#0d0916"
          />
          <g fill="#0d0916">
            <path d="M134 140 Q195 102 244 130 Q192 124 138 146 Z" />
            <path d="M134 138 Q185 70 228 66 Q175 92 136 142 Z" />
            <path d="M132 136 Q135 66 152 26 Q122 74 128 136 Z" />
            <path d="M130 138 Q78 80 28 90 Q80 104 128 142 Z" />
            <path d="M130 142 Q65 130 14 164 Q72 150 132 148 Z" />
          </g>
        </svg>
      </div>
    </div>
  )
}
