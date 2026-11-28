import React, { memo, useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Compass,
  Copy,
  Eye,
  EyeOff,
  Mail,
  Send,
} from 'lucide-react'
import { BRAND, PERSONAL_INFO } from '../data/portfolioData'
import { useAppCore } from '../context/AppContext'

export const ContactSection: React.FC = memo(() => {
  const { privacy, setPrivacy, navigateToSection } = useAppCore()
  const [copied, setCopied] = useState(false)
  const sectionRef = useRef<HTMLElement | null>(null)
  const [offscreenPaused, setOffscreenPaused] = useState(true)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setOffscreenPaused(!entry.isIntersecting),
      { threshold: 0.02 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Allow build-time exclusion of email via VITE_HIDE_EMAIL=true before public deployment
  const buildTimeRedacted = import.meta.env.VITE_HIDE_EMAIL === 'true'
  const emailHidden = buildTimeRedacted || privacy.hideEmail

  const handleCopyEmail = async () => {
    if (emailHidden) return
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.links.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <section
      ref={sectionRef}
      data-paused={offscreenPaused ? 'true' : 'false'}
      id="section-contact"
      aria-labelledby="heading-contact"
      className="perf-section scroll-mt-20 bg-gradient-to-b from-[#151020]/28 to-[#0d0916]/68 py-20 lg:py-28"
    >
      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.26em] text-[#FF72B6] uppercase">
              COASTAL COMMUNICATION STATION · CONTACT
            </p>
            <h2
              id="heading-contact"
              className="mt-1 font-display text-4xl tracking-wide text-[#FFF4E6] sm:text-6xl"
            >
              CONNECT WITH NITISH
            </h2>
          </div>

          <button
            type="button"
            onClick={() => navigateToSection('city-map')}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#d5c7df] hover:text-[#50E3D1]"
          >
            <Compass className="h-3.5 w-3.5 text-[#50E3D1]" />
            Return to City
          </button>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Illustrated Coastal Communication Station with Subtle Signal Waves */}
          <div className="relative overflow-hidden rounded-3xl bg-[#151020] ring-1 ring-white/12 shadow-2xl lg:col-span-6">
            <img
              src="/assets/art/coastal-comms.jpg"
              alt="N-City Coastal Communication Station overlooking the bay at sunset"
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[14%] left-[37%] h-14 w-14 rounded-full border border-[#50E3D1]/60 animate-signal"
            />
          </div>

          {/* Direct Channels */}
          <div className="space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm leading-relaxed text-[#d5c7df]">
                Open to software development collaborations, AI/ML research projects, and startup conversations.
              </p>

              {!buildTimeRedacted && (
                <button
                  type="button"
                  onClick={() => setPrivacy((p) => ({ ...p, hideEmail: !p.hideEmail }))}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/5 px-3 py-2 text-xs font-semibold text-[#FFF4E6] ring-1 ring-white/12 hover:ring-[#FFAC60]"
                >
                  {emailHidden ? (
                    <>
                      <Eye className="h-3.5 w-3.5 text-[#50E3D1]" />
                      Reveal Email
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-3.5 w-3.5 text-[#FFAC60]" />
                      Hide Email
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={PERSONAL_INFO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                data-vl-contact="true"
                data-vl-accent="#50E3D1"
                className="flex items-center justify-between rounded-2xl bg-[#1b142d] p-4 ring-1 ring-white/10 transition hover:ring-[#50E3D1]"
              >
                <div>
                  <div className="text-[11px] font-bold tracking-widest text-[#50E3D1] uppercase">
                    GitHub
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-[#FFF4E6]">
                    @{PERSONAL_INFO.links.githubUsername}
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#50E3D1]" />
              </a>

              <a
                href={PERSONAL_INFO.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-vl-contact="true"
                data-vl-accent="#FF72B6"
                className="flex items-center justify-between rounded-2xl bg-[#1b142d] p-4 ring-1 ring-white/10 transition hover:ring-[#FF72B6]"
              >
                <div>
                  <div className="text-[11px] font-bold tracking-widest text-[#FF72B6] uppercase">
                    LinkedIn
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-[#FFF4E6]">
                    Nitish Singla
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#FF72B6]" />
              </a>
            </div>

            <div className="rounded-2xl bg-[#1b142d] p-5 ring-1 ring-white/10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-[#FFAC60]" />
                  <div>
                    <div className="text-[11px] font-bold tracking-widest text-[#FFAC60] uppercase">
                      Professional Email
                    </div>
                    <div className="font-mono text-sm text-[#FFF4E6]">
                      {emailHidden
                        ? 'Hidden via privacy configuration'
                        : PERSONAL_INFO.links.email}
                    </div>
                  </div>
                </div>

                {!emailHidden && (
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      data-vl-contact="true"
                      data-vl-accent="#50E3D1"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/5 px-3.5 py-2 text-xs font-bold text-[#FFF4E6] ring-1 ring-white/12 hover:ring-[#50E3D1]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#50E3D1]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Email
                        </>
                      )}
                    </button>
                    <a
                      href={`mailto:${PERSONAL_INFO.links.email}`}
                      data-vl-contact="true"
                      data-vl-accent="#FFAC60"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FF72B6] to-[#FFAC60] px-4 py-2 text-xs font-extrabold text-[#151020]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Send Email
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Cinematic Closing Statement */}
        <div className="mt-20 border-t border-white/10 pt-12 text-center">
          <p className="font-display text-3xl tracking-wider text-[#FFF4E6] sm:text-5xl">
            {BRAND.secondaryTagline.toUpperCase()}
          </p>
          <p className="mt-2 text-xs font-bold tracking-[0.28em] text-[#50E3D1] uppercase">
            {BRAND.primaryTagline}
          </p>
        </div>
      </div>
    </section>
  )
})
