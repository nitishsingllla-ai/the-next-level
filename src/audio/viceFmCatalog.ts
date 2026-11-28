export interface SoundtrackAsset {
  id: 'coastal-drive' | 'golden-vice' | 'after-hours'
  title: string
  themeLabel: 'DAY' | 'SUNSET' | 'NIGHT'
  bpm: number
  src: string
}

export type AmbienceId = 'hero-coastline' | 'springsage-valley' | 'contact-night'

export type SfxId =
  | 'hover-tick'
  | 'click-confirm'
  | 'nav-whoosh'
  | 'project-select'
  | 'world-transform'
  | 'pr-scan'
  | 'map-nav'
  | 'phone-open'
  | 'theme-shift'
  | 'vice-lens'
  | 'achievement'
  | 'merged-pr'
  | 'intro-sequence'

export interface AudioPreferences {
  enabled: boolean
  muted: boolean
  masterVolume: number
  musicEnabled: boolean
  musicVolume: number
  ambienceEnabled: boolean
  ambienceVolume: number
  sfxEnabled: boolean
  sfxVolume: number
  transitionsEnabled: boolean
  transitionsVolume: number
  autoThemeTrack: boolean
  trackIndex: number
}

const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')

export const CINEMATIC_SOUNDTRACKS: SoundtrackAsset[] = [
  {
    id: 'coastal-drive',
    title: 'Coastal Drive',
    themeLabel: 'DAY',
    bpm: 88,
    src: `${BASE}/audio/music/coastal-drive.m4a`,
  },
  {
    id: 'golden-vice',
    title: 'Golden Vice',
    themeLabel: 'SUNSET',
    bpm: 92,
    src: `${BASE}/audio/music/golden-vice.m4a`,
  },
  {
    id: 'after-hours',
    title: 'After Hours',
    themeLabel: 'NIGHT',
    bpm: 98,
    src: `${BASE}/audio/music/after-hours.m4a`,
  },
]

export const AMBIENCE_PATHS: Record<AmbienceId, string> = {
  'hero-coastline': `${BASE}/audio/ambience/hero-coastline.m4a`,
  'springsage-valley': `${BASE}/audio/ambience/springsage-valley.m4a`,
  'contact-night': `${BASE}/audio/ambience/contact-night.m4a`,
}

export const SFX_PATHS: Record<SfxId, string> = {
  'hover-tick': `${BASE}/audio/sfx/hover-tick.wav`,
  'click-confirm': `${BASE}/audio/sfx/click-confirm.wav`,
  'nav-whoosh': `${BASE}/audio/sfx/nav-whoosh.wav`,
  'project-select': `${BASE}/audio/sfx/project-select.wav`,
  'world-transform': `${BASE}/audio/sfx/world-transform.wav`,
  'pr-scan': `${BASE}/audio/sfx/pr-scan.wav`,
  'map-nav': `${BASE}/audio/sfx/map-nav.wav`,
  'phone-open': `${BASE}/audio/sfx/phone-open.wav`,
  'theme-shift': `${BASE}/audio/sfx/theme-shift.wav`,
  'vice-lens': `${BASE}/audio/sfx/vice-lens.wav`,
  achievement: `${BASE}/audio/sfx/achievement.wav`,
  'merged-pr': `${BASE}/audio/sfx/merged-pr.wav`,
  'intro-sequence': `${BASE}/audio/sfx/intro-sequence.m4a`,
}

export const DEFAULT_AUDIO_PREFS: AudioPreferences = {
  enabled: true,
  muted: false,
  masterVolume: 0.4,
  musicEnabled: true,
  musicVolume: 0.45,
  ambienceEnabled: true,
  ambienceVolume: 0.1,
  sfxEnabled: true,
  sfxVolume: 0.15,
  transitionsEnabled: true,
  transitionsVolume: 0.22,
  autoThemeTrack: true,
  trackIndex: 1, // Golden Vice signature default until synced to active clock theme
}

export const AUDIO_PREFS_STORAGE_KEY = 'tnl_audio_prefs_v2'
