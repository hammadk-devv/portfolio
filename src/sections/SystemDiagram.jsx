import { useId } from 'react';

/**
 * A small architecture map. Nodes light up for the discipline in focus;
 * edges between two lit nodes carry a flowing dash.
 */
const NODES = {
  ui: { x: 260, y: 48, label: 'Client UI' },
  auth: { x: 92, y: 150, label: 'Auth' },
  api: { x: 260, y: 150, label: 'REST API' },
  db: { x: 428, y: 252, label: 'PostgreSQL' },
  svc: { x: 260, y: 252, label: 'Services' },
  llm: { x: 92, y: 354, label: 'LLM Providers' },
  pay: { x: 428, y: 354, label: 'Stripe Hooks' },
  rag: { x: 92, y: 444, label: 'BM25 / RAG' },
};
const EDGES = [
  ['ui', 'api'],
  ['auth', 'api'],
  ['api', 'svc'],
  ['svc', 'db'],
  ['svc', 'llm'],
  ['svc', 'pay'],
  ['llm', 'rag'],
];
const W = 124;
const H = 40;

/** Orthogonal connector between node centres. */
const path = (a, b) => {
  const p = NODES[a];
  const q = NODES[b];
  if (p.x === q.x || p.y === q.y) return `M${p.x} ${p.y}L${q.x} ${q.y}`;
  const midY = (p.y + q.y) / 2;
  return `M${p.x} ${p.y}V${midY}H${q.x}V${q.y}`;
};

const SystemDiagram = ({ active = [], title }) => {
  const on = new Set(active);
  const gridId = `grid-${useId().replace(/:/g, '')}`; // unique: several maps can be on the page
  return (
    <svg viewBox="0 0 520 480" className="block h-auto w-full" role="img" aria-label={title}>
      <defs>
        <pattern id={gridId} width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgb(246 232 211 / 0.09)" />
        </pattern>
      </defs>
      <rect width="520" height="480" fill={`url(#${gridId})`} />
      {EDGES.map(([a, b]) => {
        const lit = on.has(a) && on.has(b);
        return (
          <g key={a + b}>
            <path d={path(a, b)} fill="none" stroke="rgb(246 232 211 / 0.16)" strokeWidth="1.2" />
            <path
              d={path(a, b)}
              fill="none"
              stroke="var(--ember)"
              strokeWidth="1.6"
              strokeDasharray="4 8"
              style={{
                opacity: lit ? 1 : 0,
                transition: 'opacity .5s',
                animation: lit ? 'dash-flow .9s linear infinite' : 'none',
              }}
            />
          </g>
        );
      })}
      {Object.entries(NODES).map(([id, n]) => {
        const lit = on.has(id);
        return (
          <g key={id} transform={`translate(${n.x - W / 2} ${n.y - H / 2})`}>
            <rect
              width={W}
              height={H}
              rx={H / 2}
              fill={lit ? 'var(--ember)' : 'var(--ink)'}
              stroke={lit ? 'var(--ember)' : 'rgb(246 232 211 / 0.25)'}
              style={{ transition: 'fill .45s, stroke .45s' }}
            />
            <text
              x={W / 2}
              y={H / 2 + 4}
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
              fontSize="11"
              letterSpacing="1"
              fill={lit ? 'var(--ink)' : 'rgb(246 232 211 / 0.6)'}
              style={{ transition: 'fill .45s', textTransform: 'uppercase' }}
            >
              {n.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export default SystemDiagram;
