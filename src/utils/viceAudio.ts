import { type SfxId } from '../audio/viceFmCatalog'
import { viceFmEngine } from '../audio/viceFmEngine'

export type ViceToneKind = 'lens' | 'inspect' | 'scan' | 'signal'

export function playViceClickTone(kind: ViceToneKind = 'lens'): void {
  let id: SfxId = 'click-confirm'
  if (kind === 'inspect') id = 'pr-scan'
  else if (kind === 'scan') id = 'project-select'
  else if (kind === 'signal') id = 'map-nav'
  viceFmEngine.playSfx(id).catch(() => {})
}

export function playViceZoneEnterTone(kind: 'lens' | 'project' | 'pr'): void {
  if (kind === 'lens') viceFmEngine.playSfx('vice-lens', 0.85).catch(() => {})
  else if (kind === 'project') viceFmEngine.playSfx('project-select', 0.8).catch(() => {})
  else viceFmEngine.playSfx('pr-scan', 0.85).catch(() => {})
}
