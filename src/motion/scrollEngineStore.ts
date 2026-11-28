import { type PersonalProject } from '../data/portfolioData'

/**
 * Zero-rerender imperative DOM & Canvas bridge for CinematicScrollEngine & LivingWorldCanvas.
 */
type WorldChangeListener = (projectId: PersonalProject['id']) => void

let engineRootEl: HTMLElement | null = null
let currentProjectId: PersonalProject['id'] = 'urbanpulse'
let currentChapterIdx = 0
let currentAccent = '#50E3D1'
const worldListeners = new Set<WorldChangeListener>()

export function registerScrollEngineRoot(el: HTMLElement | null): void {
  engineRootEl = el
  if (el) {
    el.style.setProperty('--engine-accent', currentAccent)
  }
}

export function setEngineSkillAccent(accent: string): void {
  currentAccent = accent
  if (engineRootEl) {
    engineRootEl.style.setProperty('--engine-accent', accent)
  }
}

export function setEngineClubAccent(accent: string): void {
  currentAccent = accent
  if (engineRootEl) {
    engineRootEl.style.setProperty('--engine-accent', accent)
  }
}

export function getEngineAccent(): string {
  return currentAccent
}

export function setEngineChapter(idx: number): void {
  currentChapterIdx = idx
}

export function getEngineChapter(): number {
  return currentChapterIdx
}

export function setEngineProjectWorld(projectId: PersonalProject['id']): void {
  if (currentProjectId === projectId) return
  currentProjectId = projectId
  worldListeners.forEach((cb) => cb(projectId))
}

export function subscribeEngineProjectWorld(cb: WorldChangeListener): () => void {
  worldListeners.add(cb)
  return () => {
    worldListeners.delete(cb)
  }
}

export function getEngineProjectWorld(): PersonalProject['id'] {
  return currentProjectId
}
