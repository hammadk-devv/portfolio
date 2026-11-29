// The same eight components and seven relationships in every discipline.
// Position changes reveal emphasis, never a different or invented architecture.
export const COMPONENTS = {
  ui: {
    label: 'Client UI',
    color: '#d6b976',
    detail: 'The product interface sends requests to the REST API.',
  },
  auth: {
    label: 'Auth',
    color: '#d6b976',
    detail: 'Authentication verifies identity and protects access to the API.',
  },
  api: {
    label: 'REST API',
    color: 'var(--ember)',
    detail: 'Validated requests enter through the API and pass to the service layer.',
  },
  svc: {
    label: 'Services',
    color: 'var(--cream)',
    detail: 'Business logic coordinates persistence, model providers and payment events.',
  },
  db: {
    label: 'PostgreSQL',
    color: '#80afa2',
    detail: 'Services read and persist application data in PostgreSQL.',
  },
  llm: {
    label: 'LLM Providers',
    color: '#b4a0c0',
    detail: 'The provider layer connects services to language models and retrieved context.',
  },
  pay: {
    label: 'Stripe Hooks',
    color: '#dc926e',
    detail: 'Signed Stripe webhook events enter the service layer for idempotent processing.',
  },
  rag: {
    label: 'BM25 / RAG',
    color: '#80afa2',
    detail: 'BM25 retrieval supplies relevant context to ground model responses.',
  },
};

export const CONNECTIONS = [
  { from: 'ui', to: 'api', bend: -24, color: '#d6b976', label: 'Client → API: product requests' },
  { from: 'auth', to: 'api', bend: 42, color: '#d6b976', label: 'Auth → API: verified identity' },
  {
    from: 'api',
    to: 'svc',
    bend: 28,
    color: 'var(--ember)',
    label: 'API → services: validated requests',
  },
  {
    from: 'svc',
    to: 'db',
    bend: -28,
    color: '#80afa2',
    label: 'Services → PostgreSQL: persistence',
  },
  {
    from: 'svc',
    to: 'llm',
    bend: 32,
    color: '#b4a0c0',
    label: 'Services → providers: model calls',
  },
  {
    from: 'pay',
    to: 'svc',
    bend: 38,
    color: '#dc926e',
    label: 'Stripe → services: webhook events',
  },
  {
    from: 'rag',
    to: 'llm',
    bend: -25,
    color: '#80afa2',
    label: 'Retrieval → providers: grounding context',
  },
];

export const layouts = {
  backend: {
    ui: { x: 280, y: 61 },
    auth: { x: 113, y: 150 },
    api: { x: 385, y: 150 },
    svc: { x: 280, y: 277 },
    db: { x: 462, y: 304 },
    llm: { x: 92, y: 309 },
    pay: { x: 380, y: 422 },
    rag: { x: 175, y: 422 },
  },
  ai: {
    ui: { x: 280, y: 61 },
    auth: { x: 112, y: 148 },
    api: { x: 426, y: 142 },
    svc: { x: 280, y: 246 },
    db: { x: 469, y: 299 },
    llm: { x: 112, y: 294 },
    pay: { x: 395, y: 422 },
    rag: { x: 208, y: 416 },
  },
  product: {
    ui: { x: 280, y: 93 },
    auth: { x: 116, y: 201 },
    api: { x: 402, y: 211 },
    svc: { x: 280, y: 342 },
    db: { x: 473, y: 355 },
    llm: { x: 76, y: 347 },
    pay: { x: 408, y: 438 },
    rag: { x: 137, y: 438 },
  },
};

/** A softly drafted focus contour, with a fixed command count for morphing. */
export function envelope(positions, active, inset = 0) {
  const nodes = active.map((id) => positions[id]);
  if (!nodes.length) return '';
  const center = nodes.reduce(
    (p, n) => ({ x: p.x + n.x / nodes.length, y: p.y + n.y / nodes.length }),
    { x: 0, y: 0 }
  );
  const points = Array.from({ length: 8 }, (_, i) => {
    const angle = (i * Math.PI) / 4;
    const x = Math.cos(angle);
    const y = Math.sin(angle);
    const radius =
      Math.max(...nodes.map((n) => (n.x - center.x) * x + (n.y - center.y) * y)) + 43 - inset;
    return { x: center.x + x * radius, y: center.y + y * radius };
  });
  return (
    `M${points[0].x} ${points[0].y}` +
    points
      .map((p, i) => {
        const before = points[(i + 7) % 8];
        const next = points[(i + 1) % 8];
        const after = points[(i + 2) % 8];
        return `C${p.x + (next.x - before.x) / 6} ${p.y + (next.y - before.y) / 6} ${next.x - (after.x - p.x) / 6} ${next.y - (after.y - p.y) / 6} ${next.x} ${next.y}`;
      })
      .join('') +
    'Z'
  );
}

/** One cubic command in every state keeps spring interpolation continuous. */
export function route(a, b, bend) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const length = Math.hypot(dx, dy);
  const nx = (-dy / length) * bend;
  const ny = (dx / length) * bend;
  return `M${a.x} ${a.y}C${a.x + dx / 3 + nx} ${a.y + dy / 3 + ny} ${a.x + (dx * 2) / 3 + nx} ${a.y + (dy * 2) / 3 + ny} ${b.x} ${b.y}`;
}
