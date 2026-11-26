export interface SocialChannel {
  id:
    | 'instagram'
    | 'x'
    | 'threads'
    | 'bluesky'
    | 'linkedin'
    | 'github'
    | 'email'
    | 'phone';
  label: string;
  handle: string;
  href: string;
  accent: string;
  whatsappHref?: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  summary: string;
  category: 'distributed' | 'ai' | 'fullstack' | 'creative';
  badge: string;
  stack: string[];
  highlights: string[];
  architectureFlow: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  visibilityNote?: string;
}

export interface PodcastItem {
  id: string;
  name: string;
  hosts: string;
  vibe: string;
  topics: string[];
  url: string;
  color: string;
}

export interface TechRadarGroup {
  id: 'desk' | 'hardware' | 'software' | 'ai';
  label: string;
  subtitle: string;
  items: {
    title: string;
    detail: string;
    tag: string;
  }[];
}

export interface BookTopic {
  id: string;
  title: string;
  subtitle: string;
  spineColor: string;
  textColor: string;
  note: string;
}

export interface CreatorVenture {
  id: string;
  name: string;
  badge: string;
  summary: string;
  accent: string;
}

export interface CuriosityWhy {
  question: string;
  answer: string;
  topic: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  summary: string;
  metrics: string[];
}

const BASE_URL = import.meta.env.BASE_URL || '/';

export const PROFILE = {
  name: 'Shubham Raghawant',
  firstName: 'Shubham',
  monogram: 'SR',
  greetingMarathi: 'नमस्कार!',
  title: 'AI Software Engineer & Distributed Backend Architect',
  subtitle: 'Java 21 · Spring Boot · Kafka · AWS · Kubernetes · Cursor AI',
  location: 'Pune ↔ Alibag, India',
  timezone: 'Asia/Kolkata',
  motto: "DO WHAT YOU CAN'T",
  mottoAuthor: 'Casey Neistat',
  availability: 'Remote (Global) & Pune Hybrid · SSE / AI',
  githubUsername: 'shubhamraghawant',
  avatarUrl: `${BASE_URL}images/shubham-avatar.jpg`,
  heroPhotoUrl: `${BASE_URL}images/shubham-trek.jpg`,
  email: 'shubhamraghawant@gmail.com',
  phoneDisplay: '+91 91463 90766',
  phoneE164: '+919146390766',
  whatsappUrl: 'https://wa.me/919146390766',
  bio: 'Java & Spring Boot engineer building AI-assisted tools and high-throughput systems. Off the clock: 6-day gym sessions, tech gadgets, podcasts, books, and trails.',
  builderNotes: [
    'Mechanical Engineering grad (PCCOE) who pivoted via CDAC into Tier-1 distributed systems.',
    'Founded TAP from an empty repo: ~120K lines, 815+ tests, 32 mTLS Kafka topics & AI authoring.',
    'Cursor AI certified (Dec 2025) & contributor to Amdocs’ DevPack AI engineering initiative.',
    'Resolved 80+ production incidents at 90% SLA & mentored 20+ engineers (~90% faster onboarding).',
    'Runs Trrendzz (~2.5K YouTube subs), builds Ghumzo travel & writes “1000+ Why” for kids.',
  ],
} as const;

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@shubhamraghawant',
    href: 'https://github.com/shubhamraghawant',
    accent: 'from-zinc-800 to-zinc-950 text-white',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/shubham-raghawant',
    href: 'https://www.linkedin.com/in/shubham-raghawant',
    accent: 'from-sky-600 to-blue-700 text-white',
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    handle: '@SRaghawant',
    href: 'https://x.com/SRaghawant',
    accent: 'from-neutral-900 to-black text-white',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@raghawant_shubham_rs',
    href: 'https://www.instagram.com/raghawant_shubham_rs/',
    accent: 'from-pink-500 via-rose-500 to-amber-500 text-white',
  },
  {
    id: 'threads',
    label: 'Threads',
    handle: '@raghawant_shubham_rs',
    href: 'https://www.threads.com/@raghawant_shubham_rs',
    accent: 'from-zinc-900 to-neutral-800 text-white',
  },
  {
    id: 'bluesky',
    label: 'Bluesky',
    handle: '@sraghawant.bsky.social',
    href: 'https://bsky.app/profile/sraghawant.bsky.social',
    accent: 'from-sky-400 to-blue-600 text-white',
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'shubhamraghawant@gmail.com',
    href: 'mailto:shubhamraghawant@gmail.com',
    accent: 'from-orange-500 to-rose-500 text-white',
  },
  {
    id: 'phone',
    label: 'Phone & WhatsApp',
    handle: '+91 91463 90766',
    href: 'tel:+919146390766',
    whatsappHref: 'https://wa.me/919146390766',
    accent: 'from-emerald-500 to-teal-600 text-white',
  },
];

export const TECH_RADAR: TechRadarGroup[] = [
  {
    id: 'desk',
    label: 'Daily Gear',
    subtitle: 'Minimal Apple workstation & everyday carry',
    items: [
      { title: 'MacBook Air M5 + Dual Displays', detail: 'All-white dual-motor desk clamshell setup.', tag: 'macOS' },
      { title: 'iPhone 16 Pro Max', detail: 'Daily camera, podcasts, AI testing & commits.', tag: 'iOS' },
      { title: 'Tactile Mechanical Keyboard', detail: 'Understated clacky board, zero gaming RGB.', tag: 'Desk' },
    ],
  },
  {
    id: 'hardware',
    label: 'Hardware',
    subtitle: 'Tracking silicon leaps, phones & wearables',
    items: [
      { title: 'Flagship & Compact Phones', detail: 'Camera pipelines, thermal sustain & efficiency.', tag: 'Phones' },
      { title: 'Smart Rings & Watches', detail: 'Apple Watch, WHOOP & stamina telemetry.', tag: 'Wearables' },
      { title: 'Apple Silicon & Laptops', detail: 'Performance-per-watt & unified memory.', tag: 'Silicon' },
    ],
  },
  {
    id: 'software',
    label: 'OS & Apps',
    subtitle: 'Android/iOS design & focused workflows',
    items: [
      { title: 'Android & iOS Releases', detail: 'Fluid motion, on-device AI & ecosystem UX.', tag: 'Mobile' },
      { title: 'macOS Native Craft', detail: 'SwiftUI + AppKit fluidity (inspired Tech Richie).', tag: 'Desktop' },
      { title: 'Focus & Task Tools', detail: 'Apple Reminders, Things, TickTick & timers.', tag: 'Apps' },
    ],
  },
  {
    id: 'ai',
    label: 'AI Models',
    subtitle: 'Cursor-certified testing of new AI launches',
    items: [
      { title: 'Cursor AI & Coding Agents', detail: 'Multi-file refactoring & rapid shipping.', tag: 'Certified' },
      { title: 'MCP & Test Agents', detail: 'Knowledge-backed deterministic validation (TAP).', tag: 'Agents' },
      { title: 'Zero-Server Edge AI', detail: 'Local browser & video automation tools.', tag: 'Local AI' },
    ],
  },
];

export const PODCASTS: PodcastItem[] = [
  {
    id: 'waveform',
    name: 'Waveform: The MKBHD Podcast',
    hosts: 'Marques Brownlee, Andrew & David',
    vibe: 'Hardware teardowns, camera shootouts & tech culture',
    topics: ['Phones', 'Laptops', 'Silicon'],
    url: 'https://www.youtube.com/@Waveform',
    color: 'from-zinc-900 via-zinc-800 to-zinc-950',
  },
  {
    id: 'vergecast',
    name: 'The Vergecast',
    hosts: 'Nilay Patel, David Pierce & Alex Cranz',
    vibe: 'OS platform debates, gadgets & consumer software critiques',
    topics: ['Android & iOS', 'AI Policy', 'Gadgets'],
    url: 'https://www.theverge.com/the-vergecast',
    color: 'from-slate-800 via-indigo-950 to-zinc-950',
  },
  {
    id: 'gurman',
    name: 'Mark Gurman / Power On',
    hosts: 'Mark Gurman (Bloomberg Tech)',
    vibe: 'Silicon roadmaps, upcoming devices & next-gen intelligence',
    topics: ['Roadmaps', 'Apple Silicon', 'Hardware'],
    url: 'https://www.bloomberg.com/account/newsletters/power-on',
    color: 'from-neutral-900 via-sky-950 to-zinc-950',
  },
];

export const BOOK_SHELF: BookTopic[] = [
  {
    id: 'feel-good',
    title: 'Feel-Good Productivity',
    subtitle: 'Joyful systems over burnout',
    spineColor: 'bg-zinc-900 dark:bg-zinc-100',
    textColor: 'text-white dark:text-zinc-950',
    note: 'Inspired my open-source FeelGood Productivity app — calm energy and playful focus sprints.',
  },
  {
    id: 'systems',
    title: 'Distributed Systems',
    subtitle: 'Idempotency & scale',
    spineColor: 'bg-sky-600',
    textColor: 'text-white',
    note: 'Event-driven design, leasing & fault tolerance that power PayFlow, LogLens & TaskPulse.',
  },
  {
    id: 'cosmos-mind',
    title: 'Cosmos, Aviation & Mind',
    subtitle: 'Astronomy, Air Force & focus',
    spineColor: 'bg-emerald-600',
    textColor: 'text-white',
    note: 'Curious about astronomy, aviation, botany/bonsai, meditation (Waking Up) & cognitive growth.',
  },
  {
    id: 'why-book',
    title: '1000+ Why (Authoring)',
    subtitle: 'Visual kids encyclopaedia',
    spineColor: 'bg-indigo-600',
    textColor: 'text-white',
    note: 'Crafting a 200+ page illustrated book answering 1,000+ science & nature questions for ages 8–12.',
  },
];

export const CREATOR_VENTURES: CreatorVenture[] = [
  {
    id: 'trrendzz',
    name: 'Trrendzz',
    badge: '~2.5K YT Subs',
    summary: 'Gaming, GTA VI, tech & trending short-form entertainment clips.',
    accent: 'border-theme bg-[var(--bg-elevated)]',
  },
  {
    id: 'ghumzo',
    name: 'Ghumzo',
    badge: 'Group Travel',
    summary: 'Curated Goa & Manali group getaways with transit, stays & experiences.',
    accent: 'border-theme bg-[var(--bg-elevated)]',
  },
  {
    id: 'silent-progress',
    name: 'silent_progress_ps',
    badge: '9:16 Reels',
    summary: 'Minimal motivational & science-fact Shorts built with ReelForge.',
    accent: 'border-theme bg-[var(--bg-elevated)]',
  },
  {
    id: 'encyclopedia',
    name: '1000+ Why Book',
    badge: 'Ages 8–12',
    summary: '200+ page illustrated science & curiosity encyclopaedia in progress.',
    accent: 'border-theme bg-[var(--bg-elevated)]',
  },
];

export const CURIOSITY_WHYS: CuriosityWhy[] = [
  {
    topic: 'Astronomy',
    question: 'Why do stars twinkle while planets shine steady?',
    answer:
      'Pinpoint starlight bends across shifting pockets of warm & cool air in Earth’s atmosphere; closer planets have wider apparent disks that average out the shimmer.',
  },
  {
    topic: 'Aviation',
    question: 'Why do jets cruise near 35,000 feet?',
    answer:
      'Thinner high-altitude air slashes aerodynamic drag for fuel efficiency while keeping cabins comfortably above most storms.',
  },
  {
    topic: 'Systems',
    question: 'Why do payment APIs require idempotency keys?',
    answer:
      'Networks drop and clients retry — idempotency keys ensure a repeated request never double-charges a user.',
  },
  {
    topic: 'Botany',
    question: 'Why do greenery and coastal walks reset focus?',
    answer:
      'Natural rhythm lowers cortisol and restores directed attention — fueling calm, sustainable productivity.',
  },
];

export const FITNESS_HABIT = {
  streakLabel: '6 Days / Week · ~90m',
  summary: 'Cardio, calisthenics, stamina & Alibag beach walks. Rest on Sunday. Zero alcohol.',
  days: [
    { day: 'M', active: true },
    { day: 'T', active: true },
    { day: 'W', active: true },
    { day: 'T', active: true },
    { day: 'F', active: true },
    { day: 'S', active: true },
    { day: 'S', active: false },
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tap',
    name: 'TAP — AI Test Automation Platform',
    tagline: 'Founding Engineer & Owner · Amdocs / AT&T',
    summary:
      '~120K-line AI-assisted test platform covering 815+ automated tests across 11 microservices, 32 mTLS Kafka topics & secret-redacted CI.',
    category: 'ai',
    badge: 'Enterprise Flagship',
    stack: ['Java', 'Python', 'LLM Agents & MCP', 'Kafka (mTLS)', 'PostgreSQL', 'Playwright', 'OpenShift'],
    highlights: [
      'Authored 59% of commits across 723 files & 628-keyword three-tier framework',
      'LLM authoring layer turns Jira tickets into dry-run-validated automated tests',
      'Secret-redaction listener guarantees zero JWT/token leakage in CI logs',
    ],
    architectureFlow: ['Jira Ticket', 'LLM Agent + KB', '628-Keyword Runner', '32 Kafka Topics', 'Redacted CI'],
    featured: true,
    visibilityNote: 'Proprietary enterprise platform — architecture summary shown',
  },
  {
    id: 'payflow',
    name: 'PayFlow',
    tagline: 'Real-Time Payment Microservices & Fraud Engine',
    summary:
      'Three decoupled Spring Boot microservices over Kafka with in-memory sliding-window fraud velocity detection and ACID idempotency.',
    category: 'distributed',
    badge: 'Microservices',
    stack: ['Java 21', 'Spring Boot 3.2', 'Apache Kafka', 'PostgreSQL 16', 'Docker Compose'],
    highlights: [
      'Decoupled payment, fraud-detection & notification services via Kafka',
      'Sliding-window rate limiters catch velocity spikes & currency anomalies',
      'Strict idempotency keys & resilient state transitions',
    ],
    architectureFlow: ['Payment API', 'Kafka Bus', 'Sliding-Window Fraud', 'PostgreSQL ACID', 'Notify'],
    githubUrl: 'https://github.com/shubhamraghawant/payflow',
    featured: true,
  },
  {
    id: 'taskpulse',
    name: 'TaskPulse',
    tagline: 'Distributed Task Scheduling & Leader Leasing',
    summary:
      'Multi-node task coordinator preventing split-brain runs via atomic DB leader leases, priority worker pools, exponential backoff & DLQ.',
    category: 'distributed',
    badge: 'Distributed Engine',
    stack: ['Java 21', 'Spring Boot 3.2', 'PostgreSQL 16', 'Docker Compose', 'OpenAPI 3'],
    highlights: [
      'Atomic DB heartbeat lease (TASK_PULSE_LEADER) prevents duplicate execution',
      'Priority queue (CRITICAL > HIGH > NORMAL > LOW) with graceful draining',
      'Exponential backoff retries & automatic dead-letter queue isolation',
    ],
    architectureFlow: ['Cron / API', 'Leader Lease', 'Priority Pool', 'Backoff Retry', 'DLQ'],
    githubUrl: 'https://github.com/shubhamraghawant/taskpulse',
    featured: true,
  },
  {
    id: 'smarthire',
    name: 'SmartHire',
    tagline: 'AI-Powered Full-Stack Job Application Tracker',
    summary:
      'React 18 drag-and-drop Kanban pipeline backed by Spring Boot 3, stateless JWT auth, and a pure-Java resume-JD match scorer.',
    category: 'ai',
    badge: 'Full-Stack + AI',
    stack: ['Java 21', 'Spring Boot 3', 'React 18', 'TypeScript', 'JWT', 'Docker'],
    highlights: [
      'Kanban board with BCrypt + stateless JWT authentication',
      'Pure-Java tokenizer scores 0–100% JD-resume match & surfaces missing skills',
      'Multi-stage Docker builds with PostgreSQL & Nginx',
    ],
    architectureFlow: ['React Kanban', 'JWT Filter', 'Spring Boot API', 'Token Scorer', 'PostgreSQL'],
    githubUrl: 'https://github.com/shubhamraghawant/smarthire',
    featured: true,
  },
  {
    id: 'feelgood-productivity',
    name: 'FeelGood Productivity',
    tagline: 'Mindful Pastel Productivity Web App',
    summary:
      'Circadian timeline, blooming botanical habit plant, water tracker, 4-4-4-4 box breathing & focus sprint timer inspired by Ali Abdaal.',
    category: 'fullstack',
    badge: 'Live Web App',
    stack: ['TypeScript', 'React', 'Web Audio', 'GitHub Pages'],
    highlights: [
      'Blooming Sanctuary plant grows as daily intentions complete',
      'Box breathing audio cues + circadian energy check-ins',
      'Live deployed and interactive in browser',
    ],
    architectureFlow: ['Energy Check', 'Highlight', 'Focus Sprint', 'Hydrate', 'Bloom'],
    githubUrl: 'https://github.com/shubhamraghawant/feelgood-productivity',
    liveUrl: 'https://shubhamraghawant.github.io/feelgood-productivity/',
    featured: true,
  },
  {
    id: 'rentflow',
    name: 'RentFlow',
    tagline: 'Offline-First Billing PWA + WhatsApp Dispatch',
    summary:
      'Zero-backend mobile PWA tracking electricity meter deltas, computing rent invoices, and launching 1-tap WhatsApp & SMS bills.',
    category: 'fullstack',
    badge: 'Live Offline PWA',
    stack: ['JavaScript', 'Service Worker PWA', 'LocalStorage', 'WhatsApp API'],
    highlights: [
      'Installable offline PWA via Service Worker',
      'Computes meter reading deltas & room rent locally',
      '1-click pre-filled WhatsApp & SMS invoice dispatch',
    ],
    architectureFlow: ['Meter Input', 'Local Calc', 'Offline Cache', 'WhatsApp/SMS'],
    githubUrl: 'https://github.com/shubhamraghawant/rentflow',
    liveUrl: 'https://shubhamraghawant.github.io/rentflow/',
    featured: true,
  },
  {
    id: 'loglens',
    name: 'LogLens',
    tagline: 'Distributed Log Aggregation & Alerting',
    summary:
      'Centralized observability pipeline streaming 5 microservices to Kafka (logs.raw) with sliding-window threshold alerting to logs.alerts.',
    category: 'distributed',
    badge: 'Observability',
    stack: ['Java 21', 'Spring Boot 3.2', 'Apache Kafka', 'PostgreSQL 16'],
    highlights: [
      'Batch JDBC log ingestion via Kafka logs.raw',
      'Triggers alerts on >10 errors/min or >3 FATALs/min',
      'Paginated REST queries & SRE acknowledgment APIs',
    ],
    architectureFlow: ['5 Services', 'Kafka logs.raw', 'Batch JDBC', 'Window Alert', 'logs.alerts'],
    githubUrl: 'https://github.com/shubhamraghawant/loglens',
  },
  {
    id: 'vidyasphere',
    name: 'Vidyasphere',
    tagline: 'Bilingual Multi-Branch School ERP (EN / मराठी)',
    summary:
      'Multi-institution education portal supporting English & Marathi interfaces backed by Express 5 and SQLite WAL storage.',
    category: 'fullstack',
    badge: 'Full-Stack ERP',
    stack: ['Node.js', 'Express 5', 'SQLite WAL', 'Tailwind CSS', 'Docker'],
    highlights: [
      'Seamless English & मराठी (Marathi) UI toggle',
      'Multi-branch school/college hierarchy & 13/13 passing API tests',
    ],
    architectureFlow: ['Bilingual UI', 'Express 5 API', 'SQLite WAL'],
    githubUrl: 'https://github.com/shubhamraghawant/vidyasphere',
  },
  {
    id: 'reelforge',
    name: 'ReelForge & YouTube Clipper',
    tagline: 'Autonomous 9:16 Video Engine + Shorts Clipper',
    summary:
      'Python automation engine generating procedural 9:16 videos, kinetic typography, ambient audio & smart YouTube Shorts clipping.',
    category: 'ai',
    badge: 'Lab Build · Python',
    stack: ['Python', 'Video Synth', 'Audio Synth', 'YouTube & IG APIs'],
    highlights: [
      'Generates original 9:16 Shorts/Reels with retention guardrails',
      'Companion YouTube Clipper extracts highlight clips automatically',
    ],
    architectureFlow: ['Source / Script', 'AI Clip & Visuals', 'Audio Mix', 'Auto Publish'],
    visibilityNote: 'Active local lab project',
  },
  {
    id: 'tech-richie',
    name: 'Tech Richie',
    tagline: 'Native macOS Swift 6 Browser + Zero-Server AI',
    summary:
      'Apple Silicon native browser combining Arc-style workspace ergonomics with on-device AI tools using SwiftUI, AppKit, WebKit & GRDB.',
    category: 'creative',
    badge: 'Lab Build · Swift 6',
    stack: ['Swift 6', 'SwiftUI', 'AppKit', 'WebKit', 'GRDB SQLite'],
    highlights: [
      'Apple Silicon native performance with Swift 6 & SwiftUI',
      'Arc-inspired spaces + zero-server AI productivity tools',
    ],
    architectureFlow: ['SwiftUI Shell', 'WKWebView', 'Zero-Server AI', 'GRDB SQLite'],
    visibilityNote: 'Active local macOS project',
  },
  {
    id: 'folio',
    name: 'Folio v1 (3D Bookshop)',
    tagline: 'Three.js 3D Bookshop Hero Prototype',
    summary:
      'Interactive Three.js rising 3D bookshop experiment celebrating my love of reading.',
    category: 'creative',
    badge: '3D Archive',
    stack: ['Three.js', 'Vite', 'CSS'],
    highlights: ['Interactive 3D book stack hero in Three.js'],
    architectureFlow: ['Three.js Scene', 'Book Motion'],
    githubUrl: 'https://github.com/shubhamraghawant/folio',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'amdocs-ai',
    role: 'AI Software Engineer (TAP & DevPack)',
    company: 'Amdocs · Pune',
    period: '2024 – Present',
    summary:
      'Founding engineer & owner of TAP (~120K LOC, 815+ tests, LLM Jira-to-test authoring) and contributor to DevPack AI workflows.',
    metrics: ['~120K LOC', '815+ Tests', 'Cursor AI Certified'],
  },
  {
    id: 'amdocs-swe',
    role: 'Software Engineer — Java Backend',
    company: 'Amdocs · Pune',
    period: 'Jul 2024 – Aug 2026',
    summary:
      'Shipped AWS/Kubernetes Java microservices across 10+ zero-rollback releases, resolved 80+ incidents at 90% SLA & mentored 20+ engineers.',
    metrics: ['10+ Releases', '80+ Incidents', '20+ Mentored'],
  },
  {
    id: 'amdocs-ase',
    role: 'Associate Software Engineer',
    company: 'Amdocs · Pune',
    period: 'May 2022 – Jul 2024',
    summary:
      'Built Java activation services for VFIE & TEF PMX upgrades and delivered Azercell carrier onboarding in sprint 1.',
    metrics: ['95% SLA', '98% Release Rate'],
  },
];

export const EDUCATION = [
  {
    degree: 'PG Diploma in Advanced Computing (PG-DAC)',
    school: 'CDAC Nagpur',
    period: '2021 – 2022',
    note: 'Pivoted from mechanical engineering into distributed software systems.',
  },
  {
    degree: 'B.E. Mechanical Engineering',
    school: 'PCCOE, Pune',
    period: '2016 – 2020',
    note: 'Engineering fundamentals & root-cause problem solving.',
  },
];

export const CERTIFICATIONS = [
  'Cursor AI Learning & Certification (Dec 2025)',
  'Kubernetes for Java Developers',
  'Java: Lambdas and Streams',
  'How to Train Your Brain for Maximum Growth',
];

export const RECOGNITION = [
  {
    source: 'Client Leadership (Azercell ADL)',
    quote: 'Praised for steep technical growth & independent issue ownership across delivery.',
  },
  {
    source: 'Senior Leadership',
    quote: 'Named “key developer” & “versatile engineer” for solution design & onboarding.',
  },
  {
    source: 'Peers & 20+ Mentees',
    quote: 'Appreciated for clear KTs, a 922-line onboarding runbook & team-building.',
  },
];

export const SKILL_GROUPS = [
  {
    group: 'Backend',
    items: ['Java 17/21', 'Spring Boot 3', 'Microservices', 'Idempotency', 'REST & SOAP'],
  },
  {
    group: 'Cloud & Kafka',
    items: ['Apache Kafka (mTLS)', 'AWS', 'Kubernetes', 'OpenShift', 'Docker', 'PostgreSQL'],
  },
  {
    group: 'Security & CI',
    items: ['Spring Security JWT', 'Secret Redaction', 'JUnit 5', 'Playwright', 'Jenkins', 'SonarQube'],
  },
  {
    group: 'AI & Frontend',
    items: ['Cursor AI & MCP', 'LLM Agents', 'Python', 'React & TypeScript', 'Tailwind CSS', 'Swift 6'],
  },
];

export const PLAYFUL_STICKERS = [
  { id: 'motto', emoji: '🎬', label: "DO WHAT YOU CAN'T", bg: 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950' },
  { id: 'gym', emoji: '🏋️', label: '6-Day Gym', bg: 'bg-[var(--bg-elevated)] text-[var(--text-primary)]' },
  { id: 'books', emoji: '📚', label: '1000+ Why', bg: 'bg-[var(--bg-elevated)] text-[var(--text-primary)]' },
  { id: 'pods', emoji: '🎧', label: 'Tech Pods', bg: 'bg-[var(--bg-elevated)] text-[var(--text-primary)]' },
] as const;
