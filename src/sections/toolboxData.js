import { BRAND_COLORS } from './toolboxColors';

// Skill names and groups remain owned by profile.js. These notes describe the
// tools themselves, not proficiency scores, experience levels or project claims.
// [icon, purpose, official reference]. Non-branded practices use drafting symbols.
const notes = {
  TypeScript: [
    'typescript',
    'Static types for JavaScript, from data contracts to component props.',
    'https://www.typescriptlang.org/docs/',
  ],
  JavaScript: [
    'javascript',
    'Application logic across the browser and the server.',
    'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  ],
  Python: [
    'python',
    'A general-purpose language for services, automation and model workflows.',
    'https://docs.python.org/3/',
  ],
  SQL: [
    'database',
    'Relational queries, joins and data definition.',
    'https://www.postgresql.org/docs/current/tutorial-sql.html',
  ],
  'Node.js': [
    'nodedotjs',
    'A JavaScript runtime for server-side applications and tooling.',
    'https://nodejs.org/en/learn/getting-started/introduction-to-nodejs',
  ],
  'Express.js': [
    'express',
    'HTTP routing and middleware for Node.js services.',
    'https://expressjs.com/',
  ],
  'Next.js Route Handlers': [
    'nextdotjs',
    'Request and response handlers alongside a Next.js application.',
    'https://nextjs.org/docs/app/api-reference/file-conventions/route',
  ],
  FastAPI: [
    'fastapi',
    'Python APIs with typed request models and generated API documentation.',
    'https://fastapi.tiangolo.com/',
  ],
  Flask: [
    'flask',
    'A lightweight foundation for Python web applications.',
    'https://flask.palletsprojects.com/',
  ],
  'REST APIs': [
    'endpoints',
    'Resource-oriented HTTP interfaces between clients and services.',
    'https://developer.mozilla.org/en-US/docs/Glossary/REST',
  ],
  Webhooks: [
    'webhook',
    'Event notifications delivered from one service to another.',
    'https://docs.github.com/en/webhooks/about-webhooks',
  ],
  'OpenAPI/Swagger': [
    'swagger',
    'A machine-readable contract for describing and exploring HTTP APIs.',
    'https://swagger.io/docs/specification/',
  ],
  'React 19': [
    'react',
    'Component-based interfaces built from state and reusable UI logic.',
    'https://react.dev/learn',
  ],
  'Next.js 16': [
    'nextdotjs',
    'React application structure, rendering and routing.',
    'https://nextjs.org/docs',
  ],
  HTML5: [
    'html5',
    'Semantic document structure and native browser controls.',
    'https://developer.mozilla.org/en-US/docs/Web/HTML',
  ],
  CSS3: [
    'css3',
    'Layout, typography, responsive behavior and visual presentation.',
    'https://developer.mozilla.org/en-US/docs/Web/CSS',
  ],
  'Tailwind CSS': [
    'tailwindcss',
    'Utility classes for composing layouts and design decisions.',
    'https://tailwindcss.com/docs',
  ],
  'Material UI': [
    'mui',
    'React components built around the Material Design language.',
    'https://mui.com/material-ui/',
  ],
  Bootstrap: [
    'bootstrap',
    'Responsive layout utilities and interface components.',
    'https://getbootstrap.com/docs/',
  ],
  PostgreSQL: [
    'postgresql',
    'Relational persistence, constraints and transactional data operations.',
    'https://www.postgresql.org/docs/',
  ],
  'Drizzle ORM': [
    'drizzle',
    'Typed schemas and database queries that stay close to SQL.',
    'https://orm.drizzle.team/docs/overview',
  ],
  'SQL migrations': [
    'migration',
    'Versioned changes that move database schemas forward.',
    'https://orm.drizzle.team/docs/migrations',
  ],
  MongoDB: [
    'mongodb',
    'Document-oriented storage for application data.',
    'https://www.mongodb.com/docs/',
  ],
  SQLite: [
    'sqlite',
    'An embedded SQL database stored in a local file.',
    'https://sqlite.org/docs.html',
  ],
  MySQL: ['mysql', 'Relational storage and SQL query processing.', 'https://dev.mysql.com/doc/'],
  RAG: [
    'retrieval',
    'Retrieval supplies source context before model generation.',
    'https://docs.langchain.com/oss/python/langchain/retrieval',
  ],
  'BM25 retrieval': [
    'search',
    'Keyword-based retrieval that ranks documents by term relevance.',
    'https://www.elastic.co/docs/reference/elasticsearch/index-settings/similarity',
  ],
  'Gemini API': [
    'googlegemini',
    'Application access to Google’s Gemini models.',
    'https://ai.google.dev/gemini-api/docs',
  ],
  'Claude API': [
    'claude',
    'Application access to Anthropic’s Claude models.',
    'https://platform.claude.com/docs/en/home',
  ],
  'OpenAI API': [
    'openai',
    'Model APIs for building AI-enabled applications.',
    'https://platform.openai.com/docs/overview',
  ],
  'Structured LLM output': [
    'schema',
    'Model responses shaped to an expected schema.',
    'https://platform.openai.com/docs/guides/structured-outputs',
  ],
  LangChain: [
    'langchain',
    'Compose model calls, retrieval and other application steps.',
    'https://docs.langchain.com/',
  ],
  ChromaDB: [
    'vectors',
    'Store and query embeddings for vector retrieval.',
    'https://docs.trychroma.com/',
  ],
  'TensorFlow/Keras': [
    'tensorflow',
    'Tools for building, training and running neural-network models.',
    'https://www.tensorflow.org/guide/keras',
  ],
  OpenCV: [
    'opencv',
    'Image processing and computer-vision primitives.',
    'https://docs.opencv.org/4.x/',
  ],
  'Better Auth': [
    'betterauth',
    'Application authentication and session management.',
    'https://www.better-auth.com/docs',
  ],
  'Multi-tenant isolation': [
    'isolation',
    'Keep each tenant’s records and permissions separated.',
    'https://www.postgresql.org/docs/current/ddl-rowsecurity.html',
  ],
  'Rate limiting': [
    'limiter',
    'Bound request frequency to protect shared resources.',
    'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429',
  ],
  Idempotency: [
    'repeat',
    'Make retries safe by preventing duplicate side effects.',
    'https://docs.stripe.com/api/idempotent_requests',
  ],
  'Zod validation': ['zod', 'Validate runtime data against explicit schemas.', 'https://zod.dev/'],
  'Stripe Checkout': [
    'stripe',
    'Hosted payment flows backed by Stripe.',
    'https://docs.stripe.com/payments/checkout',
  ],
  'Signed webhooks': [
    'verified',
    'Verify event authenticity before processing a webhook.',
    'https://docs.stripe.com/webhooks',
  ],
  Docker: [
    'docker',
    'Package application processes into reproducible containers.',
    'https://docs.docker.com/',
  ],
  Railway: [
    'railway',
    'Application deployment and managed infrastructure.',
    'https://docs.railway.com/',
  ],
  'Git/GitHub': [
    'git',
    'Version control and a shared home for source code.',
    'https://docs.github.com/',
  ],
  'GitHub Actions': [
    'githubactions',
    'Automated workflows that run alongside repository events.',
    'https://docs.github.com/en/actions',
  ],
  'Node.js test runner': [
    'nodedotjs',
    'Built-in tooling for executing Node.js test suites.',
    'https://nodejs.org/api/test.html',
  ],
  Vitest: ['vitest', 'A test runner built around the Vite ecosystem.', 'https://vitest.dev/guide/'],
  Postman: [
    'postman',
    'Compose, inspect and test API requests.',
    'https://learning.postman.com/docs/introduction/overview/',
  ],
  'DNS/HTTPS': [
    'network',
    'Domain routing and encrypted transport for published applications.',
    'https://developer.mozilla.org/en-US/docs/Web/Security/Transport_Layer_Security',
  ],
  'Google Search Console': [
    'googlesearchconsole',
    'Search indexing, ownership verification and visibility diagnostics.',
    'https://developers.google.com/search/docs/monitor-debug/search-console-start',
  ],
};

export function describeTool(name) {
  const [icon = 'schema', purpose = 'Part of the engineering toolbox.', reference] =
    notes[name] ?? [];
  return { icon, purpose, reference };
}

const PALE_MARKS = new Set([
  'express',
  'nextdotjs',
  'flask',
  'openai',
  'langchain',
  'railway',
  'betterauth',
]);
export function toolboxColor(icon) {
  return PALE_MARKS.has(icon) ? 'var(--cream)' : (BRAND_COLORS[icon] ?? 'var(--cream)');
}
