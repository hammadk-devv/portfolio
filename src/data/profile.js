/**
 * Single source of truth for all portfolio content.
 * Mirrors public/Hammad_Khan_Resume.pdf — keep the two in sync and factual.
 */

export const person = {
  name: 'Hammad Khan',
  title: 'Full-Stack / Backend Software Engineer',
  roles: ['Full-Stack Engineer', 'Backend Engineer', 'AI Systems'],
  company: 'Straux Technologies',
  companyUrl: 'https://strauxtechnologies.com',
  location: 'Islamabad, Pakistan',
  city: 'Islamabad',
  timeZone: 'Asia/Karachi',
  email: 'Hammadrx8@gmail.com',
  phone: '+92 344 0939973',
  resume: '/Hammad_Khan_Resume.pdf',
};

export const socials = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/hammadk-devv' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/hammad-khan-a8229a352' },
  { id: 'straux', label: 'Straux', url: person.companyUrl },
  { id: 'email', label: 'Email', url: `mailto:${person.email}` },
];

/** Section anchors used by the navigation, routes and scroll-spy. */
export const sections = [
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'work', label: 'Work' },
  { id: 'log', label: 'Log' },
  { id: 'contact', label: 'Contact' },
];

/** About manifesto (résumé summary); `em` segments are set in the italic serif. */
export const manifesto = [
  { t: "I'm Hammad, a software engineer (BS Software Engineering, 2026) who founded" },
  { t: 'Straux Technologies', em: true },
  {
    t: 'and engineered its production website, a TypeScript RAG assistant and a multi-tenant CRM. I focus on backend and full-stack systems — REST APIs, PostgreSQL, authentication, multi-tenancy, Stripe billing and LLM integration — built with validation, rate limiting, idempotency and automated tests',
  },
  { t: 'from the start.', em: true },
];

export const facts = [
  { k: 'Based in', v: 'Islamabad, Pakistan' },
  { k: 'Building', v: 'Straux Technologies — Founder', url: person.companyUrl },
  { k: 'Studied', v: 'BS Software Engineering, CUST · 2022–26' },
  { k: 'Focus', v: 'Backend · Full-stack · AI systems' },
];

/** Technical skills, verbatim from the résumé. */
export const skills = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'SQL'] },
  {
    group: 'Backend',
    items: [
      'Node.js',
      'Express.js',
      'Next.js Route Handlers',
      'FastAPI',
      'Flask',
      'REST APIs',
      'Webhooks',
      'OpenAPI/Swagger',
    ],
  },
  {
    group: 'Frontend',
    items: ['React 19', 'Next.js 16', 'HTML5', 'CSS3', 'Tailwind CSS', 'Material UI', 'Bootstrap'],
  },
  {
    group: 'Databases',
    items: ['PostgreSQL', 'Drizzle ORM', 'SQL migrations', 'MongoDB', 'SQLite', 'MySQL'],
  },
  {
    group: 'AI / LLM',
    items: [
      'RAG',
      'BM25 retrieval',
      'Gemini API',
      'Claude API',
      'OpenAI API',
      'Structured LLM output',
      'LangChain',
      'ChromaDB',
      'TensorFlow/Keras',
      'OpenCV',
    ],
  },
  {
    group: 'Security & Payments',
    items: [
      'Better Auth',
      'Multi-tenant isolation',
      'Rate limiting',
      'Idempotency',
      'Zod validation',
      'Stripe Checkout',
      'Signed webhooks',
    ],
  },
  {
    group: 'DevOps & Testing',
    items: [
      'Docker',
      'Railway',
      'Git/GitHub',
      'GitHub Actions',
      'Node.js test runner',
      'Vitest',
      'Postman',
      'DNS/HTTPS',
      'Google Search Console',
    ],
  },
];

/**
 * Disciplines shown in the "Stack" section. `nodes` are the ids of the
 * architecture-diagram nodes each discipline lights up (see SystemDiagram).
 */
export const disciplines = [
  {
    id: 'backend',
    title: 'Backend Engineering',
    summary:
      'REST APIs on PostgreSQL with authentication, multi-tenant isolation, idempotency, rate limiting and signed Stripe webhooks — covered by automated tests.',
    stack: [
      'Node.js',
      'Express.js',
      'FastAPI',
      'PostgreSQL',
      'Drizzle ORM',
      'Better Auth',
      'Stripe',
      'Zod',
    ],
    nodes: ['api', 'auth', 'svc', 'db', 'pay'],
  },
  {
    id: 'ai',
    title: 'AI Systems',
    summary:
      'RAG assistants with BM25-grounded retrieval, structured LLM output and a pluggable provider layer — plus multi-model routing and computer vision.',
    stack: [
      'RAG',
      'BM25',
      'Gemini API',
      'Claude API',
      'OpenAI API',
      'LangChain',
      'ChromaDB',
      'OpenCV',
    ],
    nodes: ['api', 'svc', 'llm', 'rag'],
  },
  {
    id: 'product',
    title: 'Full-Stack Product',
    summary:
      'Production Next.js and React interfaces with accessible, reusable components — deployed with Docker and Railway, HTTPS, DNS and search-console set up.',
    stack: [
      'TypeScript',
      'React 19',
      'Next.js 16',
      'Tailwind CSS',
      'Docker',
      'Railway',
      'GitHub Actions',
      'Vitest',
    ],
    nodes: ['ui', 'api', 'auth'],
  },
];

/** Featured work, in résumé order. `link` is optional. */
export const projects = [
  {
    id: 'straux-web',
    title: 'strauxtechnologies.com',
    kicker: 'Straux Technologies · Production website',
    summary:
      'The studio’s production site, consolidated from a multi-demo codebase into reusable, responsive, accessible components.',
    points: [
      'Fixed routing, navigation, scrolling and interaction defects through incremental refactoring',
      'Server-side contact pipeline: input validation, bounded per-client rate limiting, Zoho transactional email, automated tests',
      'HTTPS, DNS, canonical redirects, metadata, a 23-URL sitemap and robots.txt; Google Search Console and Bing Webmaster Tools; asset licensing audited before launch',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Railway', 'Zoho'],
    link: { label: 'Live', url: 'https://strauxtechnologies.com' },
  },
  {
    id: 'engine',
    title: 'Straux AI Engine',
    kicker: 'Straux Technologies · RAG assistant',
    summary:
      'A modular AI assistant with BM25-grounded retrieval, structured LLM responses, session management and a pluggable provider layer.',
    points: [
      'Provider layer for Gemini, Claude, OpenAI and a mock, for testing and vendor flexibility',
      'Consent-based lead qualification with adapter-based handoff to Zoho email and the LeadOS CRM API',
      'Hardened public API: validation, quota controls, proxy-aware per-IP rate limiting, concurrency guards, safe retries, privacy-aware logging — 71 automated tests passing, plus scripted security and end-to-end checks',
    ],
    stack: ['Node.js 24', 'TypeScript', 'Gemini', 'RAG', 'BM25', 'REST'],
  },
  {
    id: 'leados',
    title: 'LeadOS CRM',
    kicker: 'Straux Technologies · Multi-tenant CRM',
    summary:
      'A multi-tenant CRM with organisation-scoped data isolation and authenticated integration APIs consumed by the AI Engine.',
    points: [
      'Lead pipeline Kanban, consent records and idempotency records',
      'Versioned workflow-automation engine with a background worker processing workflow runs and steps',
      'Schema managed through 6 SQL migrations; backend and automation test suites (15 tests passing)',
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Better Auth'],
  },
  {
    id: 'billing',
    title: 'Usage Metering & Billing Engine',
    kicker: 'FlyRank AI · Internship',
    summary:
      'A multi-tenant metering and billing engine with exactly-once usage recording and quota enforcement for API and AI-token usage.',
    points: [
      'Tenant-scoped idempotency keys; integer micro-unit cost calculation to avoid floating-point billing errors',
      'Stripe Checkout with signed webhook verification, event deduplication, plan sync and background reconciliation with retries',
      'Metering, cost and route logic covered with Vitest',
    ],
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Docker', 'Stripe', 'Vitest'],
  },
  {
    id: 'gateway',
    title: 'Multi-Model LLM Gateway',
    kicker: 'AI infrastructure',
    summary:
      'A provider-agnostic FastAPI service that routes requests across multiple LLM providers behind one interface.',
    points: [
      'LangChain orchestration across providers',
      'ChromaDB semantic retrieval for context-aware responses',
    ],
    stack: ['Python', 'FastAPI', 'LangChain', 'ChromaDB'],
    link: {
      label: 'GitHub',
      url: 'https://github.com/hammadk-devv/AI-Infrastructure-MultiModel-LLM-Gateway',
    },
  },
  {
    id: 'texvision',
    title: 'TexVision',
    kicker: 'Final Year Project · Computer vision',
    summary:
      'AI fabric defect detection: a computer-vision inspection system from image preprocessing to defect localisation and classification.',
    points: [
      'Served through Flask REST endpoints',
      'MongoDB-backed dashboard for inspection history and reports',
    ],
    stack: ['Python', 'Flask', 'TensorFlow/Keras', 'OpenCV', 'MongoDB'],
    link: { label: 'GitHub', url: 'https://github.com/hammadk-devv/TexVision-Pro' },
  },
].map((p, i) => ({ ...p, index: String(i + 1).padStart(2, '0') }));

/** Earlier projects not on the current résumé, kept as a short list. */
export const earlier = [
  {
    title: 'Trading Confluence Engine',
    note: 'Applied ML',
    url: 'https://trading-engine-demo.vercel.app',
  },
  { title: 'Cadence Mart', note: 'MERN commerce', url: 'https://cadence-mart.vercel.app/' },
];

/** Career log, newest first — every experience entry from the résumé. */
export const log = [
  {
    when: '2026 — Present',
    role: 'Founder & Software Engineer',
    org: 'Straux Technologies',
    url: person.companyUrl,
    points: [
      'Founded a software studio and engineered its three core systems end to end: a production website, an AI assistant and a multi-tenant CRM.',
      'Used AI-assisted development workflows (Claude, Cursor) to accelerate implementation while keeping full ownership of system architecture, security and code review.',
    ],
  },
  {
    when: 'Jul — Sep 2026',
    role: 'Backend AI Engineer Intern',
    org: 'FlyRank AI',
    points: [
      'Built a multi-tenant Usage Metering & Billing Engine (Node.js, Express, PostgreSQL, Docker, Stripe) with exactly-once usage recording, API/AI-token quota enforcement and integer micro-unit costing.',
      'Integrated Stripe Checkout with signed webhook verification, event deduplication, subscription-plan sync and background reconciliation with retries; tested with Vitest.',
      'Built and documented a CRUD Task API (Node.js, Express, SQLite, Swagger/OpenAPI) with request validation, consistent error handling and HTTP status codes, and separated route, service and data-access layers.',
    ],
  },
  {
    when: 'Aug — Oct 2025',
    role: 'Web Development Intern',
    org: 'Invogue Solutions',
    points: [
      'Developed responsive full-stack features with React, Node.js, Express and MongoDB, including REST API integration, authentication and database-backed workflows.',
      'Built reusable UI components with Bootstrap and Material UI, connected them to backend services and shipped through a Git/GitHub workflow with testing and debugging.',
    ],
  },
  {
    when: 'Sep 2022 — Jul 2026',
    role: 'BS Software Engineering',
    org: 'Capital University of Science & Technology (CUST)',
    points: ['Islamabad. Final Year Project: TexVision — AI fabric defect detection.'],
  },
];

export const certifications = [
  { title: 'Building with the Claude API', issuer: 'Claude Academy · Sep 2026' },
  { title: 'Model Context Protocol: Advanced Topics', issuer: 'Claude Academy · Sep 2026' },
  { title: 'AI Fluency: Framework & Foundations', issuer: 'Anthropic' },
  { title: "CS50's Introduction to Cybersecurity", issuer: 'Harvard University · edX' },
  { title: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy' },
];
