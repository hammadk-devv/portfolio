/**
 * Single source of truth for all portfolio content.
 * Everything here is taken from the résumé (public/Hammad_Khan_Resume.pdf)
 * and the existing project records — keep it factual when editing.
 */

export const person = {
  name: 'Hammad Khan',
  firstName: 'Hammad',
  roles: ['Full-Stack Engineer', 'Backend Engineer', 'AI Systems Developer'],
  company: 'Straux Technologies',
  location: 'Rawalpindi, Pakistan',
  timeZone: 'Asia/Karachi',
  email: 'Hammadrx8@gmail.com',
  phone: '+92 344 0939973',
  resume: '/Hammad_Khan_Resume.pdf',
};

export const socials = [
  { id: 'github', label: 'GitHub', handle: 'hammadk-devv', url: 'https://github.com/hammadk-devv' },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'hammad-khan',
    url: 'https://linkedin.com/in/hammad-khan-a8229a352',
  },
  { id: 'email', label: 'Email', handle: person.email, url: `mailto:${person.email}` },
];

/** Section anchors used by the navigation, routes and scroll-spy. */
export const sections = [
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'work', label: 'Work' },
  { id: 'log', label: 'Log' },
  { id: 'contact', label: 'Contact' },
];

export const facts = [
  { k: 'Based in', v: 'Rawalpindi, Pakistan' },
  { k: 'Building', v: 'Straux Technologies — Founder' },
  { k: 'Studied', v: 'BS Software Engineering, CUST Islamabad' },
  { k: 'Focus', v: 'Backend · AI systems · Full-stack' },
];

/**
 * Disciplines shown in the "Stack" section. `nodes` lists the ids of the
 * architecture-diagram nodes each discipline lights up (see SystemDiagram).
 */
export const disciplines = [
  {
    id: 'backend',
    title: 'Backend Engineering',
    summary:
      'REST APIs, authentication and data models designed to stay readable as the product grows.',
    stack: [
      'Node.js',
      'Express.js',
      'Flask',
      'FastAPI',
      'REST APIs',
      'MongoDB',
      'MySQL',
      'SQL',
      'C++',
    ],
    nodes: ['api', 'auth', 'svc', 'db'],
  },
  {
    id: 'ai',
    title: 'AI Systems',
    summary:
      'LLM routing and orchestration, retrieval with vector stores, and computer-vision pipelines from preprocessing to inference.',
    stack: [
      'Python',
      'LangChain',
      'ChromaDB',
      'TensorFlow / Keras',
      'OpenCV',
      'Scikit-learn',
      'Pandas',
      'NumPy',
    ],
    nodes: ['svc', 'llm', 'vec', 'cv'],
  },
  {
    id: 'product',
    title: 'Full-Stack Product',
    summary:
      'Responsive interfaces and reusable component systems, wired end to end and shipped with Git-based workflows.',
    stack: [
      'React.js',
      'JavaScript',
      'Three.js',
      'Tailwind CSS',
      'Bootstrap',
      'Git / GitHub',
      'Docker',
    ],
    nodes: ['ui', 'api', 'auth'],
  },
];

export const projects = [
  {
    id: 'texvision',
    index: '01',
    title: 'TexVision',
    kicker: 'Final Year Project · Computer Vision',
    summary:
      'An AI-powered web application that automates textile quality inspection, replacing manual visual checks with a deep-learning defect pipeline.',
    points: [
      'CNN pipeline for fabric preprocessing, defect detection and classification',
      'Defect localisation with annotated output and confidence-score visualisation',
      'Flask dashboard with inspection history and automated reports',
    ],
    stack: ['Python', 'Flask', 'TensorFlow / Keras', 'OpenCV', 'MongoDB'],
    live: 'https://texvision.shop',
  },
  {
    id: 'gateway',
    index: '02',
    title: 'Multi-Model LLM Gateway',
    kicker: 'AI Infrastructure',
    summary:
      'A centralised service layer that routes and orchestrates requests across multiple LLM providers, so downstream apps integrate once.',
    points: [
      'Multi-LLM routing and orchestration behind one API',
      'Automated workflow execution across providers',
      'Retrieval with LangChain and ChromaDB',
    ],
    stack: ['Python', 'FastAPI / Flask', 'LangChain', 'ChromaDB', 'REST APIs'],
    live: 'https://llm-gateway-demo.vercel.app',
  },
  {
    id: 'trading',
    index: '03',
    title: 'Trading Confluence Engine',
    kicker: 'Applied ML · Market Analysis',
    summary:
      'A market-analysis system that combines technical, sentiment and market-structure signals into a single view to support trading decisions.',
    points: [
      'Signal confluence across technical, sentiment and structure inputs',
      'Data pipeline in Pandas and NumPy, models in Scikit-learn',
      'Visual analysis with Matplotlib',
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib'],
    live: 'https://trading-engine-demo.vercel.app',
  },
  {
    id: 'cadence',
    index: '04',
    title: 'Cadence Mart',
    kicker: 'Full-Stack Commerce · formerly QuickCart',
    summary:
      'A MERN e-commerce platform with authentication, product management and cart — containerised and shipped through CI/CD.',
    points: [
      'Secure authentication, product discovery and cart',
      'RESTful API with Docker containerisation',
      'GitHub Actions CI/CD, deployed on Vercel',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Docker', 'GitHub Actions'],
    live: 'https://cadence-mart.vercel.app/',
  },
];

/** Career log, newest first. */
export const log = [
  {
    when: 'Now',
    role: 'Founder',
    org: 'Straux Technologies',
    detail: 'Building a software company around backend, AI and full-stack product engineering.',
  },
  {
    when: '2025 — 26',
    role: 'Final Year Project',
    org: 'TexVision · CUST',
    detail: 'Deep-learning fabric defect detection and quality inspection system.',
  },
  {
    when: 'Aug — Sep 2025',
    role: 'Web Development Intern',
    org: 'Invogue Solutions',
    detail:
      'Full-stack React, Node.js, Express and MongoDB apps; REST APIs and authentication; reusable UI components; Git-based testing and delivery.',
  },
  {
    when: '2022 — 26',
    role: 'BS Software Engineering',
    org: 'Capital University of Science & Technology',
    detail: 'Islamabad. Algorithms, system design, SDLC and software architecture.',
  },
];

export const certifications = [
  { title: "CS50's Introduction to Cybersecurity", issuer: 'Harvard University · edX' },
  { title: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy' },
  { title: 'Web Development Specialization', issuer: 'Invogue Solutions' },
];
