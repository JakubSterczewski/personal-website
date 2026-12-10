/**
 * Single source of truth for every piece of content on the site.
 * Adding a project = adding one object to `projects`. The UI derives the
 * cards, the filters, the modal and the link buttons from this file alone.
 */

export type Category = 'web' | 'gamedev' | 'systems'

export const CATEGORY_LABEL: Record<Category, string> = {
  web: 'Web & Mobile',
  gamedev: 'UEFN & GameDev',
  systems: 'Java, C++ & Cloud',
}

export type ProjectStatus = 'shipped' | 'in-progress' | 'archived'

export interface Project {
  id: string
  title: string
  /** One line on the card. Says what it is, not how great it is. */
  hook: string
  category: Category
  /** `featured` projects get the big cards; the rest live in the archive. */
  featured?: boolean
  status?: ProjectStatus
  /**
   * When the work started: 'YYYY' or 'YYYY-MM'. With month precision the
   * project page also shows how long it ran; with year precision it shows the
   * range only, rather than implying a number I cannot back up.
   */
  startedAt: string
  /** 'YYYY' / 'YYYY-MM' when it finished, or 'present' if still running. */
  endedAt?: string
  /** Extra rows in the project page's fact table. */
  facts?: { label: string; value: string }[]
  /** Shown as a small label on the card, e.g. "Commission". */
  context?: string
  /** Two or three sentences in the modal. */
  overview: string
  /** The engineering substance. Keep each line concrete. */
  highlights: string[]
  stack: string[]
  /** First four are shown on the card; the modal lists all of them. */
  links: {
    live?: string
    github?: string
    youtube?: string
    figma?: string
  }
  /** Source is private or belongs to a client — renders an explanatory badge. */
  privateSource?: boolean
  /** Path under /public, or a YouTube id that doubles as the still frame. */
  image?: string
  /**
   * Stills for the project page, shown under the video (or on their own when
   * there is no video). Paths under /public.
   */
  gallery?: string[]
  /** Wide ASCII architecture sketch, shown in the modal when there is no demo. */
  diagram?: string[]
  /**
   * Narrow vertical form of the same system, for the card's visual rail.
   * Each entry is one stage in the pipeline, top to bottom.
   */
  stages?: string[]
}

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export const projects: Project[] = [
  /* ---------------------------- Featured ---------------------------- */
  {
    id: 'video-generator',
    title: 'AI UGC Video Generator',
    hook: 'Distributed pipeline that turns a script and an avatar photo into a lip-synced vertical video.',
    category: 'web',
    featured: true,
    status: 'shipped',
    startedAt: '2025',
    endedAt: 'present',
    overview:
      'A Next.js application that generates UGC-style videos end to end: pick or upload an avatar, pick an ElevenLabs voice, write the line, and a background worker returns a rendered 9:16 MP4. Rendering takes minutes, so nothing happens inside the HTTP request — the web layer only enqueues work and the queue owns the rest.',
    highlights: [
      'Five-process architecture: Next.js web layer, BullMQ worker pool, Redis queue, a local MuseTalk lip-sync server, and Supabase for Postgres, Auth and Storage.',
      'Jobs survive restarts. Redis runs with AOF persistence, stalled jobs are re-queued when a worker dies, and a pg_cron sweep fails records that get stuck anyway.',
      'Retries are credit-aware: a retried video reuses the audio already generated, so ElevenLabs is never billed twice for the same job.',
      'Per-queue concurrency limits (video vs. avatar) because MuseTalk on CPU renders exactly one video at a time — more workers would only deepen the queue.',
      'Graceful degradation: if Redis is unreachable the route gives up after 5s and marks the record failed instead of leaving it queued forever.',
      'Deployed with pm2 under a dedicated namespace so process commands never touch other apps on the same server.',
    ],
    stack: [
      'Next.js',
      'TypeScript',
      'Supabase',
      'Redis',
      'BullMQ',
      'ElevenLabs API',
      'MuseTalk',
      'FFmpeg',
      'Docker',
      'pm2',
    ],
    links: {},
    privateSource: true,
    diagram: [
      'Browser ──▶ Next.js ──▶ Supabase   (record, status)',
      '              │',
      '              └──▶ Redis ◀──▶ Worker ──▶ ElevenLabs  (speech)',
      '                                 │ ──▶ MuseTalk    (lip-sync)',
      '                                 │ ──▶ FFmpeg      (MP4 9:16)',
      '                                 └──▶ Supabase     (files, done)',
    ],
    stages: ['Next.js', 'Redis', 'Node.js', 'ElevenLabs', 'MuseTalk', 'FFmpeg', 'Supabase'],
  },
  {
    id: 'policy-checker',
    title: 'Policy Checker',
    hook: 'Procurement approval engine: configurable rules, multi-group sign-off and an immutable evaluation history.',
    category: 'web',
    featured: true,
    status: 'shipped',
    startedAt: '2025',
    overview:
      'A fullstack Next.js tool that evaluates purchase requests against a configurable policy rule set and routes them to the right approvers. Built MVP-first, with every architectural decision written down and justified in the repository rather than left implicit in the code.',
    highlights: [
      'Rules are authored through a condition builder with composable effects (REQUIRE_REVIEW, REJECT, REQUIRE_FIELD). Overlapping rules all evaluate, and the engine resolves to the most severe outcome.',
      'Multi-group approval instead of a single approver, so sickness or turnover cannot deadlock the process. One reviewer can clear several groups at once; any rejection ends the flow immediately.',
      'Evaluation history is stored twice on purpose: a frozen JSON snapshot that survives later schema changes, plus normalised per-rule rows that make "which rule rejects most often" a plain SQL query.',
      'Fullstack Next.js with Server Actions over a separate NestJS backend — the application layer is already isolated from the UI, so extracting a service later needs no rewrite of the business logic.',
      'Attachments on S3-compatible Supabase Storage with an explicit allow-list (PDF, images, Office documents) and a 10 MB cap; archives and executables are excluded to keep the attack surface small.',
    ],
    stack: ['Next.js', 'App Router', 'Server Actions', 'TypeScript', 'Supabase', 'PostgreSQL'],
    links: { github: 'https://github.com/JakubSterczewski/PolicyChecker' },
    diagram: [
      'Request ─▶ rule engine ─▶ all matching rules evaluate',
      '                               │',
      '            ┌──────────────────┼──────────────────┐',
      '        REQUIRE_FIELD   REQUIRE_REVIEW          REJECT',
      '                               │',
      '                  most severe outcome wins',
      '                               │',
      '   approval groups ─▶ finance · CFO · DPO ─▶ all must agree',
      '                               │',
      '   snapshot (JSON, frozen)  +  per-rule rows (queryable)',
    ],
    stages: ['Request', 'Rule engine', 'Effects', 'Approval groups', 'Snapshot', 'PostgreSQL'],
  },
  {
    id: 'wardrobe-app',
    title: 'Wardrobe — Outfits Mobile App',
    hook: 'React Native app for cataloguing a wardrobe and sharing outfits, with its own Supabase backend and admin panel.',
    category: 'web',
    featured: true,
    status: 'in-progress',
    startedAt: '2025',
    endedAt: 'present',
    overview:
      'A cross-platform mobile app built with Expo and Supabase where users catalogue what they own and post outfits for the community. Designed first in Figma, then implemented against that design; the generated starting point was refactored by hand to match the component architecture I wanted to end up with.',
    highlights: [
      'Expo Router file-based navigation, typed end to end against generated Supabase types.',
      'Row Level Security is the real authorisation boundary — the client only decides what to render. A database trigger rejects verified = true writes from anyone outside admin_users, regardless of how the request is sent.',
      'Catalogue entries are user-submitted but unverified by default, so community additions never leak into the shared, searchable catalogue without review.',
      'Storage writes are ordered image-first, row-second, with cleanup on failure — an orphaned file is cheaper than a card pointing at a missing image.',
      'Implemented directly from the Figma file, including the interaction details rather than just the static layout.',
    ],
    stack: ['React Native', 'Expo SDK 57', 'TypeScript', 'Supabase', 'PostgreSQL RLS', 'Figma'],
    links: {
      youtube: 'https://www.youtube.com/watch?v=LYOAIZwsDiQ',
      figma:
        'https://www.figma.com/design/2Yv2WxL7ICoVkFd4m2LOzE/Untitled?node-id=0-1&t=28jKpwNNg01pmE3S-1',
    },
    privateSource: true,
    image: '/thumbs/LYOAIZwsDiQ.jpg',
  },
  {
    id: 'country-hide-and-seek',
    title: 'Country Hide and Seek',
    hook: 'Three-map UEFN game whose Verse layer keeps a round playable no matter who joins, leaves or goes idle.',
    category: 'gamedev',
    featured: true,
    status: 'shipped',
    startedAt: '2024',
    endedAt: '2025',
    overview:
      'A Fortnite island with three country-themed environments and a Verse codebase built around one problem: a public lobby where players appear and vanish mid-round. Most of the scripting is state management rather than game rules.',
    highlights: [
      'UI-driven map voting that loads one of three themed environments at the start of a round.',
      'Mid-game joiners are assigned a role and a state consistent with the round already in progress, instead of spawning into an undefined state.',
      'Fail-safe seeker reassignment: if the seeker disconnects, a new one is promoted so the round can never stall with hiders only.',
      'Timed seeker randomisation and AFK detection to stop idle players from freezing the round.',
      '6,600+ actors in the level, built and organised in the Unreal Editor for Fortnite.',
    ],
    stack: ['UEFN', 'Verse', 'Unreal Editor', 'Level Design'],
    links: { youtube: 'https://www.youtube.com/watch?v=qVXCRP3UDl8' },
    privateSource: true,
    image: '/thumbs/qVXCRP3UDl8.jpg',
    gallery: [
      '/shots/country-hide-and-seek-1.jpg',
      '/shots/country-hide-and-seek-2.jpg',
      '/shots/country-hide-and-seek-3.jpg',
    ],
  },

  /* ---------------------------- Archive ---------------------------- */
  {
    id: 'wardrobe-dashboard',
    title: 'Wardrobe Admin Dashboard',
    hook: 'Backend-free catalogue panel for the Wardrobe app, where the database — not React — enforces access.',
    category: 'web',
    status: 'shipped',
    startedAt: '2025',
    overview:
      'A small React + Vite panel for adding verified items to the Wardrobe catalogue. It runs entirely on the public anon key, which forced the interesting constraint: every real check has to live in Postgres, because anything in the client can be skipped with curl.',
    highlights: [
      'Three-layer gate: an is_admin() helper decides what the UI shows, an RLS policy decides who may insert, and a trigger decides who may set verified = true.',
      'Deliberately no service_role key — Vite inlines every VITE_* variable into the browser bundle, so there is no secret here to leak.',
      'Enum fields are free-text with suggestions rather than selects, because the full enum list is unreadable without service_role and a stale select would silently drop a brand added yesterday.',
      'The README documents what is missing (MFA, roles, audit log) and why the panel stays behind hosting-level protection until those exist.',
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Supabase', 'PostgreSQL RLS'],
    links: {},
    privateSource: true,
  },
  {
    id: 'terraform-wordpress',
    title: 'Highly Available WordPress on AWS',
    hook: 'One parameterised Terraform stack that provisions a multi-AZ, auto-scaled WordPress deployment from scratch.',
    category: 'systems',
    status: 'shipped',
    startedAt: '2025',
    overview:
      'Infrastructure as code for a production-shaped WordPress deployment. A single stack, parameterised by region and environment, builds everything from the VPC up to auto-scaled application instances — with Terraform validating both inputs and rejecting anything outside the allowed set.',
    highlights: [
      'Custom VPC across two availability zones: public and private subnets, an internet gateway, and one NAT instance per AZ with private route tables pointing at the NAT in their own zone.',
      'Application Load Balancer in front of the WordPress ASG, which target-tracks to 60% average CPU.',
      'EFS mounted at /var/www/html across every instance, so the fleet shares one filesystem and instances stay disposable.',
      'RDS MySQL 8.0 in private subnets, Multi-AZ only in PRODUCTION; instance classes and ASG bounds switch per environment (TEST / DEVELOPER / PRODUCTION).',
      'Least-privilege security groups: WordPress accepts HTTP only from the ALB and SSH only from the bastion, the database only from the VPC CIDR, EFS only from the WordPress SG.',
      'Bastion hosts in private subnets, reached through a Network Load Balancer on TCP 22.',
    ],
    stack: ['Terraform', 'AWS', 'VPC', 'EC2', 'RDS', 'EFS', 'ALB / NLB', 'Auto Scaling'],
    links: {},
    privateSource: true,
    diagram: [
      'Internet ─▶ ALB :80 ─▶ WordPress ASG  (2 AZ, CPU 60% target)',
      '                            ├──▶ EFS   /var/www/html',
      '                            └──▶ RDS   MySQL 8.0, Multi-AZ',
      'Internet ─▶ NLB :22 ─▶ Bastion ASG ─▶ private subnets',
    ],
    stages: ['Terraform', 'VPC', 'ALB', 'WordPress ASG', 'EFS', 'MySQL 8.0'],
  },
  {
    id: 'tin-training-log',
    title: 'Training Log — Web Application',
    hook: 'Node.js training tracker built around a genuine many-to-many schema with deliberate cascade strategies.',
    category: 'web',
    status: 'shipped',
    startedAt: '2025',
    overview:
      'A server-rendered Node.js application for planning workouts, backed by SQLite. The substance is in the data model: an association entity with its own attributes, and a referential-integrity strategy chosen per relation rather than defaulted.',
    highlights: [
      'training_exercise is a real association entity — it carries position and rest_time of its own, with UNIQUE (training_id, exercise_id) preventing a duplicated exercise inside one workout.',
      'Delete behaviour is argued per foreign key: SET NULL for a removed coach (trainees outlive their trainer), CASCADE down the workout tree, RESTRICT on the exercise dictionary so deleting a dictionary entry cannot damage recorded history.',
      'Series hang off the association entity rather than standing alone, because a set without its exercise-in-a-workout has no meaning.',
      'Reproducible setup: a single db:reset script drops, recreates and seeds the schema.',
    ],
    stack: ['Node.js', 'Express', 'SQLite', 'JavaScript'],
    links: {},
    privateSource: true,
  },
  {
    id: 'uefn-devs',
    title: 'UEFN Devs Platform',
    hook: 'Team web platform where I owned the full visual design in Figma and the responsive frontend build.',
    category: 'web',
    status: 'shipped',
    startedAt: '2024',
    overview:
      'A collaborative team project covering both design and development. I produced the complete visual design and interactive prototypes in Figma, then implemented the frontend from my own design — which kept the handoff loss at zero.',
    highlights: [
      'Full design system and interactive prototype built in Figma before any code was written.',
      'Responsive frontend implementation matching the prototype across breakpoints.',
      'Worked inside a team split across design and development responsibilities.',
    ],
    stack: ['React', 'JavaScript', 'CSS', 'Figma', 'Prototyping'],
    links: { youtube: 'https://www.youtube.com/watch?v=8v6zEjyLdSI' },
    privateSource: true,
    image: '/thumbs/8v6zEjyLdSI.jpg',
  },
  {
    id: 'starki-miniatures',
    title: 'Starki Miniatures',
    hook: 'Commercial storefront I have built and maintained since 2021, including the product photography.',
    category: 'web',
    status: 'shipped',
    startedAt: '2021-04',
    endedAt: 'present',
    context: 'Commercial',
    overview:
      'A live commercial website for a miniatures business. Alongside building the site I handle hosting, ongoing maintenance and the product photo editing — years of keeping something real online rather than a project that ended at launch.',
    highlights: [
      'Built and continuously maintained since April 2021.',
      'Hosting configuration and day-to-day site administration.',
      'Product photography retouching and catalogue imagery in Photoshop.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Hosting', 'Photoshop'],
    links: { live: 'https://starkiminiatures.com/' },
    privateSource: true,
    image: '/shots/starki-miniatures.jpg',
  },
  {
    id: 'mrbeast-minigames',
    title: "MrBeast's Minigames",
    hook: 'Team UEFN map where I implemented the entire randomised event and minigame rotation in Verse.',
    category: 'gamedev',
    status: 'shipped',
    startedAt: '2024',
    overview:
      'A minigame island built by a team, with the whole gameplay layer written in Verse by me. The design goal was that no two rounds should play out the same way, which made randomisation the core of the script rather than a finishing touch.',
    highlights: [
      'Randomised event loop driving coin generation and minigame selection.',
      'Full map mechanics implemented in Verse, plus refactoring of the existing scripts.',
      'Minor visual and level adjustments alongside the gameplay work.',
    ],
    stack: ['UEFN', 'Verse'],
    links: {},
    privateSource: true,
  },
  {
    id: 'realistics',
    title: 'Realistics',
    hook: 'Commissioned UEFN map with Verse scripting that works around engine-level state loss between rounds.',
    category: 'gamedev',
    status: 'shipped',
    startedAt: '2024',
    context: 'Commission',
    overview:
      'A paid UEFN commission covering both the environment and the scripting. The hardest part was not the game rules but UEFN itself: team configuration is not reliably preserved across rounds, so the script had to persist and restore it.',
    highlights: [
      'Persisted team configuration across rounds as a workaround for an engine-level UEFN defect.',
      'Randomisation of the map layout and player loadouts each round.',
      'Join and leave handling that keeps game state coherent when the lobby changes mid-round.',
      'Environment and level construction delivered alongside the code.',
    ],
    stack: ['UEFN', 'Verse', 'Level Design'],
    links: {},
    privateSource: true,
  },
  {
    id: 'verse-scripts',
    startedAt: '2024',
    title: 'Verse Script Collection',
    hook: 'Public collection of the Verse device scripts reused across my UEFN islands.',
    category: 'gamedev',
    status: 'shipped',
    overview:
      'The reusable half of my UEFN work: device scripts and gameplay utilities extracted from individual islands so they can be dropped into the next one. Public, so the actual Verse code behind the private maps is readable.',
    highlights: [
      'Reusable Verse devices and gameplay helpers.',
      'The one place where the code behind the commissioned maps is publicly visible.',
    ],
    stack: ['UEFN', 'Verse'],
    links: { github: 'https://github.com/JakubSterczewski/Verse' },
  },
  {
    id: 'sudoku-react',
    title: 'Sudoku',
    hook: 'Sudoku built from scratch to learn modern React state management properly rather than by tutorial.',
    category: 'web',
    status: 'in-progress',
    startedAt: '2025',
    endedAt: 'present',
    overview:
      'An ongoing project with a learning goal rather than a product goal: build a complete Sudoku game while working through React fundamentals, Redux Toolkit patterns and Tailwind from the ground up.',
    highlights: [
      'Board state, validation and solving logic modelled in Redux Toolkit slices.',
      'Written deliberately without a starter template, to understand each layer instead of inheriting it.',
      'Still in active development.',
    ],
    stack: ['React', 'Redux Toolkit', 'Tailwind CSS', 'Vite', 'JavaScript'],
    links: { github: 'https://github.com/JakubSterczewski/SudokuReact' },
  },
  {
    id: 'spring-boot-api',
    startedAt: '2025',
    title: 'Spring Boot REST API',
    hook: 'Java REST service built on Spring Boot and Maven.',
    category: 'systems',
    status: 'shipped',
    overview:
      'A REST API in Java on the Spring Boot stack — the server-side counterpart to the JavaScript and TypeScript backends elsewhere on this page.',
    highlights: [
      'Spring Boot application structured as a standard Maven project.',
      'REST endpoints with layered controller and service separation.',
    ],
    stack: ['Java', 'Spring Boot', 'Maven', 'REST'],
    links: {},
    privateSource: true,
  },
  {
    id: 'turtle-bridge',
    startedAt: '2024',
    title: 'Turtle Bridge',
    hook: 'Swing arcade game written as a demonstration of clean OO architecture and a threaded game loop.',
    category: 'systems',
    status: 'shipped',
    overview:
      'A Java desktop implementation of a classic arcade game, written to be read as much as played. The layering is explicit: game logic, presentation and assets live in separate packages that communicate through custom event interfaces.',
    highlights: [
      'Simplified MVC: p02.game is the model, p02.pres the view, and controller duties split between the game thread and UI event handlers.',
      'Thread-based game loop (GameThread) driving state updates and rendering independently of the Swing event thread.',
      'Event-driven design built on custom interfaces — StartListener, TickListener, EndListener.',
      'Board abstraction plus a custom renderer over Swing table models, including a reusable seven-segment score display.',
    ],
    stack: ['Java', 'Swing', 'OOP', 'Multithreading'],
    links: { github: 'https://github.com/JakubSterczewski/TurtleBridge' },
  },
  {
    id: 'performance-tester',
    startedAt: '2025',
    title: 'Java Collections Performance Tester',
    hook: 'Configurable benchmark harness comparing Java collections across operations, data types and workloads.',
    category: 'systems',
    status: 'shipped',
    overview:
      'A benchmarking framework for Java collections. The point was extensibility: adding a new collection, data type or operation should mean adding an enum value, not editing the execution logic.',
    highlights: [
      'Benchmarks insertion, lookup, removal and iteration across lists, sets and maps.',
      'Enum-driven configuration (collectionTypes, dataTypes, testTypes, resultOutputs) so the framework extends without touching core logic.',
      'Six test payloads from primitives to composite objects: Integer, Double, Person, Product, Point, MyColor.',
      'Dedicated IndexingNotSupportedException rather than a generic failure when a collection has no index.',
      'Results exported as CSV or printed to the CLI; TestConfig, Main and TestResult keep configuration, execution and reporting separate.',
    ],
    stack: ['Java', 'Collections API', 'Streams', 'Benchmarking'],
    links: { github: 'https://github.com/JakubSterczewski/PerformanceTester' },
  },
  {
    id: 'monkey-typer',
    startedAt: '2023',
    title: 'Monkey Typer',
    hook: 'Typing game in C++ with SFML — full game loop, menus, persistence and a leaderboard.',
    category: 'systems',
    status: 'shipped',
    overview:
      'A desktop typing game written in C++ on SFML, handling its own graphics, audio and input. Built as a complete piece of software rather than a prototype: it has menus, saved state and a persistent leaderboard.',
    highlights: [
      'Complete game loop with SFML handling rendering, audio and keyboard input.',
      'Menu system, save/load persistence and a leaderboard surviving between sessions.',
      'Written in C++ with manual resource and lifetime management.',
    ],
    stack: ['C++', 'SFML', 'Game Loop'],
    links: { github: 'https://github.com/JakubSterczewski/MonkeyTyper' },
  },
  {
    id: 'lingoria',
    title: 'Lingoria',
    hook: 'Early commercial website — build, hosting configuration and maintenance.',
    category: 'web',
    status: 'archived',
    startedAt: '2021-11',
    endedAt: '2022-04',
    context: 'Commercial',
    overview:
      'A commercial website built and run during technical school. Plain HTML and CSS, but a real client, a real server and real maintenance — the first project of mine that someone else depended on.',
    highlights: [
      'Site built and delivered for a paying client.',
      'Hosting configuration and ongoing administration.',
    ],
    stack: ['HTML', 'CSS', 'Hosting'],
    links: { github: 'https://github.com/JakubSterczewski/Lingoria' },
  },
  {
    id: 'azure-cloud-limit',
    startedAt: '2023',
    title: 'Azure Automation & Cloud Limits',
    hook: 'PowerShell automation for provisioning and governing Azure resources.',
    category: 'systems',
    status: 'archived',
    overview:
      'A set of PowerShell scripts for Azure: provisioning virtual machines and enforcing usage limits on cloud resources. Written alongside the Azure Fundamentals certification, as the practical counterpart to it.',
    highlights: [
      'VM provisioning and configuration driven from PowerShell rather than the portal.',
      'Resource-limit tooling to keep cloud usage inside defined bounds.',
    ],
    stack: ['Azure', 'PowerShell', 'PHP'],
    links: {},
    privateSource: true,
  },
]

/* ------------------------------------------------------------------ */
/* University coursework — JakubSterczewski-University organisation    */
/* ------------------------------------------------------------------ */

export interface CourseRepo {
  code: string
  name: string
  language: string
  url: string
}

export const coursework: CourseRepo[] = [
  {
    code: 'APBD',
    name: 'Database Applications',
    language: 'C#',
    url: 'https://github.com/JakubSterczewski-University/APBD',
  },
  {
    code: 'PCO',
    name: 'Cloud Computing Basics',
    language: 'Terraform',
    url: 'https://github.com/JakubSterczewski-University/PCO',
  },
  {
    code: 'NAI',
    name: 'Artificial Intelligence Tools',
    language: 'Java',
    url: 'https://github.com/JakubSterczewski-University/NAI',
  },
  {
    code: 'SBD',
    name: 'Database Systems',
    language: 'T-SQL',
    url: 'https://github.com/JakubSterczewski-University/SBD',
  },
  {
    code: 'SKJ',
    name: 'Network Programming in Java',
    language: 'Java',
    url: 'https://github.com/JakubSterczewski-University/SKJ',
  },
  {
    code: 'TPO',
    name: 'Object-Oriented Programming',
    language: 'Java',
    url: 'https://github.com/JakubSterczewski-University/TPO',
  },
  {
    code: 'UTP',
    name: 'Advanced Programming Techniques',
    language: 'Java',
    url: 'https://github.com/JakubSterczewski-University/UTP',
  },
  {
    code: 'PPY',
    name: 'Python Programming Basics',
    language: 'Python',
    url: 'https://github.com/JakubSterczewski-University/PPY',
  },
  {
    code: 'PRI',
    name: 'Information Systems Design',
    language: 'Analysis & Design',
    url: 'https://github.com/JakubSterczewski-University/PRI',
  },
]

/* ------------------------------------------------------------------ */
/* Profile, skills, education                                          */
/* ------------------------------------------------------------------ */

export const profile = {
  name: 'Jakub Sterczewski',
  role: 'Software Developer',
  location: 'Warsaw, Poland',
  email: 'jakub.sterczewski6@gmail.com',
  github: 'https://github.com/JakubSterczewski',
  githubUniversity: 'https://github.com/JakubSterczewski-University',
  linkedin: 'https://www.linkedin.com/in/jakubsterczewski',
  /** Drop a PDF at /public/cv/JakubSterczewskiCV.pdf to enable the download button. */
  cv: '/cv/JakubSterczewskiCV.pdf',
  /** One sentence. It wraps on its own — do not hand-break it into lines. */
  headline: 'Web, mobile and interactive systems.',
  /** Word inside the headline that carries the accent colour. */
  headlineAccent: 'interactive',
  intro:
    'I build full-stack products — React and React Native front ends, Next.js services with queues and Postgres behind them, and interactive game systems in UEFN and Verse. I design the interfaces in Figma before I write them, and I run what I ship on my own infrastructure.',
}

export const skillGroups: { label: string; items: string[] }[] = [
  {
    label: 'Frontend & Mobile',
    items: [
      'React',
      'React Native',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Redux Toolkit',
      'Tailwind CSS',
      'Expo',
      'HTML & CSS',
    ],
  },
  {
    label: 'Backend & Data',
    items: [
      'Node.js',
      'Java',
      'Spring Boot',
      'C#',
      'ASP.NET',
      'PHP',
      'Python',
      'SQL',
      'PostgreSQL',
      'Supabase',
      'Redis',
    ],
  },
  {
    label: 'Systems & Cloud',
    items: ['C++', 'Terraform', 'AWS', 'Azure', 'Docker', 'pm2', 'Linux', 'PowerShell'],
  },
  {
    label: 'Game Dev & Design',
    items: ['UEFN', 'Verse', 'Unreal Editor', 'Figma', 'Photoshop', 'Prototyping'],
  },
]

export const education = [
  {
    period: 'Oct 2024 – Present',
    school: 'Polish-Japanese Academy of Information Technology',
    city: 'Warsaw',
    detail: 'Computer Science',
  },
]

export const certifications = [
  { date: 'May 2023', name: 'Microsoft Azure Fundamentals' },
  { date: 'Apr 2022', name: 'Microsoft Security, Compliance and Identity Fundamentals' },
  { date: 'Jan 2022', name: 'Microsoft 365 Fundamentals' },
  { date: 'Jun 2021', name: 'Cisco CCNA' },
]

/**
 * Contact form endpoint.
 *
 * Create a free access key at https://web3forms.com (it is mailed to the address
 * below) — submissions are then relayed to that inbox with no backend of our own.
 *
 * The key is a public submission identifier, not a secret: it ships inside the
 * client bundle either way. It still reads from the environment first so the repo
 * does not carry it — put it in `.env.local` for `npm run dev`, and in the host's
 * build-time environment for deploys:
 *
 *     VITE_WEB3FORMS_ACCESS_KEY=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
 *
 * With no key the form validates and then tells the visitor to use the email
 * address instead, rather than silently dropping the message.
 */
export const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? 'PASTE-YOUR-WEB3FORMS-ACCESS-KEY-HERE'
