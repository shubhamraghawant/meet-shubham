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
  description: string;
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

export const PROFILE = {
  name: 'Shubham Raghawant',
  firstName: 'Shubham',
  monogram: 'SR',
  greetingMarathi: 'नमस्कार!',
  title: 'AI Software Engineer & Distributed Backend Architect',
  subtitle:
    'Java 21 · Spring Boot · Apache Kafka · AWS · Kubernetes · Cursor AI & Agentic Tooling',
  location: 'Pune ↔ Alibag, India',
  timezone: 'Asia/Kolkata',
  motto: "DO WHAT YOU CAN'T",
  mottoAuthor: 'Casey Neistat',
  availability: 'Open to Remote (Global) & Pune Hybrid · SSE / AI',
  githubUsername: 'shubhamraghawant',
  avatarUrl: 'https://avatars.githubusercontent.com/u/93189157?v=4',
  email: 'shubhamraghawant@gmail.com',
  phoneDisplay: '+91 91463 90766',
  phoneE164: '+919146390766',
  whatsappUrl: 'https://wa.me/919146390766',
  bio: 'Java & Spring Boot backend engineer by craft, Cursor-certified AI builder by obsession. Off the clock between Pune and coastal Alibag, I lift 6 days a week, binge tech podcasts, devour books, dissect new hardware & AI launches, and ship playful side ventures.',
  builderNotes: [
    'Mechanical Engineering grad (PCCOE) who pivoted via CDAC into Tier-1 distributed backend engineering.',
    'Founded TAP from an empty repo: ~120K lines, 815+ automated tests, 32 mTLS Kafka topics & AI test authoring.',
    'Cursor AI certified (Dec 2025) and active contributor to Amdocs’ DevPack AI-enabled engineering initiative.',
    'Resolved 80+ production incidents (P1/P2) at 90% SLA & mentored 20+ engineers with a 922-line onboarding runbook.',
    'Runs Trrendzz (~2.5K YouTube subscribers), builds Ghumzo travel experiences & authors “1000+ Why” for curious kids.',
  ],
} as const;

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@shubhamraghawant',
    href: 'https://github.com/shubhamraghawant',
    accent: 'from-zinc-800 to-zinc-950 text-white',
    description: 'Open-source systems, Spring Boot microservices & apps',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/shubham-raghawant',
    href: 'https://www.linkedin.com/in/shubham-raghawant',
    accent: 'from-sky-600 to-blue-700 text-white',
    description: 'Career highlights, AI insights & engineering leadership',
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    handle: '@SRaghawant',
    href: 'https://x.com/SRaghawant',
    accent: 'from-neutral-900 to-black text-white',
    description: 'Tech news reactions, AI launches & quick thoughts',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@raghawant_shubham_rs',
    href: 'https://www.instagram.com/raghawant_shubham_rs/',
    accent: 'from-pink-500 via-rose-500 to-amber-500 text-white',
    description: 'Pune–Alibag life, gym stamina & visual moments',
  },
  {
    id: 'threads',
    label: 'Threads',
    handle: '@raghawant_shubham_rs',
    href: 'https://www.threads.com/@raghawant_shubham_rs',
    accent: 'from-zinc-900 to-neutral-800 text-white',
    description: 'Casual conversations on gadgets, apps & books',
  },
  {
    id: 'bluesky',
    label: 'Bluesky',
    handle: '@sraghawant.bsky.social',
    href: 'https://bsky.app/profile/sraghawant.bsky.social',
    accent: 'from-sky-400 to-blue-600 text-white',
    description: 'Open social feed on tech, dev tooling & ideas',
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'shubhamraghawant@gmail.com',
    href: 'mailto:shubhamraghawant@gmail.com',
    accent: 'from-orange-500 to-rose-500 text-white',
    description: 'Direct inbox for remote / Pune hybrid roles & collabs',
  },
  {
    id: 'phone',
    label: 'Phone & WhatsApp',
    handle: '+91 91463 90766',
    href: 'tel:+919146390766',
    whatsappHref: 'https://wa.me/919146390766',
    accent: 'from-emerald-500 to-teal-600 text-white',
    description: 'Tap to Call, message on WhatsApp, or copy number',
  },
];

export const TECH_RADAR: TechRadarGroup[] = [
  {
    id: 'desk',
    label: 'Daily Gear',
    subtitle: 'My minimal Apple-powered engineering desk & everyday carry',
    items: [
      {
        title: 'MacBook Air M5 + Dual Displays',
        detail: 'Clamshell workstation on a clean all-white dual-motor desk setup.',
        tag: 'macOS',
      },
      {
        title: 'iPhone 16 Pro Max',
        detail: 'Daily driver for photography, mobile AI testing, podcasts & on-the-go commits.',
        tag: 'iOS',
      },
      {
        title: 'Tactile Mechanical Keyboard',
        detail: 'Understated non-gaming aesthetic with crisp, clacky tactile switches.',
        tag: 'Desk Gear',
      },
    ],
  },
  {
    id: 'hardware',
    label: 'Hardware & Gadgets',
    subtitle: 'Always tracking silicon leaps, battery endurance & camera tech',
    items: [
      {
        title: 'Flagship & Compact Smartphones',
        detail: 'Comparing camera pipelines, thermal sustain & compact powerhouses.',
        tag: 'Phones',
      },
      {
        title: 'Smart Rings & Fitness Trackers',
        detail: 'Exploring Apple Watch, WHOOP & sleep/stamina telemetry ecosystems.',
        tag: 'Wearables',
      },
      {
        title: 'Laptops & Custom Silicon',
        detail: 'Performance-per-watt benchmarks, unified memory & crisp displays.',
        tag: 'Silicon',
      },
    ],
  },
  {
    id: 'software',
    label: 'OS & Productivity',
    subtitle: 'Comparing Android & iOS UX polish and zero-friction focus apps',
    items: [
      {
        title: 'Android & iOS Releases',
        detail: 'System animations, Apple Intelligence / Gemini UX & cross-device continuity.',
        tag: 'Mobile OS',
      },
      {
        title: 'macOS & Native Craft',
        detail: 'Exploring SwiftUI + AppKit fluidity — inspired building Tech Richie natively.',
        tag: 'Desktop',
      },
      {
        title: 'Intentional Productivity Apps',
        detail: 'Comparing Apple Reminders, Things, TickTick & custom Pomodoro flows.',
        tag: 'Workflows',
      },
    ],
  },
  {
    id: 'ai',
    label: 'AI Frontier Models',
    subtitle: 'Cursor-certified engineer testing major model launches & MCP tooling',
    items: [
      {
        title: 'Cursor AI & Agentic Coding',
        detail: 'Certified Dec 2025; turning complex multi-service tickets into shipped PRs fast.',
        tag: 'AI Dev',
      },
      {
        title: 'MCP & Knowledge-Backed Agents',
        detail: 'Designing prompt templates, skills & deterministic test harnesses (TAP).',
        tag: 'Agents',
      },
      {
        title: 'On-Device & Zero-Server AI',
        detail: 'Building local-first browser & video synthesis tools without heavy cloud bills.',
        tag: 'Edge AI',
      },
    ],
  },
];

export const PODCASTS: PodcastItem[] = [
  {
    id: 'waveform',
    name: 'Waveform: The MKBHD Podcast',
    hosts: 'Marques Brownlee, Andrew & David',
    vibe: 'Deep hardware teardowns, smartphone camera debates & tech industry shifts',
    topics: ['Smartphones', 'Laptops', 'Silicon', 'EVs'],
    url: 'https://www.youtube.com/@Waveform',
    color: 'from-rose-500 to-orange-500',
  },
  {
    id: 'vergecast',
    name: 'The Vergecast',
    hosts: 'Nilay Patel, David Pierce & Alex Cranz',
    vibe: 'Sharp software critiques, platform wars, OS updates & gadget culture',
    topics: ['Android & iOS', 'AI Policy', 'Gadgets', 'Web'],
    url: 'https://www.theverge.com/the-vergecast',
    color: 'from-violet-600 to-fuchsia-500',
  },
  {
    id: 'gurman',
    name: 'Mark Gurman / Power On',
    hosts: 'Mark Gurman (Bloomberg Tech)',
    vibe: 'Silicon roadmaps, upcoming Apple hardware cycles & next-gen OS intelligence',
    topics: ['Roadmaps', 'Apple Silicon', 'Hardware Leaks', 'iOS / macOS'],
    url: 'https://www.bloomberg.com/account/newsletters/power-on',
    color: 'from-sky-500 to-indigo-600',
  },
];

export const BOOK_SHELF: BookTopic[] = [
  {
    id: 'feel-good',
    title: 'Feel-Good Productivity',
    subtitle: 'Joyful, sustainable systems over hustle burnout',
    spineColor: 'bg-amber-400',
    textColor: 'text-zinc-950',
    note: 'Inspired my open-source FeelGood Productivity app — replacing guilt-driven checklists with calm energy and playful sprints.',
  },
  {
    id: 'systems',
    title: 'Distributed Systems & Architecture',
    subtitle: 'Idempotency, consensus, failure modes & scale',
    spineColor: 'bg-indigo-600',
    textColor: 'text-white',
    note: 'Deep dives into event-driven design, database locking, and fault tolerance that directly power PayFlow, LogLens & TaskPulse.',
  },
  {
    id: 'cosmos-mind',
    title: 'Astronomy, Aviation & Mind',
    subtitle: 'Cosmos, Air Force engineering & cognitive growth',
    spineColor: 'bg-emerald-500',
    textColor: 'text-zinc-950',
    note: 'Fascinated by space, aviation mechanics, meditation (*Waking Up*), botany/bonsai, and training the brain for rapid learning.',
  },
  {
    id: 'why-book',
    title: '1000+ Why (Authoring)',
    subtitle: 'Visual science encyclopaedia for ages 8–12',
    spineColor: 'bg-rose-500',
    textColor: 'text-white',
    note: 'Personally crafting a 200+ page illustrated curiosity book answering 1,000+ "Why?" questions across science, nature & space.',
  },
];

export const CREATOR_VENTURES: CreatorVenture[] = [
  {
    id: 'trrendzz',
    name: 'Trrendzz (YouTube)',
    badge: '~2.5K Subscribers',
    summary:
      'Creator channel sharing snappy gaming, GTA VI, tech & trending short-form entertainment clips.',
    accent: 'border-rose-500/35 bg-rose-500/8',
  },
  {
    id: 'ghumzo',
    name: 'Ghumzo Travel',
    badge: 'Travel Venture',
    summary:
      'Curated group travel concept organizing Goa & Manali getaways with hotels, transit & activities.',
    accent: 'border-amber-500/35 bg-amber-500/8',
  },
  {
    id: 'silent-progress',
    name: 'silent_progress_ps',
    badge: '9:16 Reels Lab',
    summary:
      'Dark, minimal motivational & science-fact vertical Shorts powered by my ReelForge automation engine.',
    accent: 'border-violet-500/35 bg-violet-500/8',
  },
  {
    id: 'encyclopedia',
    name: '1000+ Why Encyclopaedia',
    badge: 'Book Project · Ages 8–12',
    summary:
      '200+ page visual curiosity book mixing illustrations, diagrams & science facts to spark young minds.',
    accent: 'border-emerald-500/35 bg-emerald-500/8',
  },
];

export const CURIOSITY_WHYS: CuriosityWhy[] = [
  {
    topic: 'Astronomy',
    question: 'Why do stars appear to twinkle in the night sky?',
    answer:
      'Starlight bends rapidly as it passes through shifting pockets of warm and cool air in Earth’s atmosphere — planets shine steadier because they appear slightly wider than pinpoint stars.',
  },
  {
    topic: 'Aviation',
    question: 'Why do commercial jets cruise around 35,000 feet?',
    answer:
      'Thinner air at high altitude drastically lowers aerodynamic drag for better fuel burn while keeping aircraft comfortably above most turbulent weather.',
  },
  {
    topic: 'Distributed Tech',
    question: 'Why do payment APIs require idempotency keys?',
    answer:
      'Because mobile networks drop and clients retry! An idempotency key guarantees two identical network retries never charge a customer twice.',
  },
  {
    topic: 'Botany',
    question: 'Why do coastal walks and indoor plants lower stress?',
    answer:
      'Steady natural rhythm, greenery, and rhythmic breathing reduce cortisol and restore directed attention — the same philosophy behind FeelGood Productivity.',
  },
];

export const FITNESS_HABIT = {
  streakLabel: '6 Days / Week · ~90 min Sessions',
  goal: 'Stamina, endurance, cardio (treadmill, cycling, cross-trainer), calisthenics & Sunday recovery.',
  coastalRoutine: 'Alibag morning beach walks, pull-ups, dips, yoga & zero alcohol.',
  days: [
    { day: 'Mon', active: true },
    { day: 'Tue', active: true },
    { day: 'Wed', active: true },
    { day: 'Thu', active: true },
    { day: 'Fri', active: true },
    { day: 'Sat', active: true },
    { day: 'Sun', active: false },
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tap',
    name: 'TAP — AI Test Automation Platform',
    tagline: 'Enterprise Case Study · Founding Engineer & Owner (Amdocs / AT&T)',
    summary:
      'Built from an empty repo to ~120,000 lines covering 815+ automated tests across 11 microservices, 32 mTLS Kafka topics, PostgreSQL, and Playwright UI with LLM-assisted Jira-to-test authoring.',
    category: 'ai',
    badge: 'Enterprise Flagship',
    stack: [
      'Java',
      'Python',
      'LLM Agents & MCP',
      'Kafka (mTLS)',
      'PostgreSQL',
      'Playwright',
      'Jenkins / OpenShift',
    ],
    highlights: [
      'Authored 59% of commits across 723 files & 628-keyword reusable three-tier framework across 10 domains',
      'AI authoring layer turns Jira tickets into dry-run-validated tests using 6 prompt templates & 19-doc KB',
      'Secret-redaction listener guarantees zero JWT, bearer token, or WS-Security leakage in CI logs (41 self-tests)',
      'Daily 6-way parallel Jenkins pipelines on OpenShift with SonarQube & Veracode gates',
    ],
    architectureFlow: [
      'Jira Ticket',
      'LLM Agent + 19-Doc KB',
      '628-Keyword Runner',
      'SOAP/REST + 32 Kafka Topics',
      'Redacted CI Report',
    ],
    featured: true,
    visibilityNote: 'Proprietary Amdocs / AT&T platform — architectural overview shown',
  },
  {
    id: 'payflow',
    name: 'PayFlow',
    tagline: 'Real-Time Payment Processing Microservices & Fraud Engine',
    summary:
      'Asynchronous event-driven payment platform with 3 decoupled Spring Boot microservices communicating over Kafka, powered by an in-memory sliding-window fraud velocity detector.',
    category: 'distributed',
    badge: 'Microservices',
    stack: ['Java 21', 'Spring Boot 3.2', 'Apache Kafka', 'PostgreSQL 16', 'Docker Compose', 'JUnit 5'],
    highlights: [
      'Decoupled payment-service, fraud-detection-service & notification-service via Kafka topics',
      'Concurrent sliding-window rate limiters catching velocity breaches, currency mismatches & anomalies',
      'Strict idempotency keys, ACID state transitions & full audit trail',
    ],
    architectureFlow: [
      'Payment API',
      'Kafka Event Bus',
      'Sliding-Window Fraud Engine',
      'PostgreSQL ACID Ledger',
      'Notification Service',
    ],
    githubUrl: 'https://github.com/shubhamraghawant/payflow',
    featured: true,
  },
  {
    id: 'taskpulse',
    name: 'TaskPulse',
    tagline: 'Distributed Task Scheduling & Worker Coordination Engine',
    summary:
      'Fault-tolerant multi-node task coordinator solving split-brain scheduling via atomic database leader leasing, priority worker pools, exponential backoff retries, and dead-letter queues.',
    category: 'distributed',
    badge: 'Distributed Engine',
    stack: ['Java 21', 'Spring Boot 3.2', 'PostgreSQL 16', 'Docker Compose', 'OpenAPI 3', 'JUnit 5'],
    highlights: [
      'Atomic heartbeat lease (TASK_PULSE_LEADER) prevents duplicate execution across active-active nodes',
      'Priority worker queue (CRITICAL > HIGH > NORMAL > LOW) with graceful thread draining',
      'Resilient retry state machine with exponential backoff and automatic DLQ isolation',
    ],
    architectureFlow: [
      'REST / Cron Submit',
      'Leader Lease Check',
      'Priority Worker Pool',
      'Retry / Exponential Backoff',
      'DLQ & Audit Telemetry',
    ],
    githubUrl: 'https://github.com/shubhamraghawant/taskpulse',
    featured: true,
  },
  {
    id: 'loglens',
    name: 'LogLens',
    tagline: 'Distributed Log Aggregation & Real-Time Alerting Platform',
    summary:
      'Centralized observability pipeline simulating 5 microservices streaming structured logs to Kafka (logs.raw), persisted via batch JDBC with sliding-window threshold alerting.',
    category: 'distributed',
    badge: 'Observability',
    stack: ['Java 21', 'Spring Boot 3.2', 'Apache Kafka', 'PostgreSQL 16', 'Docker Compose', 'OpenAPI 3'],
    highlights: [
      'Ingests structured microservice telemetry through Kafka logs.raw into PostgreSQL',
      'Real-time anomaly detector triggers alerts on >10 errors/min or >3 FATALs/min to logs.alerts',
      'Paginated multi-criteria search REST APIs with 24h error ratios & SRE acknowledgment workflow',
    ],
    architectureFlow: [
      '5 Microservices',
      'Kafka logs.raw',
      'Batch JDBC Sink',
      'Threshold Window Detector',
      'Kafka logs.alerts',
    ],
    githubUrl: 'https://github.com/shubhamraghawant/loglens',
    featured: true,
  },
  {
    id: 'smarthire',
    name: 'SmartHire',
    tagline: 'AI-Powered Full-Stack Job Application Tracker',
    summary:
      'Drag-and-drop React 18 Kanban pipeline backed by Spring Boot 3, JWT security, and a pure-Java skill tokenization & match-scoring engine.',
    category: 'ai',
    badge: 'Full-Stack + AI',
    stack: ['Java 21', 'Spring Boot 3', 'React 18', 'TypeScript', 'Tailwind CSS', 'Spring Security JWT', 'Docker'],
    highlights: [
      'Interactive drag-and-drop Kanban status board with BCrypt + stateless JWT authentication',
      'Pure-Java Match Scoring Engine computes 0–100% JD vs resume score & surfaces missing skills',
      'Multi-stage Docker builds combining Spring Boot API, PostgreSQL & Nginx frontend',
    ],
    architectureFlow: [
      'React Kanban UI',
      'JWT Security Filter',
      'Spring Boot REST API',
      'Token Match Scorer',
      'PostgreSQL Store',
    ],
    githubUrl: 'https://github.com/shubhamraghawant/smarthire',
    featured: true,
  },
  {
    id: 'feelgood-productivity',
    name: 'FeelGood Productivity',
    tagline: 'Playful Pastel Productivity Sanctuary Inspired by Ali Abdaal',
    summary:
      'Mindful productivity workspace blending circadian horizon blocks, interactive blooming botanical habits, water hydration tracker, box breathing, and focus sprints.',
    category: 'fullstack',
    badge: 'Live Web App',
    stack: ['TypeScript', 'React', 'Web Audio', 'Local Persistence', 'GitHub Pages'],
    highlights: [
      'Interactive Blooming Sanctuary plant grows from seed to full lotus with completed intentions',
      '4-4-4-4 Box Breathing reset with ambient audio + 24h circadian rhythm visualizer',
      'Live deployed and publicly usable directly in browser',
    ],
    architectureFlow: [
      'Energy Check-In',
      'Daily Highlight',
      '5m / 25m Flow Sprint',
      'Hydration Tracker',
      'Blooming Sanctuary',
    ],
    githubUrl: 'https://github.com/shubhamraghawant/feelgood-productivity',
    liveUrl: 'https://shubhamraghawant.github.io/feelgood-productivity/',
    featured: true,
  },
  {
    id: 'rentflow',
    name: 'RentFlow',
    tagline: 'Offline-First PWA for Property Rent & Electricity Billing',
    summary:
      'Zero-backend offline-capable mobile web app calculating electricity meter deltas, monthly rent totals, and launching 1-click pre-filled WhatsApp & SMS invoices.',
    category: 'fullstack',
    badge: 'Live Offline PWA',
    stack: ['JavaScript', 'Service Worker PWA', 'LocalStorage', 'WhatsApp & SMS Deep Links'],
    highlights: [
      'Runs 100% offline via Service Worker & installable as a phone home-screen app',
      'Tracks previous/current meter readings with dynamic unit rates & room rent calculations',
      'Instant WhatsApp & SMS bill dispatch with zero server costs',
    ],
    architectureFlow: [
      'Meter Delta Input',
      'Local Bill Calculator',
      'Offline Cache',
      '1-Click WhatsApp/SMS',
    ],
    githubUrl: 'https://github.com/shubhamraghawant/rentflow',
    liveUrl: 'https://shubhamraghawant.github.io/rentflow/',
    featured: true,
  },
  {
    id: 'vidyasphere',
    name: 'Vidyasphere',
    tagline: 'Bilingual Multi-Branch School & Sanstha Management ERP',
    summary:
      'Multi-institution educational management platform supporting English and Marathi interfaces across primary schools and colleges with SQLite WAL storage.',
    category: 'fullstack',
    badge: 'Full-Stack ERP',
    stack: ['Node.js', 'Express 5', 'SQLite (WAL)', 'Tailwind CSS', 'Docker'],
    highlights: [
      'Seamless bilingual toggle between English & मराठी (Marathi)',
      'Unified multi-branch school & college administration backed by Express 5 + SQLite WAL',
      'Backed by 13/13 automated API tests and Dockerized deployment',
    ],
    architectureFlow: [
      'Bilingual UI (EN/MR)',
      'Express 5 REST API',
      'Multi-Branch Auth',
      'SQLite WAL Engine',
    ],
    githubUrl: 'https://github.com/shubhamraghawant/vidyasphere',
  },
  {
    id: 'reelforge',
    name: 'ReelForge & YouTube Clipper',
    tagline: 'Autonomous 9:16 Video Engine + AI Shorts Clipper Studio',
    summary:
      'Dual-engine Python automation suite powering silent_progress_ps & Trrendzz workflows: procedural 9:16 video synthesis, kinetic typography, ambient audio & smart YouTube clipping.',
    category: 'ai',
    badge: 'Lab Build · Python',
    stack: ['Python', 'Procedural Video', 'Kinetic Typography', 'Audio Synth', 'YouTube & IG APIs'],
    highlights: [
      'Generates 100% original 9:16 vertical videos with retention guardrails & synthesized ambient sound',
      'Companion YouTube Clipper studio isolates high-engagement moments into Shorts-ready clips',
      'Automates multi-platform publishing to YouTube Shorts and Instagram Reels',
    ],
    architectureFlow: [
      'Script / Source Video',
      'AI Clip & Visual Synth',
      'Kinetic Typography',
      'Audio Pad Mix',
      'Shorts & Reels Publish',
    ],
    visibilityNote: 'Active local lab project — featured by request',
  },
  {
    id: 'tech-richie',
    name: 'Tech Richie',
    tagline: 'Native macOS Browser with Zero-Server AI Tools',
    summary:
      'Calm, native macOS Apple Silicon browser written in Swift 6 combining Arc-inspired workspace navigation with Dia-style zero-server AI productivity tools.',
    category: 'creative',
    badge: 'Lab Build · Swift 6',
    stack: ['Swift 6', 'SwiftUI', 'AppKit', 'WebKit (WKWebView)', 'GRDB SQLite'],
    highlights: [
      'Native macOS performance built specifically for Apple Silicon (arm64)',
      'Arc-style vertical workspace ergonomics paired with zero-server on-device AI tools',
      'SQLite persistence via GRDB and tested with Swift Testing',
    ],
    architectureFlow: [
      'SwiftUI + AppKit Shell',
      'Workspace Navigator',
      'WKWebView Tabs',
      'Zero-Server AI Layer',
      'GRDB SQLite',
    ],
    visibilityNote: 'Active local macOS Swift build — featured by request',
  },
  {
    id: 'folio',
    name: 'Folio v1 (3D Bookshop Hero)',
    tagline: 'Three.js Interactive 3D Bookshop Experiment',
    summary:
      'Early Three.js & CSS 3D bookshop hero prototype celebrating my love for reading and playful interactive web graphics.',
    category: 'creative',
    badge: '3D Archive',
    stack: ['Three.js', 'Vite', 'HTML', 'CSS'],
    highlights: [
      'Animated rising 3D book shelf hero built directly with Three.js',
      'Predecessor to this Bento + Playful Toybox universe',
    ],
    architectureFlow: ['Three.js Scene', 'CSS Staging', 'Interactive Book Motion'],
    githubUrl: 'https://github.com/shubhamraghawant/folio',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'amdocs-ai',
    role: 'AI Software Engineer (Founding Engineer — TAP & DevPack)',
    company: 'Amdocs · Pune (Agentic Era Transformation)',
    period: '2024 – Present',
    summary:
      'Moved officially into AI Software Engineering; architected & own TAP from an empty repository for AT&T’s order-provisioning stack and contributed to DevPack AI-enabled workflows.',
    metrics: ['~120K LOC', '815+ Tests', '32 Kafka mTLS Topics', 'Cursor AI Certified'],
  },
  {
    id: 'amdocs-swe',
    role: 'Software Engineer — Java Backend',
    company: 'Amdocs · Pune',
    period: 'Jul 2024 – Aug 2026',
    summary:
      'Built and operated Java/Spring Boot activation microservices on AWS & Kubernetes across 10+ zero-rollback release cycles; resolved 80+ production incidents at 90% SLA and mentored 20+ engineers.',
    metrics: ['10+ Zero-Rollback Releases', '80+ Incidents Resolved', '20+ Mentored (~90% Faster Ramp-up)'],
  },
  {
    id: 'amdocs-ase',
    role: 'Associate Software Engineer',
    company: 'Amdocs · Pune',
    period: 'May 2022 – Jul 2024',
    summary:
      'Delivered Java activation components across VFIE & TEF PMX upgrades on AWS and onboarded the Azercell carrier account inside the very first sprint.',
    metrics: ['95% SLA Defect Closure', '98% Release Success', 'Azercell Sprint-1 Delivery'],
  },
];

export const EDUCATION = [
  {
    degree: 'PG Diploma in Advanced Computing (PG-DAC)',
    school: 'CDAC Nagpur',
    period: '2021 – 2022',
    note: 'Pivoted cleanly from mechanical engineering into full-stack & distributed systems engineering.',
  },
  {
    degree: 'B.E. Mechanical Engineering',
    school: 'Pimpri Chinchwad College of Engineering (PCCOE), Pune',
    period: '2016 – 2020',
    note: 'Systems thinking, root-cause discipline & engineering fundamentals.',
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
    quote:
      'Recognised for dramatic technical growth, independent ownership of production issues, and shared with the wider delivery team.',
  },
  {
    source: 'Delivery & Senior Leadership',
    quote:
      'Named a “versatile and diligent developer” & “key developer” with an “excellent learning curve” across solution design & mentoring.',
  },
  {
    source: 'Peers & 20+ Mentees',
    quote:
      'Praised for approachable knowledge transfers, a 922-line onboarding runbook, and organising team-building events.',
  },
];

export const SKILL_GROUPS = [
  {
    group: 'Backend & Distributed',
    items: ['Java 17/21', 'Spring Boot 3', 'Spring MVC / JPA', 'Microservices', 'Event-Driven Systems', 'Idempotency', 'REST & SOAP/OSS-J'],
  },
  {
    group: 'Streaming & Cloud',
    items: ['Apache Kafka (mTLS)', 'AWS', 'Kubernetes', 'OpenShift', 'Docker & Podman', 'PostgreSQL', 'Jenkins & GitHub Actions'],
  },
  {
    group: 'Security & Quality',
    items: ['Spring Security (JWT)', 'Secret Redaction', 'Azure Key Vault', 'JUnit 5 / TDD', 'Playwright', 'SonarQube & Veracode'],
  },
  {
    group: 'AI, Frontend & Native',
    items: ['Cursor AI & MCP', 'LLM Agents & Prompts', 'Python', 'React 18/19 & TypeScript', 'Tailwind CSS', 'Swift 6 / SwiftUI'],
  },
];

export const PLAYFUL_STICKERS = [
  { id: 'motto', emoji: '🎬', label: "DO WHAT YOU CAN'T", bg: 'bg-zinc-900 text-white' },
  { id: 'java', emoji: '☕', label: 'Java 21 & Spring', bg: 'bg-amber-200 text-zinc-950' },
  { id: 'kafka', emoji: '⚡', label: '32 Kafka Topics', bg: 'bg-sky-200 text-zinc-950' },
  { id: 'gym', emoji: '🏋️', label: '6-Day Gym Streak', bg: 'bg-rose-200 text-zinc-950' },
  { id: 'books', emoji: '📚', label: '1000+ Why Author', bg: 'bg-emerald-200 text-zinc-950' },
  { id: 'pods', emoji: '🎧', label: 'Waveform & Vergecast', bg: 'bg-violet-200 text-zinc-950' },
] as const;
