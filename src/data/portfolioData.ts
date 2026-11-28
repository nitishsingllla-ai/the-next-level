export type ResolvedTheme = 'day' | 'sunset' | 'night'
export type ThemePreference = 'auto' | ResolvedTheme
export type ThemeMode = ThemePreference
export type GraphicsQuality = 'auto' | 'ultra' | 'balanced' | 'lite'
export type AppViewMode = 'story' | 'faculty'

export interface CityLocation {
  id: 'about' | 'skills' | 'contributions' | 'projects' | 'education' | 'contact'
  code: string
  districtName: string
  academicLabel: string
  navLabel: string
  rubricMarks: string
  shortSummary: string
  coordinates: { x: number; y: number }
  accent: string
  landmarkType: 'hq' | 'garage' | 'mission' | 'innovation' | 'hall' | 'tower'
}

export interface SkillItem {
  id: string
  name: string
  category: 'PROGRAMMING' | 'DEVELOPMENT' | 'BUSINESS & ENTREPRENEURSHIP'
  description: string
  applications: string[]
  technologies: string[]
  connectedProjects: string[]
  accent: string
}

export interface PullRequestRecord {
  number: number
  title: string
  state: 'open' | 'closed'
  merged: boolean
  mergedAt: string | null
  createdAt: string
  updatedAt: string
  htmlUrl: string
  changedFiles: number
  additions: number
  deletions: number
  files: string[]
  dayLabel: string
  labId: string
  reactConcepts: string[]
  summary: string
}

export interface ProjectStage {
  id: string
  label: string
  detail: string
  tech: string
}

export interface PersonalProject {
  id: 'urbanpulse' | 'springsage' | 'nebula' | 'neuralverse'
  order: string
  name: string
  missionTitle: string
  category: string
  liveUrl: string
  githubUrl?: string
  screenshotUrl: string
  artworkUrl: string
  summary: string
  problem: string
  solution: string
  contextNote?: string
  palette: {
    primary: string
    secondary: string
    glow: string
    bgFrom: string
    bgTo: string
  }
  technologies: string[]
  architecture: ProjectStage[]
  verifiedPrototypeFeatures: string[]
  proposedOrSimulatedCapabilities: string[]
  launchLabel: string
}

export interface ClubMembership {
  id: string
  name: string
  focus: string
  emblemType: 'shark' | 'dev' | 'iris'
  description: string
  accent: string
}

export interface RubricItem {
  id: CityLocation['id']
  category: string
  marks: number
  district: string
  verificationNote: string
}

export const BRAND = {
  siteName: 'THE NEXT LEVEL',
  owner: 'NITISH SINGLA',
  subtitle: "A Developer's Story",
  primaryTagline: 'BUILD. INNOVATE. EXPLORE. REPEAT.',
  secondaryTagline: 'Every great innovation begins with an idea.',
  cityName: 'N-CITY',
  introQuote: 'EVERY GREAT JOURNEY BEGINS WITH AN IDEA.',
} as const

export const PERSONAL_INFO = {
  name: 'Nitish Singla',
  hometown: 'Barnala, Punjab, India',
  education: {
    degree: 'B.Tech in Computer Science and Artificial Intelligence / Machine Learning',
    institution: 'Newton School of Technology, Pune',
    period: '2026–2030',
    status: 'First-year student',
  },
  identity: 'Developer | AI Enthusiast | Innovator | Aspiring Entrepreneur',
  aboutShort:
    'First-year B.Tech CSE (AI/ML) student at Newton School of Technology, Pune building AI-driven web systems, interactive LLM tools, and open-source React labs.',
  bioParagraphs: [
    'I am Nitish Singla, an aspiring developer, innovator and entrepreneur from Barnala, Punjab, currently pursuing my B.Tech in Computer Science and AI/ML at Newton School of Technology, Pune.',
    'I am passionate about software development, artificial intelligence, entrepreneurship and creating technology-driven solutions to real-world problems. My interests extend beyond programming into business, product development and innovation.',
    'My goal is to combine technical expertise with entrepreneurial thinking to transform ambitious ideas into meaningful and impactful products.',
    'I believe in continuous learning, experimentation, collaboration and building solutions that can make a difference.',
  ],
  links: {
    github: 'https://github.com/nitishsingllla-ai',
    githubUsername: 'nitishsingllla-ai',
    linkedin: 'https://www.linkedin.com/in/nitish-singla-002216269/',
    email: 'nitishsingllla@gmail.com',
  },
  journeyTimeline: [
    {
      phase: '01',
      period: '2026 · Foundation',
      title: 'Barnala to Pune — Entering B.Tech CSE (AI/ML)',
      detail:
        'Started first-year undergraduate studies in Computer Science & AI/ML at Newton School of Technology, Pune, combining software engineering fundamentals with product thinking.',
    },
    {
      phase: '02',
      period: '2026 · Campus Innovation',
      title: 'Clubs & Collaborative Building',
      detail:
        'Joined SharkSphere, Student Development Club, and IRIS Club to collaborate on entrepreneurship, software builds, and AI experimentation.',
    },
    {
      phase: '03',
      period: '2026 · Smart India Hackathon Concept',
      title: 'Team Rubix & UrbanPulse AI',
      detail:
        'Developed the UrbanPulse AI smart-city prototype concept (Problem Statement ID: 26124) alongside geospatial and LLM projects (SpringSage, NEBULA LAB, NEURALVERSE).',
    },
    {
      phase: '04',
      period: 'Nov 2026 · Open Source',
      title: 'S&AI 30-Days-Of-React Contributions',
      detail:
        'Authored 17 pull requests with deterministic React applied labs, automated Playwright verification checks, and documentation in S-AI-Projects/30-Days-Of-React.',
    },
  ],
} as const

export const ACADEMIC_RUBRIC: RubricItem[] = [
  {
    id: 'about',
    category: 'About Me',
    marks: 1,
    district: 'Location 01 — Player Headquarters',
    verificationNote: 'Complete personal profile, hometown, education context, and verified links.',
  },
  {
    id: 'skills',
    category: 'Skills',
    marks: 1.5,
    district: 'Location 02 — Skill Garage',
    verificationNote: 'Programming, Development, and Business/Entrepreneurship skills linked to real projects.',
  },
  {
    id: 'contributions',
    category: 'S&AI Open-Source Contributions',
    marks: 3,
    district: 'Location 03 — Mission Headquarters',
    verificationNote: 'Dedicated section querying repo:S-AI-Projects/30-Days-Of-React author:nitishsingllla-ai.',
  },
  {
    id: 'projects',
    category: 'Personal Projects',
    marks: 2.5,
    district: 'Location 04 — Innovation District',
    verificationNote: 'Four distinct project case studies (UrbanPulse AI, SpringSage, NEBULA LAB, NEURALVERSE) with live links.',
  },
  {
    id: 'education',
    category: 'Education and Achievements',
    marks: 1,
    district: 'Location 05 — University & Hall of Fame',
    verificationNote: 'Newton School of Technology (2026–2030) plus SharkSphere, Student Development Club, and IRIS Club.',
  },
  {
    id: 'contact',
    category: 'Contact',
    marks: 1,
    district: 'Location 06 — Communication Tower',
    verificationNote: 'GitHub, LinkedIn, configurable email privacy toggle, copy & mailto actions.',
  },
]

export const CITY_LOCATIONS: CityLocation[] = [
  {
    id: 'about',
    code: 'LOC 01',
    districtName: 'PLAYER HEADQUARTERS',
    academicLabel: 'About Me',
    navLabel: 'ABOUT',
    rubricMarks: '1.0 Mark',
    shortSummary: 'Coastal peninsula residence — identity dossier, hometown roots, and developer journey.',
    coordinates: { x: 285, y: 370 },
    accent: '#FF72B6',
    landmarkType: 'hq',
  },
  {
    id: 'skills',
    code: 'LOC 02',
    districtName: 'SKILL GARAGE',
    academicLabel: 'Skills',
    navLabel: 'SKILLS',
    rubricMarks: '1.5 Marks',
    shortSummary: 'West harbour technology workshop — programming, AI builds, and venture skills.',
    coordinates: { x: 165, y: 245 },
    accent: '#FFAC60',
    landmarkType: 'garage',
  },
  {
    id: 'contributions',
    code: 'LOC 03',
    districtName: 'MISSION HEADQUARTERS',
    academicLabel: 'S&AI Open-Source Contributions',
    navLabel: 'S&AI CONTRIBUTIONS',
    rubricMarks: '3.0 Marks',
    shortSummary: 'Central Art Deco towers — dedicated 30-Days-Of-React open-source mission archive.',
    coordinates: { x: 515, y: 220 },
    accent: '#50E3D1',
    landmarkType: 'mission',
  },
  {
    id: 'projects',
    code: 'LOC 04',
    districtName: 'INNOVATION DISTRICT',
    academicLabel: 'Personal Projects',
    navLabel: 'PROJECTS',
    rubricMarks: '2.5 Marks',
    shortSummary: 'North-east glass tech campus — four interactive project worlds & World Transformation Engine.',
    coordinates: { x: 705, y: 125 },
    accent: '#C79DFF',
    landmarkType: 'innovation',
  },
  {
    id: 'education',
    code: 'LOC 05',
    districtName: 'UNIVERSITY & HALL OF FAME',
    academicLabel: 'Education & Achievements',
    navLabel: 'EDUCATION',
    rubricMarks: '1.0 Mark',
    shortSummary: 'South-east campus quad — Newton School of Technology (2026–2030) & club emblems.',
    coordinates: { x: 790, y: 390 },
    accent: '#FFAC60',
    landmarkType: 'hall',
  },
  {
    id: 'contact',
    code: 'LOC 06',
    districtName: 'COMMUNICATION TOWER',
    academicLabel: 'Contact',
    navLabel: 'CONTACT',
    rubricMarks: '1.0 Mark',
    shortSummary: 'East coastal station — GitHub, LinkedIn, and privacy-configurable email dispatch.',
    coordinates: { x: 865, y: 235 },
    accent: '#FF72B6',
    landmarkType: 'tower',
  },
]

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'python',
    name: 'Python Programming',
    category: 'PROGRAMMING',
    description:
      'Writing clean Python scripts, automation utilities, API integrations, and foundational AI/ML experimentation pipelines.',
    applications: [
      'Data preprocessing & algorithmic problem solving',
      'Prototyping computer vision & geospatial workflows',
      'Automating verification & API inspection scripts',
    ],
    technologies: ['Python', 'Data Structures', 'Scripting', 'AI/ML Concepts'],
    connectedProjects: ['UrbanPulse AI', 'SpringSage'],
    accent: '#50E3D1',
  },
  {
    id: 'software-dev',
    name: 'Software Development',
    category: 'DEVELOPMENT',
    description:
      'Structuring modular, maintainable applications with clean component contracts, deterministic state logic, and automated checks.',
    applications: [
      'Component isolation & immutable state updates',
      'Deterministic testing with fixture adapters',
      'Git/GitHub pull request collaboration workflows',
    ],
    technologies: ['TypeScript', 'Git & GitHub', 'Playwright Checks', 'Modular Architecture'],
    connectedProjects: ['S&AI 30-Days-Of-React', 'NEBULA LAB', 'NEURALVERSE'],
    accent: '#FF72B6',
  },
  {
    id: 'web-dev',
    name: 'Web Development',
    category: 'DEVELOPMENT',
    description:
      'Building responsive, high-FPS interactive web interfaces, multi-view dashboards, and GIS/canvas visualizations.',
    applications: [
      'Interactive React + TypeScript SPAs & dashboards',
      'Mapping integrations (Google Maps & Leaflet)',
      'GSAP motion choreography & responsive layouts',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'GSAP'],
    connectedProjects: ['UrbanPulse AI', 'SpringSage', 'NEBULA LAB', 'NEURALVERSE'],
    accent: '#C79DFF',
  },
  {
    id: 'ai-project-dev',
    name: 'AI Project Development',
    category: 'DEVELOPMENT',
    description:
      'Designing practical AI-centered tools—from live LLM inference playgrounds and visualizers to smart-city and geospatial AI concepts.',
    applications: [
      'Live LPU-backed LLM streaming & telemetry interfaces',
      'Interactive transformer & tokenization education tools',
      'Applied computer vision & geospatial decision-support concepts',
    ],
    technologies: ['Groq LPU APIs', 'LLM Prompting', 'YOLOv8 Concepts', 'Interactive AI UI'],
    connectedProjects: ['NEBULA LAB', 'NEURALVERSE', 'UrbanPulse AI', 'SpringSage'],
    accent: '#50E3D1',
  },
  {
    id: 'entrepreneurship',
    name: 'Entrepreneurship',
    category: 'BUSINESS & ENTREPRENEURSHIP',
    description:
      'Approaching engineering problems with venture mindset—identifying urgent user pain points and shaping viable product concepts.',
    applications: [
      'Smart India Hackathon problem framing with Team Rubix',
      'Campus startup & venture ideation in SharkSphere',
      'Turning technical prototypes into clear user narratives',
    ],
    technologies: ['Venture Thinking', 'Value Proposition', 'Pitch Framing'],
    connectedProjects: ['UrbanPulse AI', 'SpringSage'],
    accent: '#FFAC60',
  },
  {
    id: 'business-thinking',
    name: 'Business Thinking',
    category: 'BUSINESS & ENTREPRENEURSHIP',
    description:
      'Evaluating feasibility, cost efficiency, and real-world deployment constraints before over-engineering.',
    applications: [
      'Reusing existing municipal bus fleets in UrbanPulse AI',
      'Prioritizing tribal & rural watershed needs in SpringSage',
      'Measuring token throughput and latency economics in NEBULA LAB',
    ],
    technologies: ['Cost-Benefit Analysis', 'Operational Feasibility', 'Stakeholder Alignment'],
    connectedProjects: ['UrbanPulse AI', 'SpringSage', 'NEBULA LAB'],
    accent: '#FF72B6',
  },
  {
    id: 'product-innovation',
    name: 'Product Innovation',
    category: 'BUSINESS & ENTREPRENEURSHIP',
    description:
      'Crafting memorable user experiences that make complex AI or civic systems intuitive and approachable.',
    applications: [
      'Visualizing LLM internals step-by-step in NEURALVERSE',
      'Designing multi-layer springshed explorer controls',
      'Building interactive command-center & storytelling UIs',
    ],
    technologies: ['UX Strategy', 'Interactive Storytelling', 'Rapid Prototyping'],
    connectedProjects: ['NEURALVERSE', 'NEBULA LAB', 'SpringSage', 'UrbanPulse AI'],
    accent: '#50E3D1',
  },
  {
    id: 'creative-problem-solving',
    name: 'Creative Problem-Solving',
    category: 'BUSINESS & ENTREPRENEURSHIP',
    description:
      'Breaking ambiguous challenges into testable hypotheses, clear invariants, and resilient fallback systems.',
    applications: [
      'Deterministic fixture testing in 30-Days-Of-React labs',
      'Designing multi-stage architecture pipelines',
      'Adaptive performance & graceful degradation',
    ],
    technologies: ['Systems Thinking', 'Debugging', 'Invariant Design'],
    connectedProjects: ['S&AI 30-Days-Of-React', 'NEURALVERSE', 'UrbanPulse AI'],
    accent: '#FFAC60',
  },
]

export const SAI_REPO = {
  owner: 'S-AI-Projects',
  name: '30-Days-Of-React',
  fullName: 'S-AI-Projects/30-Days-Of-React',
  repoUrl: 'https://github.com/S-AI-Projects/30-Days-Of-React',
  author: 'nitishsingllla-ai',
  authorFilteredUrl:
    'https://github.com/S-AI-Projects/30-Days-Of-React/pulls?q=is%3Apr+author%3Anitishsingllla-ai',
  searchQuery: 'repo:S-AI-Projects/30-Days-Of-React is:pr author:nitishsingllla-ai',
  snapshotLastVerified: '2026-11-28T12:45:00+05:30',
} as const

// Verified directly from GitHub REST API on 2026-11-28.
// Note: 0 merged, 12 open (ACTIVE MISSION), 5 closed-unmerged (CLOSED — NOT MERGED).
export const VERIFIED_SAI_PRS_SNAPSHOT: PullRequestRecord[] = [
  {
    number: 105,
    title: 'R19-T047: Day 26: theme context with nested consumers and subtree isolation [26_Context/26_context.md]',
    state: 'open',
    merged: false,
    mergedAt: null,
    createdAt: '2026-11-21T16:39:04Z',
    updatedAt: '2026-11-21T16:39:04Z',
    htmlUrl: 'https://github.com/S-AI-Projects/30-Days-Of-React/pull/105',
    changedFiles: 12,
    additions: 3287,
    deletions: 0,
    files: [
      '26_Context/26_context.md',
      '26_Context/applied-labs/r19-t047/example.jsx',
      '26_Context/applied-labs/r19-t047/check.mjs',
      '26_Context/applied-labs/r19-t047/README.md',
      'work/R19-T047/evidence.md',
      'work/R19-T047/results.json',
    ],
    dayLabel: 'Day 26',
    labId: 'R19-T047',
    reactConcepts: ['React Context', 'createContext', 'useContext', 'Subtree Isolation', 'Error Recovery'],
    summary:
      'Applied lab demonstrating ThemeContext propagation across direct and deeply nested consumers without prop-drilling, plus isolated independent Provider subtrees and in-place error recovery.',
  },
  {
    number: 101,
    title: 'R19-T049: Day 14: injected fetch adapter with loading/error/retry states [14_Day_Component_Life_Cycles/14_component_life_cycles.md]',
    state: 'open',
    merged: false,
    mergedAt: null,
    createdAt: '2026-11-18T17:41:50Z',
    updatedAt: '2026-11-18T17:41:50Z',
    htmlUrl: 'https://github.com/S-AI-Projects/30-Days-Of-React/pull/101',
    changedFiles: 13,
    additions: 3370,
    deletions: 0,
    files: [
      '14_Day_Component_Life_Cycles/14_component_life_cycles.md',
      '14_Day_Component_Life_Cycles/applied-labs/r19-t049/example.jsx',
      '14_Day_Component_Life_Cycles/applied-labs/r19-t049/check.mjs',
      'work/R19-T049/evidence.md',
      'work/R19-T049/results.json',
    ],
    dayLabel: 'Day 14',
    labId: 'R19-T049',
    reactConcepts: ['Component Lifecycle', 'componentDidMount', 'Dependency Injection', 'Loading/Error/Retry'],
    summary:
      'Day 14 lifecycle lab using deterministic injected fetch adapters (200 OK, rejected error, retry success) with decisive-condition test verification.',
  },
  {
    number: 100,
    title: 'R19-T050: Day 30: fixture-backed task board with actions and feedback [30_conclusions/30_conclusions.md]',
    state: 'open',
    merged: false,
    mergedAt: null,
    createdAt: '2026-11-18T17:15:02Z',
    updatedAt: '2026-11-18T17:15:02Z',
    htmlUrl: 'https://github.com/S-AI-Projects/30-Days-Of-React/pull/100',
    changedFiles: 12,
    additions: 2068,
    deletions: 0,
    files: [
      '30_conclusions/30_conclusions.md',
      '30_conclusions/applied-labs/r19-t050/example.jsx',
      '30_conclusions/applied-labs/r19-t050/check.mjs',
      'work/R19-T050/evidence.md',
      'work/R19-T050/results.json',
    ],
    dayLabel: 'Day 30',
    labId: 'R19-T050',
    reactConcepts: ['useState', 'Immutable Fixtures', 'Accessible Live Regions', 'Form Validation'],
    summary:
      'Capstone Day 30 fixture-backed task board implementing add, complete, and filter actions with blank-input rejection, aria-invalid states, and live accessibility announcements.',
  },
  {
    number: 99,
    title: 'R19-T041: Day 19: cat-gallery filtering — reference comparison lab [19_projects/19_projects.md]',
    state: 'closed',
    merged: false,
    mergedAt: null,
    createdAt: '2026-11-18T17:07:14Z',
    updatedAt: '2026-11-18T17:07:45Z',
    htmlUrl: 'https://github.com/S-AI-Projects/30-Days-Of-React/pull/99',
    changedFiles: 13,
    additions: 3001,
    deletions: 0,
    files: [
      '19_projects/19_projects.md',
      '19_projects/applied-labs/r19-t041/example.jsx',
      '19_projects/applied-labs/r19-t041/fixture.mjs',
      '19_projects/applied-labs/r19-t041/check.mjs',
      'work/R19-T041/evidence.md',
    ],
    dayLabel: 'Day 19',
    labId: 'R19-T041',
    reactConcepts: ['State Filtering', 'Reference Comparison', 'Empty States', 'Playwright Testing'],
    summary:
      'Closed without merge (superseded/duplicate iteration of Day 19 cat-gallery filtering lab with independent reference model verification).',
  },
  {
    number: 98,
    title: 'R19-T048: Day 21: useState functional updates and reset counter [21_Introducing_Hooks/21_introducing_hooks.md]',
    state: 'open',
    merged: false,
    mergedAt: null,
    createdAt: '2026-11-18T16:47:07Z',
    updatedAt: '2026-11-18T16:47:07Z',
    htmlUrl: 'https://github.com/S-AI-Projects/30-Days-Of-React/pull/98',
    changedFiles: 12,
    additions: 3259,
    deletions: 0,
    files: [
      '21_Introducing_Hooks/21_introducing_hooks.md',
      '21_Introducing_Hooks/applied-labs/r19-t048/example.jsx',
      '21_Introducing_Hooks/applied-labs/r19-t048/check.mjs',
      'work/R19-T048/evidence.md',
      'work/R19-T048/results.json',
    ],
    dayLabel: 'Day 21',
    labId: 'R19-T048',
    reactConcepts: ['React Hooks', 'useState Functional Updaters', 'Stale Closure Prevention', 'Reset Contract'],
    summary:
      'Day 21 Hooks lab proving queued functional state updates advance deterministically without stale closures across batch counts (N=5, 25, 100) with prop-based reset.',
  },
  {
    number: 97,
    title: 'R19-T049: Day 14: injected fetch adapter with loading/error/retry states [14_Day_Component_Life_Cycles/14_component_life_cycles.md]',
    state: 'open',
    merged: false,
    mergedAt: null,
    createdAt: '2026-11-18T16:42:39Z',
    updatedAt: '2026-11-18T17:41:57Z',
    htmlUrl: 'https://github.com/S-AI-Projects/30-Days-Of-React/pull/97',
    changedFiles: 13,
    additions: 3370,
    deletions: 0,
    files: [
      '14_Day_Component_Life_Cycles/14_component_life_cycles.md',
      '14_Day_Component_Life_Cycles/applied-labs/r19-t049/example.jsx',
      '14_Day_Component_Life_Cycles/applied-labs/r19-t049/style.css',
      '14_Day_Component_Life_Cycles/applied-labs/r19-t049/check.mjs',
    ],
    dayLabel: 'Day 14',
    labId: 'R19-T049',
    reactConcepts: ['Component Lifecycle', 'Injected Adapters', 'Error Boundaries & Retry'],
    summary:
      'Earlier submission of Day 14 R19-T049 lifecycle fetch adapter lab with deterministic success, network rejection, and retry-recovery states.',
  },
  {
    number: 96,
    title: 'R19-T046: Day 3: product card with safe text and worked explanation [03_Day_Setting_Up/03_setting_up.md]',
    state: 'open',
    merged: false,
    mergedAt: null,
    createdAt: '2026-11-18T16:38:23Z',
    updatedAt: '2026-11-18T17:35:58Z',
    htmlUrl: 'https://github.com/S-AI-Projects/30-Days-Of-React/pull/96',
    changedFiles: 12,
    additions: 3368,
    deletions: 0,
    files: [
      '03_Day_Setting_Up/03_setting_up.md',
      '03_Day_Setting_Up/applied-labs/r19-t046/example.jsx',
      '03_Day_Setting_Up/applied-labs/r19-t046/check.mjs',
      'work/R19-T046/evidence.md',
    ],
    dayLabel: 'Day 3',
    labId: 'R19-T046',
    reactConcepts: ['JSX Text Escaping', 'XSS Safety', 'Accessible Alt Text', 'Data Flow Tracing'],
    summary:
      'Day 3 lab demonstrating React text-node escaping for untrusted strings (<script>alert(1)</script> rendered safely as text), descriptive alt text, and exported pure traceDataFlow model.',
  },
  {
    number: 95,
    title: 'R19-T044: Day 3: product card with safe text and extracted responsibility [03_Day_Setting_Up/03_setting_up.md]',
    state: 'closed',
    merged: false,
    mergedAt: null,
    createdAt: '2026-11-18T16:38:23Z',
    updatedAt: '2026-11-18T16:46:03Z',
    htmlUrl: 'https://github.com/S-AI-Projects/30-Days-Of-React/pull/95',
    changedFiles: 12,
    additions: 3355,
    deletions: 0,
    files: [
      '03_Day_Setting_Up/03_setting_up.md',
      '03_Day_Setting_Up/applied-labs/r19-t044/example.jsx',
      '03_Day_Setting_Up/applied-labs/r19-t044/check.mjs',
    ],
    dayLabel: 'Day 3',
    labId: 'R19-T044',
    reactConcepts: ['Component Extraction', 'Safe Text Interpolation', 'DOM Contract Invariance'],
    summary:
      'Closed without merge — Day 3 refactoring lab extracting ProductDescription responsibility while preserving baseline DOM contract invariance.',
  },
  {
    number: 94,
    title: 'R19-T045: Day 14: injected fetch adapter with loading/error/retry states [14_Day_Component_Life_Cycles/14_component_life_cycles.md]',
    state: 'open',
    merged: false,
    mergedAt: null,
    createdAt: '2026-11-18T16:37:01Z',
    updatedAt: '2026-11-18T17:41:21Z',
    htmlUrl: 'https://github.com/S-AI-Projects/30-Days-Of-React/pull/94',
    changedFiles: 12,
    additions: 3004,
    deletions: 0,
    files: [
      '14_Day_Component_Life_Cycles/14_component_life_cycles.md',
      '14_Day_Component_Life_Cycles/applied-labs/r19-t045/example.jsx',
      '14_Day_Component_Life_Cycles/applied-labs/r19-t045/check.mjs',
      'work/R19-T045/evidence.md',
    ],
    dayLabel: 'Day 14',
    labId: 'R19-T045',
    reactConcepts: ['Lifecycle Methods', 'Injected Time & Fetch Adapters', 'Deterministic Verification'],
    summary:
      'Day 14 lifecycle data fetcher with injectable network, time, and audit-storage adapters verified across two isolated browser runs.',
  },
  {
    number: 93,
    title: 'R19-T045: Day 14: injected fetch adapter with loading/error/retry states [14_Day_Component_Life_Cycles/14_component_life_cycles.md]',
    state: 'open',
    merged: false,
    mergedAt: null,
    createdAt: '2026-11-18T16:36:54Z',
    updatedAt: '2026-11-18T16:36:54Z',
    htmlUrl: 'https://github.com/S-AI-Projects/30-Days-Of-React/pull/93',
    changedFiles: 12,
    additions: 3004,
    deletions: 0,
    files: [
      '14_Day_Component_Life_Cycles/14_component_life_cycles.md',
      '14_Day_Component_Life_Cycles/applied-labs/r19-t045/example.jsx',
      '14_Day_Component_Life_Cycles/applied-labs/r19-t045/check.mjs',
    ],
    dayLabel: 'Day 14',
    labId: 'R19-T045',
    reactConcepts: ['Lifecycle Methods', 'Injected Adapters', 'Retry Flow'],
    summary:
      'Companion PR for Day 14 R19-T045 injected fetch and time adapter lifecycle lab covering HTTP 200, 503 rejection, and 504->200 retry.',
  },
  {
    number: 92,
    title: 'R19-T046: Day 3: product card with safe text and worked explanation [03_Day_Setting_Up/03_setting_up.md]',
    state: 'closed',
    merged: false,
    mergedAt: null,
    createdAt: '2026-11-18T16:36:06Z',
    updatedAt: '2026-11-18T16:45:54Z',
    htmlUrl: 'https://github.com/S-AI-Projects/30-Days-Of-React/pull/92',
    changedFiles: 12,
    additions: 3368,
    deletions: 0,
    files: [
      '03_Day_Setting_Up/03_setting_up.md',
      '03_Day_Setting_Up/applied-labs/r19-t046/example.jsx',
      '03_Day_Setting_Up/applied-labs/r19-t046/check.mjs',
    ],
    dayLabel: 'Day 3',
    labId: 'R19-T046',
    reactConcepts: ['Safe Text Rendering', 'Virtual DOM Text Nodes', 'Accessibility'],
    summary:
      'Closed without merge — earlier Day 3 R19-T046 submission superseded by open PR #96.',
  },
  {
    number: 91,
    title: 'R19-T044: Day 3: product card with safe text and extracted responsibility [03_Day_Setting_Up/03_setting_up.md]',
    state: 'open',
    merged: false,
    mergedAt: null,
    createdAt: '2026-11-18T16:33:26Z',
    updatedAt: '2026-11-18T16:33:26Z',
    htmlUrl: 'https://github.com/S-AI-Projects/30-Days-Of-React/pull/91',
    changedFiles: 12,
    additions: 3355,
    deletions: 0,
    files: [
      '03_Day_Setting_Up/03_setting_up.md',
      '03_Day_Setting_Up/applied-labs/r19-t044/example.jsx',
      '03_Day_Setting_Up/applied-labs/r19-t044/check.mjs',
      'work/R19-T044/evidence.md',
    ],
    dayLabel: 'Day 3',
    labId: 'R19-T044',
    reactConcepts: ['Component Separation', 'XSS Safe Escaping', 'Behavioral Invariants'],
    summary:
      'Open Day 3 lab extracting ProductDescription boundary from ProductCardBaseline while verifying identical DOM contract and safe text node handling.',
  },
  {
    number: 90,
    title: 'R19-T043: Day 2: derive filtered total from props without mutation [02_Day_Introduction_to_React/02_introduction_to_react.md]',
    state: 'closed',
    merged: false,
    mergedAt: null,
    createdAt: '2026-11-18T16:21:22Z',
    updatedAt: '2026-11-18T16:46:17Z',
    htmlUrl: 'https://github.com/S-AI-Projects/30-Days-Of-React/pull/90',
    changedFiles: 12,
    additions: 2943,
    deletions: 0,
    files: [
      '02_Day_Introduction_to_React/02_introduction_to_react.md',
      '02_Day_Introduction_to_React/applied-labs/r19-t043/example.jsx',
      '02_Day_Introduction_to_React/applied-labs/r19-t043/check.mjs',
    ],
    dayLabel: 'Day 2',
    labId: 'R19-T043',
    reactConcepts: ['Derived State', 'Props Immutability', 'Pure Reduction'],
    summary:
      'Closed without merge — Day 2 R19-T043 submission superseded by open PR #89.',
  },
  {
    number: 89,
    title: 'R19-T043: Day 2: derive filtered total from props without mutation [02_Day_Introduction_to_React/02_introduction_to_react.md]',
    state: 'open',
    merged: false,
    mergedAt: null,
    createdAt: '2026-11-18T16:21:14Z',
    updatedAt: '2026-11-18T16:21:14Z',
    htmlUrl: 'https://github.com/S-AI-Projects/30-Days-Of-React/pull/89',
    changedFiles: 12,
    additions: 2943,
    deletions: 0,
    files: [
      '02_Day_Introduction_to_React/02_introduction_to_react.md',
      '02_Day_Introduction_to_React/applied-labs/r19-t043/example.jsx',
      '02_Day_Introduction_to_React/applied-labs/r19-t043/check.mjs',
      'work/R19-T043/evidence.md',
    ],
    dayLabel: 'Day 2',
    labId: 'R19-T043',
    reactConcepts: ['Derived Totals', 'Immutability Invariants', 'Props Filtering'],
    summary:
      'Open Day 2 lab deriving paid/unpaid totals from props without mutating supplied arrays or record objects across filter, add, toggle, and reset operations.',
  },
  {
    number: 88,
    title: 'R19-T042: Day 10: button and keyboard shortcut state transition lab [10_React_Project_Folder_Structure/10_react_project_folder_structure.md]',
    state: 'closed',
    merged: false,
    mergedAt: null,
    createdAt: '2026-11-18T16:12:53Z',
    updatedAt: '2026-11-18T16:46:38Z',
    htmlUrl: 'https://github.com/S-AI-Projects/30-Days-Of-React/pull/88',
    changedFiles: 17,
    additions: 3135,
    deletions: 0,
    files: [
      '10_React_Project_Folder_Structure/10_react_project_folder_structure.md',
      '10_React_Project_Folder_Structure/applied-labs/r19-t042/example.jsx',
      '10_React_Project_Folder_Structure/applied-labs/r19-t042/components/BoundaryStatus.jsx',
      '10_React_Project_Folder_Structure/applied-labs/r19-t042/check.mjs',
    ],
    dayLabel: 'Day 10',
    labId: 'R19-T042',
    reactConcepts: ['Folder Structure', 'Keyboard Shortcuts', 'Boundary Guards', 'Input Validation'],
    summary:
      'Closed without merge — Day 10 R19-T042 submission superseded by open PR #87.',
  },
  {
    number: 87,
    title: 'R19-T042: Day 10: button and keyboard shortcut state transition lab [10_React_Project_Folder_Structure/10_react_project_folder_structure.md]',
    state: 'open',
    merged: false,
    mergedAt: null,
    createdAt: '2026-11-18T16:11:04Z',
    updatedAt: '2026-11-18T16:11:04Z',
    htmlUrl: 'https://github.com/S-AI-Projects/30-Days-Of-React/pull/87',
    changedFiles: 17,
    additions: 3135,
    deletions: 0,
    files: [
      '10_React_Project_Folder_Structure/10_react_project_folder_structure.md',
      '10_React_Project_Folder_Structure/applied-labs/r19-t042/components/BoundaryStatus.jsx',
      '10_React_Project_Folder_Structure/applied-labs/r19-t042/components/CounterDisplay.jsx',
      '10_React_Project_Folder_Structure/applied-labs/r19-t042/components/IncrementButton.jsx',
      '10_React_Project_Folder_Structure/applied-labs/r19-t042/components/ManualInput.jsx',
      '10_React_Project_Folder_Structure/applied-labs/r19-t042/components/ShortcutGuide.jsx',
      '10_React_Project_Folder_Structure/applied-labs/r19-t042/example.jsx',
      '10_React_Project_Folder_Structure/applied-labs/r19-t042/check.mjs',
    ],
    dayLabel: 'Day 10',
    labId: 'R19-T042',
    reactConcepts: ['Modular Components', 'Keyboard Event Isolation', 'Closed Interval [0,10]'],
    summary:
      'Open Day 10 structured component lab synchronizing button clicks and ArrowUp keyboard shortcuts within closed interval [0, 10] with input field key isolation.',
  },
  {
    number: 86,
    title: 'R19-T041: Day 19: cat-gallery filtering — reference comparison lab [19_projects/19_projects.md]',
    state: 'open',
    merged: false,
    mergedAt: null,
    createdAt: '2026-11-17T08:03:47Z',
    updatedAt: '2026-11-18T17:06:09Z',
    htmlUrl: 'https://github.com/S-AI-Projects/30-Days-Of-React/pull/86',
    changedFiles: 13,
    additions: 3001,
    deletions: 0,
    files: [
      '19_projects/19_projects.md',
      '19_projects/applied-labs/r19-t041/example.jsx',
      '19_projects/applied-labs/r19-t041/fixture.mjs',
      '19_projects/applied-labs/r19-t041/check.mjs',
      'work/R19-T041/evidence.md',
    ],
    dayLabel: 'Day 19',
    labId: 'R19-T041',
    reactConcepts: ['Deterministic State Filtering', 'Empty-State UX', 'Automated Reference Validation'],
    summary:
      'Open Day 19 cat-gallery client filtering lab validating UI search/presets (Egypt, Japan, Brazil) against an independent referenceFilter fixture table via Playwright.',
  },
]

export const PERSONAL_PROJECTS: PersonalProject[] = [
  {
    id: 'urbanpulse',
    order: '01',
    name: 'UrbanPulse AI',
    missionTitle: 'OPERATION URBAN PULSE',
    category: 'Artificial Intelligence, Computer Vision & Smart Cities',
    liveUrl: 'https://nitishsingllla-ai.github.io/urbanpulse-ai/',
    githubUrl: 'https://github.com/nitishsingllla-ai/urbanpulse-ai',
    screenshotUrl: '/assets/screenshots/urbanpulse.jpg',
    artworkUrl: '/assets/art/ncity-hero-1600.jpg',
    summary:
      'An AI-powered urban intelligence platform designed to turn existing public transport bus fleets into continuous infrastructure monitoring units.',
    problem:
      'Cities rely on slow manual road inspections and citizen complaints, leaving potholes, waterlogging, and damaged infrastructure undetected until failures escalate.',
    solution:
      'Mounts computer vision processing onto existing municipal buses to detect road anomalies, tag GPS coordinates and timestamps, and surface prioritized repair insights on a civic dashboard.',
    contextNote: 'Smart India Hackathon 2026 Project Concept with Team Rubix · Problem Statement ID: 26124',
    palette: {
      primary: '#FFAC60',
      secondary: '#50E3D1',
      glow: 'rgba(255, 172, 96, 0.35)',
      bgFrom: '#1f1428',
      bgTo: '#241a34',
    },
    technologies: ['YOLOv8', 'OpenCV', 'Edge AI', 'GPS', 'Cloud Processing', 'Interactive Dashboards'],
    architecture: [
      {
        id: 'bus-cameras',
        label: 'Bus Cameras',
        detail: 'Existing public transit front/dash cameras capture street conditions along daily municipal routes.',
        tech: 'Transit Fleet Optics',
      },
      {
        id: 'edge-ai',
        label: 'Edge AI',
        detail: 'Conceptual computer vision pipeline (YOLOv8 / OpenCV) identifies potholes, road cracks, and waterlogging.',
        tech: 'YOLOv8 + OpenCV',
      },
      {
        id: 'gps-timestamp',
        label: 'GPS & Timestamp',
        detail: 'Detected road issues are paired with precise geolocation pins and timestamps for deduplication.',
        tech: 'Geospatial Tagging',
      },
      {
        id: 'cloud-processing',
        label: 'Cloud Processing',
        detail: 'Aggregates corridor severity scores and ranks urban zones for municipal action.',
        tech: 'Priority Scoring Engine',
      },
      {
        id: 'dashboard',
        label: 'UrbanPulse Dashboard',
        detail: 'Interactive civic command center displaying corridors, priority hotspots, and incident inspection flows.',
        tech: 'Command Center UI',
      },
    ],
    verifiedPrototypeFeatures: [
      'Multi-tab Command Center SPA (Command Center, Live Map, Fleet, Roads, Traffic, SafeCity, Incidents, Analytics, Predictions, Road AI, AI Advisor, Workflow)',
      'Interactive Google Maps platform integration with markers, corridor polylines, Traffic Layer toggle, and map style switcher',
      'Interactive alert/event triggers (Trigger Live AI Detection, View Evidence, Incident Dossier actions)',
    ],
    proposedOrSimulatedCapabilities: [
      '247 live fleet bus telemetry streams and edge YOLOv8/YOLOv11x road segmentation are client-side simulated visualizations',
      'Full municipal hardware deployment and live camera ingestion remain proposed SIH 2026 architecture',
    ],
    launchLabel: 'LAUNCH URBANPULSE AI',
  },
  {
    id: 'springsage',
    order: '02',
    name: 'SpringSage',
    missionTitle: 'OPERATION SPRINGSAGE',
    category: 'AI/ML, Geospatial Intelligence & Environmental Sustainability',
    liveUrl: 'https://temporary-brisk-obsidian-qw0u4lf.vercel.app/explorer',
    githubUrl: 'https://github.com/nitishsingllla-ai/springsage-ai',
    screenshotUrl: '/assets/screenshots/springsage.jpg',
    artworkUrl: '/assets/art/springsage-valley.jpg',
    summary:
      'An AI/ML-enabled geospatial decision-support system for identifying potential spring recharge zones and prioritizing water conservation interventions in mountainous, rural, and tribal regions.',
    problem:
      'Himalayan and rural mountain communities depend on natural springs that are drying or becoming seasonal, yet field hydrogeological planning lacks accessible terrain-level prioritization tools.',
    solution:
      'Combines terrain elevation, slope, drainage networks, rainfall, land use, and hydrogeological layers inside an interactive geospatial explorer to aid recharge planning.',
    contextNote: 'Deployed prototype includes explicit Demonstration Mode labeling for synthetic Himalayan watershed data.',
    palette: {
      primary: '#50E3D1',
      secondary: '#FFAC60',
      glow: 'rgba(80, 227, 209, 0.35)',
      bgFrom: '#10242b',
      bgTo: '#162c2b',
    },
    technologies: ['Artificial Intelligence', 'Machine Learning', 'GIS', 'Geospatial Analysis', 'Terrain Mapping', 'Environmental Data'],
    architecture: [
      {
        id: 'terrain-gis',
        label: 'Terrain & GIS Layers',
        detail: 'Combines OpenTopoMap/OSM basemaps with elevation contours, slope, and drainage networks.',
        tech: 'Leaflet + Topographic GIS',
      },
      {
        id: 'hydro-features',
        label: 'Hydrogeological Context',
        detail: 'Overlays lineaments, fault zones, lithology, and land-use/land-cover layers.',
        tech: 'Multi-Layer Geospatial Stack',
      },
      {
        id: 'ml-scoring',
        label: 'Recharge Suitability Model',
        detail: 'Proposed AI/ML scoring combines rainfall and terrain factors to highlight conceptual recharge zones.',
        tech: 'AI/ML Decision Support',
      },
      {
        id: 'transect',
        label: 'Transect & Spring Inspector',
        detail: 'Interactive watershed transect viewer and spring detail drawer with vulnerability & discharge trends.',
        tech: 'Hydrogeological Explorer',
      },
    ],
    verifiedPrototypeFeatures: [
      'Interactive Leaflet GIS map using real OpenTopoMap / OpenStreetMap tiles and terrain/satellite/topo basemap switcher',
      '9 toggleable GIS layers (Springs, Elevation Contours, Drainage, Lineaments, Land Use, Lithology, Recharge Heatmap, Interventions, Watershed Boundary) + opacity slider',
      'Working status filters across 42 sample springs (Healthy, Declining, Critical, Dry / Seasonal) and detailed spring vulnerability drawer',
    ],
    proposedOrSimulatedCapabilities: [
      'All 42 Himalayan watershed springs, recharge heatmaps, and vulnerability scores are synthetic demonstration sample records (explicitly badged in-app)',
      'Illustrative recharge zones are conceptual planning visualizations, not verified field hydrogeological findings',
    ],
    launchLabel: 'LAUNCH SPRINGSAGE',
  },
  {
    id: 'nebula',
    order: '03',
    name: 'NEBULA LAB',
    missionTitle: 'OPERATION NEBULA',
    category: 'Generative AI & Large Language Models',
    liveUrl: 'https://nebula-lab-three.vercel.app/',
    screenshotUrl: '/assets/screenshots/nebula.jpg',
    artworkUrl: '/assets/art/nebula-lab.jpg',
    summary:
      'An interactive AI experimentation playground designed to explore large language models, prompt engineering, decoding parameters, and live inference throughput.',
    problem:
      'Developers experimenting with prompts and decoding settings often lack instant visibility into TTFT, token throughput, and side-by-side parameter sensitivity.',
    solution:
      'Provides an LPU-powered LLM playground with live token streaming, system prompt presets, parameter sliders, and real-time latency/throughput analytics.',
    contextNote: 'Live Groq LPU streaming verified on the deployed site (NEBULA v4.0).',
    palette: {
      primary: '#9254DE',
      secondary: '#50E3D1',
      glow: 'rgba(146, 84, 222, 0.4)',
      bgFrom: '#16112b',
      bgTo: '#1c183c',
    },
    technologies: ['Large Language Models', 'Groq LPUs', 'Token Streaming', 'Prompt Engineering', 'Live Analytics'],
    architecture: [
      {
        id: 'prompt-studio',
        label: 'Prompt & Preset Studio',
        detail: 'System instruction presets (Assistant, Architect, Socratic, JSON), starter chips, and token estimator.',
        tech: 'Prompt Configuration',
      },
      {
        id: 'decoding-params',
        label: 'Decoding Controls',
        detail: 'Live controls for Temperature, Top P, Max Output Tokens, and Stop Sequences.',
        tech: 'Inference Parameterization',
      },
      {
        id: 'groq-stream',
        label: 'Groq LPU Inference',
        detail: 'Streams real responses from server-configured Groq LPU models (e.g., Qwen 3.8 27B / DeepSeek) with optional BYOK support.',
        tech: 'Server / BYOK Groq API',
      },
      {
        id: 'telemetry-hud',
        label: 'Live Analytics Panel',
        detail: 'Measures real Time-To-First-Token (TTFT), tokens/sec throughput, generation time, and token counts.',
        tech: 'Inference Telemetry',
      },
    ],
    verifiedPrototypeFeatures: [
      'Real live token streaming via server-configured Groq LPU endpoint (verified streaming responses with live tok/s & TTFT telemetry)',
      'Working decoding parameter controls (Temperature, Top P, Max Output Tokens, Stop Sequences) and system prompt presets',
      'Speed Test, Reasoning, Architecture, and Compare Arena mode navigation plus Live Analytics tabs (Speed, Tokens, Analysis, API)',
    ],
    proposedOrSimulatedCapabilities: [
      'Client-side BYOK key testing requires the visitor to supply their own Groq API key in Settings',
    ],
    launchLabel: 'LAUNCH NEBULA LAB',
  },
  {
    id: 'neuralverse',
    order: '04',
    name: 'NEURALVERSE',
    missionTitle: 'OPERATION NEURALVERSE',
    category: 'Artificial Intelligence & Interactive AI Education',
    liveUrl: 'https://neuralverse-explorer.vercel.app/',
    screenshotUrl: '/assets/screenshots/neuralverse.jpg',
    artworkUrl: '/assets/art/neuralverse-cosmos.jpg',
    summary:
      'An interactive AI exploration platform focused on demystifying transformer and language-model internals through hands-on visual modules.',
    problem:
      'Core LLM mechanics—subword tokenization, high-dimensional embeddings, self-attention matrices, and softmax sampling—feel abstract when taught purely through equations.',
    solution:
      'Breaks the LLM pipeline into five interactive browser modules where learners manipulate tokens, project sentences into 3D space, inspect attention heads, and step through autoregressive prediction.',
    contextNote: 'Interactive educational simulator (LLM Internal OS v2.4).',
    palette: {
      primary: '#FF72B6',
      secondary: '#9254DE',
      glow: 'rgba(255, 114, 182, 0.38)',
      bgFrom: '#1c1028',
      bgTo: '#241438',
    },
    technologies: ['Transformer Concepts', 'BPE Tokenization', '3D Latent Canvas', 'Attention Heatmaps', 'Softmax Sampling'],
    architecture: [
      {
        id: 'tokenizer',
        label: 'Lexical Tokenizer',
        detail: 'Compare BPE (GPT-4), Word-Level, and Character tokenization with token IDs and BOS/EOS markers.',
        tech: 'Subword Segmentation',
      },
      {
        id: 'embeddings',
        label: '3D Latent Manifold',
        detail: 'Project custom sentences into 3D PCA coordinates and inspect nearest semantic cosine neighbors.',
        tech: '3D Embedding Canvas',
      },
      {
        id: 'attention',
        label: 'Multi-Head Attention',
        detail: 'Inspect 4 attention heads with adjustable Softmax temperature, token arcs, and an 11×11 heatmap.',
        tech: 'Attention Matrix UI',
      },
      {
        id: 'prediction',
        label: 'Autoregressive Lab & Pipeline',
        detail: 'Adjust Temperature/Top-K, append next-token candidates, and step through the 8-stage LLM pipeline.',
        tech: 'Educational Simulation',
      },
    ],
    verifiedPrototypeFeatures: [
      'Interactive Lexical Tokenizer switching between BPE, Word-Level, and Character modes with clickable token ID pills',
      'Interactive 3D Latent Manifold canvas supporting 35 concepts across 5 domains and live custom sentence PCA projection',
      'Multi-Head Attention Visualizer (4 heads, 11×11 heatmap), Autoregressive Next-Token Lab, and 8-stage Pipeline inspector',
    ],
    proposedOrSimulatedCapabilities: [
      'Uses deterministic client-side educational heuristics and simulated vocab/PCA/attention distributions rather than running a live 175B parameter model',
    ],
    launchLabel: 'LAUNCH NEURALVERSE',
  },
]

export const CLUB_MEMBERSHIPS: ClubMembership[] = [
  {
    id: 'sharksphere',
    name: 'SharkSphere',
    focus: 'Entrepreneurship & Venture Thinking',
    emblemType: 'shark',
    description:
      'Active member exploring startup ideation, product positioning, business modeling, and entrepreneurial pitch frameworks.',
    accent: '#FFAC60',
  },
  {
    id: 'sdc',
    name: 'Student Development Club',
    focus: 'Software Engineering & Collaborative Builds',
    emblemType: 'dev',
    description:
      'Active member collaborating with peer developers on practical software engineering, web builds, and hands-on coding culture.',
    accent: '#50E3D1',
  },
  {
    id: 'iris',
    name: 'IRIS Club',
    focus: 'Innovation, Research & AI Exploration',
    emblemType: 'iris',
    description:
      'Active member engaging with applied AI exploration, emerging technology discussions, and creative technical experimentation.',
    accent: '#FF72B6',
  },
]

export interface DirectorSlide {
  id: string
  sectionId: CityLocation['id'] | 'hero' | 'closing'
  projectId?: PersonalProject['id']
  title: string
  subtitle: string
  caption: string
  durationSec: number
  accent: string
}

export const DIRECTOR_SEQUENCE: DirectorSlide[] = [
  {
    id: 'intro',
    sectionId: 'about',
    title: 'NITISH SINGLA — PLAYER HEADQUARTERS',
    subtitle: 'Developer | AI Enthusiast | Innovator | Aspiring Entrepreneur',
    caption:
      'From Barnala, Punjab to Newton School of Technology, Pune (B.Tech CSE & AI/ML, 2026–2030) — combining software engineering with entrepreneurial product thinking.',
    durationSec: 8,
    accent: '#FF72B6',
  },
  {
    id: 'skills',
    sectionId: 'skills',
    title: 'THE SKILL GARAGE',
    subtitle: 'Programming · Development · Business & Entrepreneurship',
    caption:
      'Python, Software & Web Development, and AI Project Development paired directly with Entrepreneurship, Product Innovation, and Creative Problem-Solving.',
    durationSec: 8,
    accent: '#FFAC60',
  },
  {
    id: 'contributions',
    sectionId: 'contributions',
    title: 'MISSION HEADQUARTERS — S&AI OPEN SOURCE',
    subtitle: 'S-AI-Projects/30-Days-Of-React · 17 Verified Pull Requests',
    caption:
      'Independent open-source mission dashboard tracking 17 authored pull requests (12 Active Mission open PRs, 5 closed-unmerged, 0 merged) with Playwright verification labs.',
    durationSec: 9,
    accent: '#50E3D1',
  },
  {
    id: 'urbanpulse',
    sectionId: 'projects',
    projectId: 'urbanpulse',
    title: 'PROJECT 01 — OPERATION URBAN PULSE',
    subtitle: 'Smart India Hackathon 2026 Concept (Team Rubix · ID 26124)',
    caption:
      'Turning municipal buses into smart infrastructure monitors with interactive Google Maps corridors, alert triggers, and a conceptual Edge-AI to Dashboard pipeline.',
    durationSec: 8,
    accent: '#FFAC60',
  },
  {
    id: 'springsage',
    sectionId: 'projects',
    projectId: 'springsage',
    title: 'PROJECT 02 — OPERATION SPRINGSAGE',
    subtitle: 'AI/ML Geospatial Springshed Explorer',
    caption:
      'Interactive Leaflet GIS explorer with 9 toggleable hydrogeological layers, terrain basemaps, and spring vulnerability inspection for mountain recharge planning.',
    durationSec: 8,
    accent: '#50E3D1',
  },
  {
    id: 'nebula',
    sectionId: 'projects',
    projectId: 'nebula',
    title: 'PROJECT 03 — OPERATION NEBULA',
    subtitle: 'Live Groq LPU LLM Experimentation Playground',
    caption:
      'Real-time LPU token streaming playground with Temperature/Top-P controls, system prompt presets, and live TTFT & tok/s analytics.',
    durationSec: 8,
    accent: '#9254DE',
  },
  {
    id: 'neuralverse',
    sectionId: 'projects',
    projectId: 'neuralverse',
    title: 'PROJECT 04 — OPERATION NEURALVERSE',
    subtitle: 'Interactive LLM Internals Visualizer',
    caption:
      'Five hands-on visualizers covering BPE tokenization, 3D latent embeddings, multi-head attention heatmaps, softmax prediction, and the 8-stage pipeline.',
    durationSec: 8,
    accent: '#FF72B6',
  },
  {
    id: 'education',
    sectionId: 'education',
    title: 'UNIVERSITY & HALL OF FAME',
    subtitle: 'Newton School of Technology, Pune · 2026–2030',
    caption:
      'First-year B.Tech CSE (AI/ML) student and active member of SharkSphere, Student Development Club, and IRIS Club.',
    durationSec: 7,
    accent: '#FFAC60',
  },
  {
    id: 'contact',
    sectionId: 'contact',
    title: 'COMMUNICATION TOWER — CONNECT',
    subtitle: 'BUILD. INNOVATE. EXPLORE. REPEAT.',
    caption:
      'Explore GitHub, connect on LinkedIn, or switch to Faculty Mode for one-click 10-mark academic rubric evaluation.',
    durationSec: 7,
    accent: '#50E3D1',
  },
]
