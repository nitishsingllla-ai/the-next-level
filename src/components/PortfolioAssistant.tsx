import React, { useState } from 'react'
import { Bot, MessageSquare, Send, X } from 'lucide-react'
import {
  CLUB_MEMBERSHIPS,
  PERSONAL_INFO,
  PERSONAL_PROJECTS,
  SAI_REPO,
  SKILLS_DATA,
  VERIFIED_SAI_PRS_SNAPSHOT,
} from '../data/portfolioData'
import { useApp } from '../context/AppContext'

interface ChatMessage {
  role: 'assistant' | 'user'
  text: string
}

const SUGGESTED_QUESTIONS = [
  'Who is Nitish Singla?',
  'What are his skills?',
  'Explain UrbanPulse AI.',
  'What is SpringSage?',
  'What open-source contributions has he made?',
  'What is NEBULA LAB?',
  'Where is he studying?',
]

function answerVerifiedFaq(query: string, hideHometown: boolean): string {
  const q = query.toLowerCase()

  if (q.includes('who is') || q.includes('nitish') || q.includes('about')) {
    const home = hideHometown ? 'India' : PERSONAL_INFO.hometown
    return `Nitish Singla is a first-year B.Tech Computer Science and AI/ML student at ${PERSONAL_INFO.education.institution} (${PERSONAL_INFO.education.period}) from ${home}. His focus combines software engineering, applied AI, and entrepreneurship.`
  }

  if (q.includes('skill') || q.includes('tech') || q.includes('stack')) {
    const names = SKILLS_DATA.map((s) => s.name).join(', ')
    return `Nitish's listed skills across Programming, Development, and Business & Entrepreneurship are: ${names}.`
  }

  if (q.includes('urbanpulse') || q.includes('urban pulse')) {
    const p = PERSONAL_PROJECTS[0]
    return `${p.name} (${p.missionTitle}) is a Smart India Hackathon 2026 concept with Team Rubix (Problem Statement ID: 26124). Verified on the live site: multi-tab Command Center SPA, Google Maps corridors/traffic layer, and interactive UI alerts. Fleet telemetry and edge YOLOv8 detections are simulated visualizations.`
  }

  if (q.includes('springsage') || q.includes('spring')) {
    const p = PERSONAL_PROJECTS[1]
    return `${p.name} (${p.missionTitle}) is an AI/ML-enabled geospatial decision-support explorer for mountain spring recharge zones. The live site runs an interactive Leaflet map with 9 toggleable GIS layers and spring filters using synthetic demonstration records (42 sample springs).`
  }

  if (q.includes('nebula')) {
    const p = PERSONAL_PROJECTS[2]
    return `${p.name} (${p.missionTitle}) is an interactive LLM experimentation playground powered by Groq LPUs. The deployed app supports live token streaming, Temperature/Top-P/Max Token controls, system prompt presets, and real-time TTFT & throughput analytics.`
  }

  if (q.includes('neuralverse') || q.includes('neural')) {
    const p = PERSONAL_PROJECTS[3]
    return `${p.name} (${p.missionTitle}) is an interactive AI education explorer with 5 browser modules: Lexical Tokenizer (BPE/Word/Char), 3D Latent Manifold Observer, Multi-Head Attention Visualizer, Autoregressive Next-Token Lab, and an 8-stage LLM Pipeline.`
  }

  if (q.includes('open-source') || q.includes('open source') || q.includes('s&ai') || q.includes('pr') || q.includes('react')) {
    const openCount = VERIFIED_SAI_PRS_SNAPSHOT.filter((p) => p.state === 'open').length
    const closedCount = VERIFIED_SAI_PRS_SNAPSHOT.filter((p) => p.state === 'closed' && !p.merged).length
    return `In ${SAI_REPO.fullName}, GitHub author query (author:${SAI_REPO.author}) verifies ${VERIFIED_SAI_PRS_SNAPSHOT.length} pull requests: ${openCount} Open (ACTIVE MISSION), ${closedCount} Closed-Not-Merged, and 0 Merged, covering React Days 2, 3, 10, 14, 19, 21, 26, and 30.`
  }

  if (q.includes('study') || q.includes('college') || q.includes('education') || q.includes('club')) {
    const clubs = CLUB_MEMBERSHIPS.map((c) => c.name).join(', ')
    return `Nitish is pursuing ${PERSONAL_INFO.education.degree} at ${PERSONAL_INFO.education.institution} (${PERSONAL_INFO.education.period}). He is a member of ${clubs}.`
  }

  return 'I am NEXUS AI, a local verified FAQ assistant strictly grounded in Nitish Singla’s centralized portfolio data. Ask about Nitish, his skills, S&AI 30-Days-Of-React PRs, UrbanPulse AI, SpringSage, NEBULA LAB, NEURALVERSE, or his education.'
}

export const PortfolioAssistant: React.FC = () => {
  const { assistantOpen, setAssistantOpen, privacy } = useApp()
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: 'Hello! I am NEXUS AI — a Local Verified Portfolio FAQ Assistant (no external AI keys or invented claims). Ask any question about Nitish Singla’s verified projects, skills, or S&AI contributions.',
    },
  ])

  const sendQuestion = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return
    const reply = answerVerifiedFaq(trimmed, privacy.hideHometown)
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'assistant', text: reply },
    ])
    setInput('')
  }

  return (
    <>
      {!assistantOpen && (
        <button
          type="button"
          onClick={() => setAssistantOpen(true)}
          className="fixed right-4 bottom-4 z-30 inline-flex items-center gap-2 rounded-2xl border border-[#50E3D1]/50 bg-[#151020]/95 px-4 py-2.5 text-xs font-extrabold tracking-wider text-[#50E3D1] shadow-xl backdrop-blur-md transition hover:scale-105"
        >
          <Bot className="h-4 w-4" />
          NEXUS FAQ
        </button>
      )}

      {assistantOpen && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="NEXUS AI Local Portfolio FAQ Assistant"
          className="fixed right-4 bottom-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-[#50E3D1]/40 bg-[#151020]/98 shadow-2xl backdrop-blur-lg"
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-[#1e1736] px-4 py-3">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-[#50E3D1]" />
              <div>
                <div className="text-xs font-extrabold tracking-wider text-[#FFF4E6]">
                  NEXUS AI
                </div>
                <div className="text-[10px] text-[#50E3D1]">
                  Local Portfolio FAQ Assistant (Verified Data)
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAssistantOpen(false)}
              className="rounded-lg p-1 text-[#d5c7df] hover:text-[#FF72B6]"
              aria-label="Close NEXUS FAQ Assistant"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-72 space-y-2.5 overflow-y-auto p-4 text-xs">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                  m.role === 'user'
                    ? 'ml-8 bg-[#FF72B6]/20 text-[#FFF4E6]'
                    : 'mr-6 border border-white/10 bg-[#1e1736] text-[#d5c7df]'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          {/* Quick Chips */}
          <div className="flex flex-wrap gap-1.5 border-t border-white/10 px-3 py-2">
            {SUGGESTED_QUESTIONS.slice(0, 4).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendQuestion(q)}
                className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-semibold text-[#FFF4E6] hover:border-[#50E3D1]"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              sendQuestion(input)
            }}
            className="flex items-center gap-2 border-t border-white/10 p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about verified portfolio info..."
              aria-label="Ask NEXUS FAQ Assistant"
              className="flex-1 rounded-xl border border-white/15 bg-[#1e1736] px-3 py-2 text-xs text-[#FFF4E6] placeholder:text-[#d5c7df]/50 focus:border-[#50E3D1] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#50E3D1] p-2 text-[#151020]"
              aria-label="Send question"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  )
}
