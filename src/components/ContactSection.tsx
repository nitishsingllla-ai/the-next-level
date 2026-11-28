import React, { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Compass,
  Copy,
  Eye,
  EyeOff,
  Mail,
  Radio,
  Send,
} from 'lucide-react'
import { BRAND, PERSONAL_INFO } from '../data/portfolioData'
import { useApp } from '../context/AppContext'

export const ContactSection: React.FC = () => {
  const { privacy, setPrivacy, navigateToSection } = useApp()
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    if (privacy.hideEmail) return
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback ignored if clipboard blocked
    }
  }

  return (
    <section
      id="section-contact"
      aria-labelledby="heading-contact"
      className="relative bg-gradient-to-b from-[#1b142d] to-[#120d1d] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.26em] text-[#FF72B6] uppercase">
              LOCATION 06 · COMMUNICATION TOWER · 1.0 MARK
            </p>
            <h2
              id="heading-contact"
              className="mt-1 font-display text-4xl tracking-wide text-[#FFF4E6] sm:text-6xl"
            >
              CONTACT &amp; CONNECT
            </h2>
          </div>

          <button
            type="button"
            onClick={() => navigateToSection('city-map')}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-[#FFF4E6] hover:border-[#50E3D1]"
          >
            <Compass className="h-3.5 w-3.5 text-[#50E3D1]" />
            Return to City
          </button>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Original Communication Tower Illustration */}
          <div className="relative overflow-hidden rounded-3xl border border-[#FF72B6]/35 bg-[#151020] p-6 lg:col-span-5">
            <svg
              viewBox="0 0 360 300"
              className="mx-auto w-full max-w-sm"
              role="img"
              aria-label="N-City Communication Tower transmitting coastal signals"
            >
              <defs>
                <linearGradient id="tower-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#50E3D1" />
                  <stop offset="100%" stopColor="#FF72B6" />
                </linearGradient>
              </defs>
              {/* Signal Rings */}
              <circle cx="180" cy="64" r="24" fill="none" stroke="#50E3D1" strokeOpacity="0.45" />
              <circle cx="180" cy="64" r="46" fill="none" stroke="#FF72B6" strokeOpacity="0.3" />
              <circle cx="180" cy="64" r="70" fill="none" stroke="#FFAC60" strokeOpacity="0.2" />

              {/* Tower Lattice */}
              <line x1="180" y1="64" x2="132" y2="270" stroke="url(#tower-grad)" strokeWidth="4" />
              <line x1="180" y1="64" x2="228" y2="270" stroke="url(#tower-grad)" strokeWidth="4" />
              <line x1="180" y1="64" x2="180" y2="270" stroke="#FFF4E6" strokeOpacity="0.35" strokeWidth="2" />
              <line x1="160" y1="145" x2="200" y2="145" stroke="#50E3D1" strokeWidth="2.5" />
              <line x1="147" y1="205" x2="213" y2="205" stroke="#FF72B6" strokeWidth="2.5" />

              {/* Beacon */}
              <circle cx="180" cy="64" r="7" fill="#50E3D1" />
              <rect x="90" y="270" width="180" height="12" rx="4" fill="#252044" />
            </svg>

            <div className="mt-2 text-center">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.22em] text-[#50E3D1] uppercase">
                <Radio className="h-3.5 w-3.5" />
                N-CITY BROADCAST ONLINE
              </p>
              <p className="mt-1 text-xs text-[#d5c7df]">{BRAND.secondaryTagline}</p>
            </div>
          </div>

          {/* Direct Genuine Links & Configurable Privacy Controls */}
          <div className="space-y-4 lg:col-span-7">
            <div className="rounded-3xl border border-white/12 bg-[#1e1736]/85 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-display text-2xl tracking-wide text-[#FFF4E6]">
                    DIRECT CHANNELS
                  </h3>
                  <p className="text-xs text-[#d5c7df]">
                    Verified links with configurable privacy toggle for public deployment.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setPrivacy((p) => ({ ...p, hideEmail: !p.hideEmail }))}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#151020] px-3 py-2 text-xs font-semibold text-[#FFF4E6] transition hover:border-[#FFAC60]"
                >
                  {privacy.hideEmail ? (
                    <>
                      <Eye className="h-3.5 w-3.5 text-[#50E3D1]" />
                      Reveal Email
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-3.5 w-3.5 text-[#FFAC60]" />
                      Hide Email (Privacy)
                    </>
                  )}
                </button>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <a
                  href={PERSONAL_INFO.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/15 bg-[#151020]/80 p-4 transition hover:border-[#50E3D1]"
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
                  className="flex items-center justify-between rounded-2xl border border-white/15 bg-[#151020]/80 p-4 transition hover:border-[#FF72B6]"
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

              {/* Email Action Row */}
              <div className="mt-4 rounded-2xl border border-white/15 bg-[#151020]/80 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-[#FFAC60]" />
                    <div>
                      <div className="text-[11px] font-bold tracking-widest text-[#FFAC60] uppercase">
                        Professional Email
                      </div>
                      <div className="font-mono text-sm text-[#FFF4E6]">
                        {privacy.hideEmail
                          ? 'Hidden via privacy setting (toggle above to reveal)'
                          : PERSONAL_INFO.links.email}
                      </div>
                    </div>
                  </div>

                  {!privacy.hideEmail && (
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-[#FFF4E6] transition hover:border-[#50E3D1]"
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
        </div>
      </div>
    </section>
  )
}
