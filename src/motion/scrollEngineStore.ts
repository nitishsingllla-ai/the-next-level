import { type PersonalProject } from '../data/portfolioData'

/**
 * Zero-rerender imperative DOM bridge for CinematicScrollEngine.
 * Allows Skills, Clubs, and Project Worlds to tint or update the persistent
 * background engine without triggering React reconciliation across the page.
 */
type WorldChangeListener = (projectId: PersonalProject['id']) => void

let engineRootEl: HTMLElement | null = null
let currentProjectId: PersonalProject['id'] = 'urbanpulse'
const worldListeners = new Set<WorldChangeListener>()

export function registerScrollEngineRoot(el: HTMLElement | null): void {
  engineRootEl = el
  if (el) {
    el.style.setProperty('--engine-accent', '#FF72B6')
  }
}

export function setEngineSkillAccent(accent: string): void {
  if (engineRootEl) {
    engineRootEl.style.setProperty('--engine-accent', accent)
  }
}

export function setEngineClubAccent(accent: string): void {
  if (engineRootEl) {
    engineRootEl.style.setProperty('--engine-accent', accent)
  }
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
