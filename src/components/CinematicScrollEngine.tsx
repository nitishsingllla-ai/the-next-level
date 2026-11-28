import React, { memo, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PERSONAL_PROJECTS, type PersonalProject } from '../data/portfolioData'
import { useAppCore } from '../context/AppContext'
import {
  getEngineProjectWorld,
  registerScrollEngineRoot,
  setEngineChapter,
  subscribeEngineProjectWorld,
} from '../motion/scrollEngineStore'

gsap.registerPlugin(ScrollTrigger)

interface ChapterConfig {
  id: string
  triggerSelector: string
  src: string
  tint: string
}

// Balanced luminous color grading per district — preserves rich art instead of dark wash
const CHAPTERS: ChapterConfig[] = [
  {
    id: 'coastline',
    triggerSelector: '#hero-section',
    src: '/assets/art/ncity-hero-1600.jpg',
    tint: 'linear-gradient(180deg, rgba(21,16,32,0.06) 0%, rgba(21,16,32,0.42) 100%)',
  },
  {
    id: 'boulevard',
    triggerSelector: '#section-about',
    src: '/assets/art/ncity-boulevard.jpg',
    tint: 'linear-gradient(180deg, rgba(28,16,38,0.22) 0%, rgba(18,12,28,0.52) 100%)',
  },
  {
    id: 'garage',
    triggerSelector: '#section-skills',
    src: '/assets/art/tech-garage.jpg',
    tint: 'linear-gradient(180deg, rgba(16,18,40,0.26) 0%, rgba(18,12,30,0.54) 100%)',
  },
  {
    id: 'mission',
    triggerSelector: '#section-contributions',
    src: '/assets/art/mission-hq.jpg',
    tint: 'linear-gradient(180deg, rgba(14,18,38,0.28) 0%, rgba(16,12,28,0.56) 100%)',
  },
  {
    id: 'projects',
    triggerSelector: '#section-projects',
    src: '/assets/art/ncity-hero-1600.jpg',
    tint: 'linear-gradient(180deg, rgba(18,14,34,0.24) 0%, rgba(15,11,26,0.54) 100%)',
  },
  {
    id: 'university',
    triggerSelector: '#section-education',
    src: '/assets/art/university-campus.jpg',
    tint: 'linear-gradient(180deg, rgba(34,20,24,0.20) 0%, rgba(16,12,28,0.54) 100%)',
  },
  {
    id: 'midnight',
    triggerSelector: '#section-contact',
    src: '/assets/art/coastal-comms.jpg',
    tint: 'linear-gradient(180deg, rgba(10,8,24,0.28) 0%, rgba(7,5,16,0.68) 100%)',
  },
]

const PROJECT_BG_MAP: Record<PersonalProject['id'], string> = Object.fromEntries(
  PERSONAL_PROJECTS.map((p) => [p.id, p.artworkUrl]),
) as Record<PersonalProject['id'], string>

export const CinematicScrollEngine: React.FC = memo(() => {
  const { resolvedQuality, reduceMotion, pauseBackground, introActive } = useAppCore()
  const rootRef = useRef<HTMLDivElement | null>(null)
  const plateRefs = useRef<Array<HTMLDivElement | null>>([])
  const tintRefs = useRef<Array<HTMLDivElement | null>>([])
  const starsRef = useRef<HTMLDivElement | null>(null)
  const cloudsRef = useRef<HTMLDivElement | null>(null)

  const [projectWorldId, setProjectWorldId] = useState<PersonalProject['id']>(() =>
    getEngineProjectWorld(),
  )
  // Windowed mount: current + adjacent chapter images only (protects initial LCP & memory)
  const [activeIdx, setActiveIdx] = useState<number>(0)

  useEffect(() => {
    registerScrollEngineRoot(rootRef.current)
    const unsub = subscribeEngineProjectWorld((id) => setProjectWorldId(id))
    return () => {
      registerScrollEngineRoot(null)
      unsub()
    }
  }, [])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const plates = plateRefs.current
    const tints = tintRefs.current
    const isLite = reduceMotion || resolvedQuality === 'lite'
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

    plates.forEach((p, idx) => {
      if (!p) return
      gsap.set(p, {
        opacity: idx === 0 ? 1 : 0,
        scale: 1,
        yPercent: 0,
        clipPath: idx === 0 ? 'inset(0% 0% 0% 0%)' : 'inset(6% 0% 0% 0%)',
      })
    })
    tints.forEach((t, idx) => {
      if (!t) return
      gsap.set(t, { opacity: idx === 0 ? 1 : 0 })
    })
    if (starsRef.current) gsap.set(starsRef.current, { opacity: 0 })

    const ctx = gsap.context(() => {
      // Chapter visibility tracker
      CHAPTERS.forEach((chapter, idx) => {
        const triggerEl = document.querySelector(chapter.triggerSelector)
        if (!triggerEl) return
        ScrollTrigger.create({
          trigger: triggerEl,
          start: 'top 70%',
          end: 'bottom 30%',
          onEnter: () => {
            setActiveIdx(idx)
            setEngineChapter(idx)
          },
          onEnterBack: () => {
            setActiveIdx(idx)
            setEngineChapter(idx)
          },
        })
      })

      // Architectural Portal & Depth Transitions between districts
      CHAPTERS.forEach((chapter, idx) => {
        if (idx === 0) return
        const triggerEl = document.querySelector(chapter.triggerSelector)
        const prevPlate = plates[idx - 1]
        const nextPlate = plates[idx]
        const prevTint = tints[idx - 1]
        const nextTint = tints[idx]
        if (!triggerEl || !nextPlate || !prevPlate) return

        if (isLite) {
          ScrollTrigger.create({
            trigger: triggerEl,
            start: 'top 55%',
            end: 'bottom 45%',
            onEnter: () => {
              gsap.to(nextPlate, { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.25, overwrite: true })
              gsap.to(prevPlate, { opacity: 0, duration: 0.25, overwrite: true })
              if (nextTint && prevTint) {
                gsap.to(nextTint, { opacity: 1, duration: 0.25, overwrite: true })
                gsap.to(prevTint, { opacity: 0, duration: 0.25, overwrite: true })
              }
            },
            onLeaveBack: () => {
              gsap.to(prevPlate, { opacity: 1, duration: 0.25, overwrite: true })
              gsap.to(nextPlate, { opacity: 0, duration: 0.25, overwrite: true })
              if (nextTint && prevTint) {
                gsap.to(prevTint, { opacity: 1, duration: 0.25, overwrite: true })
                gsap.to(nextTint, { opacity: 0, duration: 0.25, overwrite: true })
              }
            },
          })
          return
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: triggerEl,
            start: 'top 88%',
            end: 'top 18%',
            scrub: 0.25,
          },
        })

        tl.fromTo(
          nextPlate,
          {
            opacity: 0,
            scale: isMobile ? 1 : 1.055,
            yPercent: isMobile ? 0 : 1.6,
            clipPath: isMobile ? 'inset(0% 0% 0% 0%)' : 'inset(7% 0% 0% 0%)',
          },
          {
            opacity: 1,
            scale: 1,
            yPercent: 0,
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
          },
          0,
        ).to(
          prevPlate,
          { opacity: 0, scale: isMobile ? 1 : 0.985, yPercent: isMobile ? 0 : -1.5, ease: 'none' },
          0,
        )

        if (nextTint && prevTint) {
          tl.to(nextTint, { opacity: 1, ease: 'none' }, 0).to(
            prevTint,
            { opacity: 0, ease: 'none' },
            0,
          )
        }
      })

      if (!isLite) {
        // Distant Warm Sunlight Cloud Drift across scroll
        if (cloudsRef.current && !isMobile) {
          gsap.fromTo(
            cloudsRef.current,
            { xPercent: -3 },
            {
              xPercent: 3,
              ease: 'none',
              scrollTrigger: {
                trigger: '#main-content',
                start: 'top top',
                end: 'bottom bottom',
                scrub: 0.35,
              },
            },
          )
        }

        // Midnight Finale Starfield reveal on Contact approach
        const contactEl = document.querySelector('#section-contact')
        if (contactEl && starsRef.current) {
          gsap.fromTo(
            starsRef.current,
            { opacity: 0 },
            {
              opacity: 0.9,
              ease: 'none',
              scrollTrigger: {
                trigger: contactEl,
                start: 'top 80%',
                end: 'top 25%',
                scrub: 0.25,
              },
            },
          )
        }
      }
    }, root)

    return () => {
      ctx.revert()
    }
  }, [resolvedQuality, reduceMotion])

  const projectImageSrc = PROJECT_BG_MAP[projectWorldId] || '/assets/art/ncity-hero-1600.jpg'

  return (
    <div
      ref={rootRef}
      data-paused={pauseBackground || reduceMotion ? 'true' : 'false'}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#151020] select-none"
    >
      {/* Luminous District Art Plates (windowed mount for current + adjacent chapters) */}
      {CHAPTERS.map((chapter, idx) => {
        const isCoastline = idx === 0
        const withinWindow = !introActive && Math.abs(idx - activeIdx) <= 1
        const src = chapter.id === 'projects' ? projectImageSrc : chapter.src
        return (
          <div
            key={chapter.id}
            ref={(el) => {
              plateRefs.current[idx] = el
            }}
            className="absolute inset-0 will-change-transform"
          >
            {!isCoastline && withinWindow && (
              <img
                src={src}
                alt=""
                decoding="async"
                className="h-full w-full object-cover object-center opacity-88"
              />
            )}
          </div>
        )
      })}

      {/* Atmospheric Scroll-Controlled Color Grading */}
      {CHAPTERS.map((chapter, idx) => (
        <div
          key={`tint-${chapter.id}`}
          ref={(el) => {
            tintRefs.current[idx] = el
          }}
          className="absolute inset-0"
          style={{ background: chapter.tint }}
        />
      ))}

      {/* Soft Upper-Sky Atmospheric Warmth (respects Pause Background) */}
      <div
        ref={cloudsRef}
        className="hero-cloud-veil absolute inset-x-[-10%] top-0 h-[38%] opacity-25 mix-blend-screen"
        style={{
          background:
            'radial-gradient(ellipse 46% 38% at 28% 36%, rgba(255,212,170,0.32), transparent 72%), radial-gradient(ellipse 42% 36% at 74% 30%, rgba(255,114,182,0.20), transparent 72%)',
        }}
      />

      {/* Crisp Midnight Finale Constellation Field */}
      <div
        ref={starsRef}
        className="absolute inset-0 opacity-0"
        style={{
          backgroundImage:
            'radial-gradient(1.5px 1.5px at 14% 16%, #FFF4E6 99%, transparent), radial-gradient(1px 1px at 31% 11%, #50E3D1 99%, transparent), radial-gradient(1.5px 1.5px at 48% 21%, #FFF4E6 99%, transparent), radial-gradient(1px 1px at 66% 14%, #FF72B6 99%, transparent), radial-gradient(1.5px 1.5px at 82% 24%, #FFF4E6 99%, transparent), radial-gradient(1px 1px at 91% 10%, #50E3D1 99%, transparent)',
        }}
      />

      {/* Subtle Localized Edge Vignette — keeps center bright & text sharp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 55% 42%, rgba(18,13,28,0.08) 0%, rgba(15,10,24,0.44) 100%)',
        }}
      />
    </div>
  )
})
