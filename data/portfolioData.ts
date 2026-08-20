export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  category: 'Full-Stack' | 'Web' | 'Mobile' | 'AI & Cloud';
  featured: boolean;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  backendUrl?: string;
  metrics?: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Full-time' | 'Contract' | 'Freelance' | 'Internship';
  description: string;
  responsibilities: string[];
  technologies: string[];
  current?: boolean;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: {
    name: string;
    level: 'Expert' | 'Advanced' | 'Proficient';
    iconName: string;
    description?: string;
  }[];
}

export interface PlayStoreApp {
  id: string;
  name: string;
  category: string;
  icon: string;
  banner?: string;
  rating: number;
  reviewsCount: string;
  downloads: string;
  description: string;
  playStoreUrl: string;
  technologies: string[];
  features: string[];
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientTitle: string;
  clientAvatar?: string;
  project: string;
  platform: 'Upwork' | 'Fiverr' | 'Direct Client' | 'Company';
  rating: number;
  feedback: string;
  country: string;
}

export const DEVELOPER_PROFILE = {
  name: 'Muhammad Maaz',
  title: 'Full-Stack Software Engineer',
  experienceYears: '4+',
  location: 'Pakistan (UTC+5)',
  email: 'muhammadmaaz.dev@gmail.com',
  phone: '+92 341 7012094',
  whatsappUrl: 'https://wa.me/923417012094',
  githubUrl: 'https://github.com/muhammadmaaz-2k5',
  linkedinUrl: 'https://www.linkedin.com/in/muhammad-maaz-a9277435b/',
  playStoreUrl: 'https://play.google.com/store/apps/dev?id=5655508438167941730',
  avatarImage: '/images/avatar.jpg',
  ogImage: '/images/og_banner.jpg',
  bioShort: 'Architecting high-scale web platforms, real-time distributed systems, and cross-platform mobile apps with modern engineering standards.',
  bioDetailed: 'Full-Stack Software Engineer with 4+ years of hands-on experience building resilient web applications, enterprise ERP/POS systems, real-time multiplayer platforms, and published Android applications. Proven track record across fast-paced startup teams, enterprise environments, and top-rated freelance engagements on Upwork & Fiverr.',
  availability: 'Available for Full-time Roles & High-Impact Projects',
  stats: [
    { label: 'Years Experience', value: '4+', suffix: '' },
    { label: 'Projects Shipped', value: '35+', suffix: '' },
    { label: 'Play Store Apps', value: '5+', suffix: '' },
    { label: 'Client Satisfaction', value: '100%', suffix: '' },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'spark-zone',
    role: 'Full-Stack Software Engineer',
    company: 'Spark Zone Technologies',
    location: 'On-site',
    period: '2023 — Present',
    type: 'Full-time',
    current: true,
    description: 'Leading full-cycle architecture and development of scalable enterprise web platforms, REST/GraphQL APIs, and mission-critical cloud integrations.',
    responsibilities: [
      'Architected and deployed high-performance microservices and monolithic web applications using Next.js, Node.js, Nest.js, and PostgreSQL.',
      'Designed real-time data pipelines using WebSockets and Redis caching, cutting server latency by 40%.',
      'Implemented automated CI/CD workflows with Docker, GitHub Actions, and AWS deployments.',
      'Collaborated closely with cross-functional product and UI/UX design teams to ensure accessible, pixel-perfect user experiences.',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Nest.js', 'PostgreSQL', 'Docker', 'Redis', 'AWS', 'Tailwind CSS'],
  },
  {
    id: 'freelance',
    role: 'Full-Stack Developer',
    company: 'Freelance (Upwork & Fiverr)',
    location: 'Remote (Global Clients)',
    period: '2021 — Present',
    type: 'Freelance',
    description: 'Delivering end-to-end full-stack software solutions, custom SaaS platforms, mobile applications, and payment gateway integrations for international clients.',
    responsibilities: [
      'Successfully completed 25+ custom web & mobile projects with 100% 5-star client ratings.',
      'Built custom e-commerce and point-of-sale platforms with Stripe and PayPal checkout flows.',
      'Developed cross-platform mobile apps with Flutter & native Android integrations published to the Google Play Store.',
      'Provided end-to-end consulting on database optimization, API security, and deployment pipelines.',
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'Express.js', 'Laravel', 'Flutter', 'MongoDB', 'MySQL', 'Stripe', 'WebSockets'],
  },
  {
    id: 'zidio',
    role: 'MERN Stack Developer Intern',
    company: 'Zidio Development',
    location: 'Remote / Hybrid',
    period: '2022 — 2023',
    type: 'Internship',
    description: 'Developed modern full-stack web applications utilizing MongoDB, Express.js, React, and Node.js with a strong focus on clean code and RESTful API architecture.',
    responsibilities: [
      'Built responsive dashboard modules, user authentication (JWT), and role-based access control systems.',
      'Integrated third-party APIs and created optimized aggregation pipelines in MongoDB.',
      'Participated in daily agile standups, code reviews, and performance profiling.',
    ],
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JavaScript (ES6+)', 'Bootstrap', 'REST APIs', 'Git'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'notion-ai-clone',
    title: 'Notion AI Clone',
    tagline: 'AI-Powered Collaborative Workspace & Rich Document Editor',
    description: 'An advanced full-stack Notion clone featuring real-time collaborative document editing, AI-assisted content generation, multi-level nested page hierarchies, dark/light themes, and instant search indexing.',
    image: '/images/notion_ai.jpg',
    category: 'Full-Stack',
    featured: true,
    tags: ['Next.js 14', 'React', 'TypeScript', 'Tailwind CSS', 'OpenAI API', 'Convex / Node.js', 'Edge Functions'],
    liveUrl: 'https://notion-ai-clone-livid.vercel.app/',
    metrics: 'Sub-50ms editor responsiveness & streaming AI generation',
    highlights: [
      'AI prompt integration directly inside block-based rich text editor',
      'Nested drag-and-drop hierarchy with infinite depth',
      'Cover image management and custom emoji icon picker',
      'Zero-latency live synchronisation and markdown export',
    ],
  },
  {
    id: 'pakchess',
    title: 'PakChess — Real-Time Multiplayer Chess',
    tagline: 'Distributed Real-Time Chess Engine with WebSocket Infrastructure',
    description: 'A competitive real-time multiplayer chess platform engineered with custom WebSocket protocol, move validation, live spectator modes, player rating systems, and game replay analyzer.',
    image: '/images/pakchess.jpg',
    category: 'Full-Stack',
    featured: true,
    tags: ['React', 'TypeScript', 'Node.js', 'WebSockets (ws)', 'Chess.js', 'Tailwind CSS', 'Render / Vercel'],
    liveUrl: 'https://pakchess.vercel.app',
    githubUrl: 'https://github.com/muhammadmaaz-2k5/PAK-CHESS',
    backendUrl: 'https://pak-chess.onrender.com',
    metrics: 'Real-time WebSocket synchronization < 30ms latency',
    highlights: [
      'Bidirectional WebSocket game state management with automatic reconnects',
      'Chess engine move legality validation, FEN parsing, and timer clocks',
      'Live matchmaking lobby with spectator rooms and game chat',
      'Responsive interactive cyber-themed chessboard with smooth piece animation',
    ],
  },
  {
    id: 'foodpanda-clone',
    title: 'Foodpanda Clone — Food Delivery Platform',
    tagline: 'Comprehensive On-Demand Food Ordering & Restaurant SaaS',
    description: 'A full-scale food delivery web application replicating complete on-demand customer journeys: dynamic restaurant catalog, custom meal modifiers, live order tracking, and cart management.',
    image: '/images/foodpanda.jpg',
    category: 'Web',
    featured: true,
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Redux Toolkit', 'Stripe'],
    liveUrl: 'https://frontend-phi-one-74.vercel.app',
    githubUrl: 'https://github.com/muhammadmaaz-2k5/FOODPANDA',
    metrics: 'Dynamic multi-vendor menu & instantaneous cart calculations',
    highlights: [
      'Interactive restaurant categorization with geolocation filtering',
      'State-managed cart drawer with customizable ingredient modifiers',
      'Multi-step order checkout flow and simulated courier tracking',
      'Responsive mobile-optimized interface with sleek dark navigation',
    ],
  },
  {
    id: 'ludo-game',
    title: 'Ludo King Pro — Real-Time Multiplayer Board Game',
    tagline: 'Full-Stack Real-Time Multiplayer Ludo with Authoritative Game Engine & WebSockets',
    description: 'An interactive real-time multiplayer Ludo platform engineered with an authoritative rule engine, WebSocket synchronization, room matchmaking, AI bots, interactive sound effects, and customizable board themes.',
    image: '/images/ludo_game.jpg',
    category: 'Full-Stack',
    featured: true,
    tags: ['React 19', 'Node.js', 'Express', 'Socket.IO', 'Zustand', 'Prisma', 'PostgreSQL', 'Tailwind CSS'],
    liveUrl: 'https://ludo-game-green-eight.vercel.app/',
    githubUrl: 'https://github.com/muhammadmaaz-2k5/LUDO-GAME-FULL-CLONED-FOR-PRACTICE',
    metrics: 'Authoritative server-side game state sync with < 30ms latency',
    highlights: [
      'Authoritative server-side game rule engine with turn timers and anti-cheat validation',
      'Real-time matchmaking lobby with private room code generation and spectator support',
      '4 game modes: Classic (4 tokens), Quick (2 tokens), Master (capture-first), and Team-Up 2v2',
      'Custom board themes (Royal Emerald, Cyber Neon, Desert Palace, Cosmic Galaxy) & audio FX',
    ],
  },
  {
    id: 'pos-universal',
    title: 'POS — Universal System for Any Company',
    tagline: 'Enterprise Point-of-Sale, Inventory ERP & Multi-Branch Management',
    description: 'A robust, multi-tenant enterprise Point-of-Sale & inventory platform designed for retail, wholesale, and hospitality businesses with barcode scanning, invoices, and analytics.',
    image: '/images/pos.jpg',
    category: 'Full-Stack',
    featured: true,
    tags: ['TypeScript', 'React', 'Node.js', 'PostgreSQL / MySQL', 'Prisma', 'Tailwind CSS', 'Chart.js'],
    githubUrl: 'https://github.com/muhammadmaaz-2k5/POS-UNIVERSAL-SYSTEM-FOR-ANY-COMPANY',
    metrics: 'Supports 100,000+ SKU inventory indexing and real-time sales reports',
    highlights: [
      'High-speed cashier checkout screen with thermal receipt printing support',
      'Comprehensive stock tracking with automated low-inventory alerts',
      'Visual business intelligence dashboards with profit/loss metrics',
      'Role-based permissions for Cashiers, Store Managers, and Super Admins',
    ],
  },
  {
    id: 'play-store-apps-suite',
    title: 'Published Mobile Apps Suite',
    tagline: 'Native Android & Flutter Applications on Google Play Store',
    description: 'Portfolio of production mobile apps published on the Google Play Store under verified developer status, covering utility tools, interactive entertainment, and productivity apps.',
    image: '/images/mobile_apps.jpg',
    category: 'Mobile',
    featured: false,
    tags: ['Flutter', 'Kotlin', 'Android SDK', 'Firebase', 'AdMob', 'In-App Purchases'],
    liveUrl: 'https://play.google.com/store/apps/dev?id=5655508438167941730',
    metrics: '4.7★ average rating across published mobile applications',
    highlights: [
      'Published on Google Play Developer Console with high active retention',
      'Optimized lightweight APK/AAB builds with offline-first SQLite cache',
      'Integrated Firebase Crashlytics, Push Notifications, and Cloud Storage',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Frontend Development',
    description: 'Crafting responsive, accessible, and ultra-fast client-side interfaces.',
    skills: [
      { name: 'React.js', level: 'Expert', iconName: 'Atom', description: 'Components, Hooks, Context, State Management' },
      { name: 'Next.js (App Router)', level: 'Expert', iconName: 'Globe', description: 'SSR, SSG, Server Actions, Edge Functions' },
      { name: 'TypeScript', level: 'Expert', iconName: 'Code2', description: 'Strict typing, Generics, Interfaces' },
      { name: 'Tailwind CSS', level: 'Expert', iconName: 'Palette', description: 'Design systems, Custom Themes, Responsive UI' },
      { name: 'HTML5 & Modern CSS3', level: 'Expert', iconName: 'Layout', description: 'Semantic markup, Flexbox/Grid, Animations' },
      { name: 'Framer Motion', level: 'Advanced', iconName: 'Sparkles', description: 'Scroll triggers, layout animations, gestures' },
      { name: 'Redux / Zustand', level: 'Advanced', iconName: 'Database', description: 'Global client state management' },
    ],
  },
  {
    category: 'Backend & APIs',
    description: 'Engineering resilient microservices, high-throughput RESTful & WebSocket APIs.',
    skills: [
      { name: 'Node.js', level: 'Expert', iconName: 'Server', description: 'Asynchronous event-driven backend runtimes' },
      { name: 'Nest.js', level: 'Advanced', iconName: 'Cpu', description: 'Modular enterprise architecture, Dependency Injection' },
      { name: 'Express.js', level: 'Expert', iconName: 'Zap', description: 'Lightweight REST APIs, Middlewares, Security' },
      { name: 'Laravel (PHP)', level: 'Advanced', iconName: 'Layers', description: 'MVC architecture, Eloquent ORM, Blade, Queues' },
      { name: 'WebSockets', level: 'Expert', iconName: 'Radio', description: 'Real-time bidirectional data streams' },
      { name: 'GraphQL', level: 'Proficient', iconName: 'Network', description: 'Schema design, resolvers, and queries' },
      { name: 'Stripe & Payments', level: 'Advanced', iconName: 'CreditCard', description: 'Webhooks, checkout sessions, subscriptions' },
    ],
  },
  {
    category: 'Databases & Caching',
    description: 'Designing normalized schemas, query optimization, and high-speed in-memory caches.',
    skills: [
      { name: 'PostgreSQL', level: 'Expert', iconName: 'Database', description: 'Relational modeling, indexing, ACID transactions' },
      { name: 'MongoDB', level: 'Expert', iconName: 'Leaf', description: 'Document stores, aggregations, schema design' },
      { name: 'MySQL', level: 'Expert', iconName: 'HardDrive', description: 'Relational database architecture & optimization' },
      { name: 'Redis', level: 'Advanced', iconName: 'Flame', description: 'Session caching, Pub/Sub, rate limiting' },
      { name: 'Firebase / Firestore', level: 'Advanced', iconName: 'Cloud', description: 'Realtime database, Auth, Cloud Functions' },
      { name: 'SQLite', level: 'Advanced', iconName: 'FileCode', description: 'Embedded lightweight relational storage' },
    ],
  },
  {
    category: 'Mobile Engineering',
    description: 'Building native and cross-platform mobile apps for Android and iOS.',
    skills: [
      { name: 'Flutter & Dart', level: 'Advanced', iconName: 'Smartphone', description: 'Cross-platform mobile apps with native speed' },
      { name: 'Kotlin (Android)', level: 'Proficient', iconName: 'SmartphoneCharging', description: 'Native Android components and services' },
      { name: 'Google Play Console', level: 'Expert', iconName: 'Play', description: 'App publishing, release management, compliance' },
      { name: 'Mobile Architecture', level: 'Advanced', iconName: 'Boxes', description: 'BLoC, Provider, Clean MVVM architecture' },
    ],
  },
  {
    category: 'Cloud, DevOps & Tools',
    description: 'Automating deployments, containerization, and monitoring infrastructure.',
    skills: [
      { name: 'Docker', level: 'Advanced', iconName: 'Container', description: 'Containerization, multi-stage builds, compose' },
      { name: 'AWS (S3, EC2, Lambda)', level: 'Advanced', iconName: 'CloudRain', description: 'Scalable cloud infrastructure & storage' },
      { name: 'GCP & Azure', level: 'Proficient', iconName: 'CloudCog', description: 'Cloud deployment, authentication, serverless' },
      { name: 'CI / CD Pipelines', level: 'Advanced', iconName: 'GitBranch', description: 'GitHub Actions, automated testing & deploys' },
      { name: 'Nginx', level: 'Advanced', iconName: 'ShieldCheck', description: 'Reverse proxying, SSL certs, load balancing' },
      { name: 'Git & GitHub', level: 'Expert', iconName: 'GitMerge', description: 'Version control, branching workflows, PRs' },
      { name: 'Postman & Swagger', level: 'Expert', iconName: 'Terminal', description: 'API contract testing, mocking, documentation' },
    ],
  },
];

export const PLAY_STORE_APPS: PlayStoreApp[] = [
  {
    id: 'app-utility-suite',
    name: 'Smart Utility & Tools Suite',
    category: 'Productivity & Utilities',
    icon: 'wrench',
    rating: 4.8,
    reviewsCount: '240+',
    downloads: '10K+',
    description: 'A lightweight, high-performance daily utility app built with modern material design, offline capabilities, and instant processing.',
    playStoreUrl: 'https://play.google.com/store/apps/dev?id=5655508438167941730',
    technologies: ['Flutter', 'Dart', 'SQLite', 'AdMob', 'Firebase'],
    features: ['Instant offline computations', 'Adaptive Dark / Light UI', 'Zero background battery drain'],
  },
  {
    id: 'app-game-hub',
    name: 'Neo Play & Interactive Game',
    category: 'Games & Entertainment',
    icon: 'gamepad-2',
    rating: 4.7,
    reviewsCount: '180+',
    downloads: '5K+',
    description: 'Engaging real-time casual game featuring smooth physics, high-fps 60fps animations, global leaderboards, and sound effects.',
    playStoreUrl: 'https://play.google.com/store/apps/dev?id=5655508438167941730',
    technologies: ['Kotlin', 'Android Canvas', 'Firebase Realtime DB', 'Google Play Games'],
    features: ['60FPS hardware-accelerated animations', 'Global player leaderboard', 'Cloud save sync'],
  },
  {
    id: 'app-task-flow',
    name: 'TaskFlow Pro — Organizer',
    category: 'Productivity',
    icon: 'check-circle-2',
    rating: 4.9,
    reviewsCount: '310+',
    downloads: '15K+',
    description: 'Sleek task and habit tracker with customizable reminder notifications, statistics dashboard, and cloud backup.',
    playStoreUrl: 'https://play.google.com/store/apps/dev?id=5655508438167941730',
    technologies: ['Flutter', 'Local Notifications', 'State Provider', 'Firebase Auth'],
    features: ['Custom reminder schedules', 'Weekly analytics graph', 'Biometric app lock'],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    clientName: 'Alex Rivera',
    clientTitle: 'Founder & CEO, TechVentures USA',
    project: 'SaaS Platform & Real-Time Dashboard',
    platform: 'Upwork',
    rating: 5,
    country: 'United States',
    feedback: 'Muhammad is an exceptional software engineer. He took our rough concept and built a production-ready Next.js platform with flawless WebSocket communication. Communicative, proactive, and exceptionally skilled.',
  },
  {
    id: 't2',
    clientName: 'David H.',
    clientTitle: 'Product Director, CommercePulse',
    project: 'POS & Inventory Cloud System',
    platform: 'Upwork',
    rating: 5,
    country: 'United Kingdom',
    feedback: 'One of the most reliable full-stack developers I have worked with. His understanding of database design, API security, and modern React architectures saved our team weeks of development time.',
  },
  {
    id: 't3',
    clientName: 'Sarah Lin',
    clientTitle: 'Co-Founder, QuickBite Delivery',
    project: 'Food Ordering Platform & Mobile UI',
    platform: 'Fiverr',
    rating: 5,
    country: 'Canada',
    feedback: 'Outstanding delivery! The UI was modern, clean, and extremely fast. Maaz went above and beyond to optimize mobile responsiveness and handled our complex payment workflows seamlessly.',
  },
];
