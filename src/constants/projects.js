// src/constants/projects.js
/**
 * @typedef {Object} Project
 * @property {number} id - Unique identifier
 * @property {string} title - Project title
 * @property {string} description - Project description
 * @property {string[]} tech - Technologies used
 * @property {string[]} features - Key features
 * @property {string} github - GitHub repository URL
 * @property {string} live - Live demo URL
 * @property {string} image - Image path
 */

export const projects = [
  {
    id: 1,
    title: 'TexVision - AI-Based Fabric Defect Detection',
    description:
      'Engineered an AI-powered web application that automates textile quality inspection, replacing manual visual checks with 95% accuracy in defect detection.',
    category: 'aiml',
    tech: ['Python', 'Flask', 'TensorFlow', 'OpenCV', 'MongoDB'],
    features: [
      'Real-time defect detection with 95%+ accuracy',
      'Automated quality inspection reports',
      'Interactive dashboard with history tracking',
    ],
    github: 'https://github.com/hammadk-devv/texvision',
    live: 'https://texvision-demo.vercel.app',
    image: '/projects/texvision.jpg',
  },
  {
    id: 2,
    title: 'AI Infrastructure Multi-Model LLM Gateway',
    description:
      'Built a scalable gateway for serving multiple Large Language Models (LLMs) with intelligent routing, load balancing, and cost optimization across different AI providers.',
    category: 'backend',
    tech: ['Node.js', 'Express', 'Python', 'FastAPI', 'Redis', 'Docker'],
    features: [
      'Intelligent model routing based on query type',
      'Cost optimization across multiple providers',
      'Real-time monitoring and analytics',
    ],
    github: 'https://github.com/hammadk-devv/llm-gateway',
    live: 'https://llm-gateway-demo.vercel.app',
    image: '/projects/llm-gateway.jpg',
  },
  {
    id: 3,
    title: 'AI Trading Confluence Engine',
    description:
      'Developed an AI-driven trading engine that combines multiple technical indicators and sentiment analysis to generate high-probability trading signals for financial markets.',
    category: 'aiml',
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'WebSocket', 'MongoDB'],
    features: [
      'Multi-strategy signal confluence',
      'Real-time market sentiment analysis',
      'Backtesting with historical data',
    ],
    github: 'https://github.com/hammadk-devv/trading-engine',
    live: 'https://trading-engine-demo.vercel.app',
    image: '/projects/trading-engine.jpg',
  },
  {
    id: 4,
    title: 'Cadence Mart – Premium E-Commerce Platform',
    description:
      'Built a modern production-style MERN e-commerce platform featuring secure authentication, responsive shopping experiences, product discovery, shopping cart functionality, RESTful APIs, CI/CD automation with GitHub Actions, Docker support, and cloud deployment using Vercel.',
    category: 'fullstack',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Docker', 'GitHub Actions'],
    features: [
      'Secure authentication & product discovery',
      'RESTful APIs & Docker containerization',
      'CI/CD automation with GitHub Actions',
    ],
    github: 'https://github.com/hammadk-devv/quickcart',
    live: 'https://cadence-mart.vercel.app/',
    image: '/projects/quickcart.jpg',
  },
];
