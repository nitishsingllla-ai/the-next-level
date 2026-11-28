export interface ViceFmTrack {
  id: 'sunset-boulevard' | 'midnight-ncity' | 'future-frequency'
  title: string
  style: string
  bpm: number
  src: string
}

export type AmbienceId =
  | 'hero-coastline'
  | 'about-boulevard'
  | 'skills-workshop'
  | 'sai-mission'
  | 'urbanpulse-city'
  | 'springsage-valley'
  | 'nebula-lab'
  | 'neuralverse-cosmos'
  | 'education-campus'
  | 'contact-night'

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

export interface ViceFmPreferences {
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
  trackIndex: number
}

const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')

export const VICE_FM_STATION = {
  name: 'VICE FM — 86.6',
  tagline: 'The Sound of N-City.',
} as const

export const VICE_FM_TRACKS: ViceFmTrack[] = [
  {
    id: 'sunset-boulevard',
    title: 'SUNSET BOULEVARD',
    style: 'Tropical Synthwave',
    bpm: 90,
    src: `${BASE}/audio/music/sunset-boulevard.m4a`,
  },
  {
    id: 'midnight-ncity',
    title: 'MIDNIGHT IN N-CITY',
    style: 'Dark Synthwave',
    bpm: 105,
    src: `${BASE}/audio/music/midnight-ncity.m4a`,
  },
  {
    id: 'future-frequency',
    title: 'FUTURE FREQUENCY',
    style: 'Futuristic Electronic',
    bpm: 96,
    src: `${BASE}/audio/music/future-frequency.m4a`,
  },
]

export const AMBIENCE_PATHS: Record<AmbienceId, string> = {
  'hero-coastline': `${BASE}/audio/ambience/hero-coastline.m4a`,
  'about-boulevard': `${BASE}/audio/ambience/about-boulevard.m4a`,
  'skills-workshop': `${BASE}/audio/ambience/skills-workshop.m4a`,
  'sai-mission': `${BASE}/audio/ambience/sai-mission.m4a`,
  'urbanpulse-city': `${BASE}/audio/ambience/urbanpulse-city.m4a`,
  'springsage-valley': `${BASE}/audio/ambience/springsage-valley.m4a`,
  'nebula-lab': `${BASE}/audio/ambience/nebula-lab.m4a`,
  'neuralverse-cosmos': `${BASE}/audio/ambience/neuralverse-cosmos.m4a`,
  'education-campus': `${BASE}/audio/ambience/education-campus.m4a`,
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

export const DEFAULT_AUDIO_PREFS: ViceFmPreferences = {
  enabled: true,
  muted: false,
  masterVolume: 0.4,
  musicEnabled: true,
  musicVolume: 0.3,
  ambienceEnabled: true,
  ambienceVolume: 0.2,
  sfxEnabled: true,
  sfxVolume: 0.15,
  transitionsEnabled: true,
  transitionsVolume: 0.25,
  trackIndex: 0,
}

export const AUDIO_PREFS_STORAGE_KEY = 'tnl_vice_fm_prefs'
