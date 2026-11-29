/**
 * Generative cover art for each project, drawn in the site's halftone
 * print language. Pure SVG: crisp at any size, a few KB each, no requests.
 */
const C = 'rgb(246 232 211 / 0.85)';
const C_DIM = 'rgb(246 232 211 / 0.18)';
const MONO = { fontFamily: 'JetBrains Mono, monospace', fontSize: 12, letterSpacing: 1.5 };

const Defs = ({ id }) => (
  <defs>
    <pattern id={`dots-${id}`} width="8" height="8" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="4" r="1.6" fill="var(--ember)" />
    </pattern>
    <radialGradient id={`glow-${id}`} cx="0.62" cy="0.45" r="0.7">
      <stop offset="0" stopColor="#3a2117" />
      <stop offset="1" stopColor="var(--ink-2)" />
    </radialGradient>
  </defs>
);

const Frame = ({ id, children, caption }) => (
  <>
    <Defs id={id} />
    <rect width="800" height="500" fill={`url(#glow-${id})`} />
    {children}
    <text x="28" y="472" fill={C_DIM} {...MONO}>
      {caption}
    </text>
  </>
);

/* Deterministic pseudo-random, so covers are identical on every render. */
const rand = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

const TexVision = () => (
  <Frame id="tex" caption="FIG. 01 — DEFECT LOCALISATION">
    <pattern id="weave" width="24" height="24" patternUnits="userSpaceOnUse">
      <rect width="12" height="24" fill="rgb(246 232 211 / 0.07)" />
      <rect y="0" width="24" height="12" fill="rgb(246 232 211 / 0.05)" />
    </pattern>
    <rect x="28" y="28" width="744" height="420" rx="6" fill="url(#weave)" />
    <path d="M500 196c26-18 70-10 82 16s-6 58-34 66-62 4-72-22 0-44 24-60z" fill="url(#dots-tex)" />
    <rect
      x="458"
      y="168"
      width="148"
      height="138"
      fill="none"
      stroke="var(--ember)"
      strokeWidth="2"
    />
    {[
      [458, 168, 1, 1],
      [606, 168, -1, 1],
      [458, 306, 1, -1],
      [606, 306, -1, -1],
    ].map(([x, y, dx, dy]) => (
      <path
        key={`${x}${y}`}
        d={`M${x} ${y + dy * 18}V${y}H${x + dx * 18}`}
        stroke={C}
        strokeWidth="3"
        fill="none"
      />
    ))}
    <rect x="458" y="140" width="118" height="24" fill="var(--ember)" />
    <text x="468" y="157" fill="var(--ink)" {...MONO}>
      DEFECT · CNN
    </text>
    <g className="cover-scan" style={{ '--scan': '380px' }}>
      <rect x="28" y="40" width="744" height="2" fill="var(--ember)" opacity="0.7" />
      <rect x="28" y="20" width="744" height="22" fill="var(--ember)" opacity="0.08" />
    </g>
  </Frame>
);

const Gateway = () => {
  const providers = [130, 250, 370];
  return (
    <Frame id="gw" caption="FIG. 02 — ONE API, MANY MODELS">
      <circle cx="120" cy="250" r="42" fill="url(#dots-gw)" />
      <text x="120" y="320" textAnchor="middle" fill={C} {...MONO}>
        REQUEST
      </text>
      {providers.map((y) => (
        <path
          key={y}
          d={`M470 250C560 250 560 ${y} 640 ${y}`}
          fill="none"
          stroke="var(--ember)"
          strokeWidth="2"
          strokeDasharray="4 8"
          className="cover-flow"
        />
      ))}
      <path
        d="M162 250H330"
        stroke="var(--ember)"
        strokeWidth="2"
        strokeDasharray="4 8"
        className="cover-flow"
      />
      <path d="M400 160l70 40v100l-70 40-70-40V200z" fill="var(--ember)" />
      <text x="400" y="246" textAnchor="middle" fill="var(--ink)" {...MONO} fontSize="13">
        ROUTER
      </text>
      <text x="400" y="264" textAnchor="middle" fill="var(--ink)" {...MONO} fontSize="10">
        ORCHESTRATE
      </text>
      <path d="M400 340v44" stroke={C_DIM} strokeWidth="2" />
      <ellipse cx="400" cy="396" rx="48" ry="12" fill="none" stroke={C} strokeWidth="1.5" />
      <path
        d="M352 396v30c0 7 21 12 48 12s48-5 48-12v-30"
        fill="none"
        stroke={C}
        strokeWidth="1.5"
      />
      <text x="470" y="424" fill={C_DIM} {...MONO}>
        VECTOR STORE
      </text>
      {providers.map((y, i) => (
        <g key={y}>
          <rect
            x="640"
            y={y - 22}
            width="120"
            height="44"
            rx="22"
            fill="none"
            stroke={C}
            strokeWidth="1.5"
          />
          <text x="700" y={y + 4} textAnchor="middle" fill={C} {...MONO}>
            LLM · {String.fromCharCode(65 + i)}
          </text>
        </g>
      ))}
    </Frame>
  );
};

const candles = (() => {
  const r = rand(42);
  let p = 300;
  return Array.from({ length: 30 }, (_, i) => {
    const o = p;
    const c = o + (r() - 0.46) * 46 - i * 0.6;
    const hi = Math.min(o, c) - r() * 22;
    const lo = Math.max(o, c) + r() * 22;
    p = c;
    return { x: 50 + i * 23, o, c, hi, lo };
  });
})();

const Trading = () => (
  <Frame id="tr" caption="FIG. 03 — SIGNAL CONFLUENCE">
    {[120, 200, 280, 360].map((y) => (
      <path key={y} d={`M28 ${y}H772`} stroke={C_DIM} strokeDasharray="2 6" />
    ))}
    {candles.map((k) => (
      <g key={k.x} opacity="0.85">
        <path d={`M${k.x + 6} ${k.hi}V${k.lo}`} stroke={k.c < k.o ? 'var(--ember)' : C} />
        <rect
          x={k.x}
          y={Math.min(k.o, k.c)}
          width="12"
          height={Math.max(2, Math.abs(k.c - k.o))}
          fill={k.c < k.o ? 'var(--ember)' : 'none'}
          stroke={k.c < k.o ? 'none' : C}
        />
      </g>
    ))}
    {[
      ['M28 110C220 90 380 220 600 176', 'TECHNICAL'],
      ['M28 400C240 380 400 250 600 176', 'SENTIMENT'],
      ['M28 250C200 300 420 140 600 176', 'STRUCTURE'],
    ].map(([d, label], i) => (
      <g key={label}>
        <path
          d={d}
          fill="none"
          stroke={i === 0 ? 'var(--ember)' : C}
          strokeWidth="2"
          opacity={0.9}
        />
        <text x="36" y={[100, 422, 240][i]} fill={C} {...MONO} fontSize="10">
          {label}
        </text>
      </g>
    ))}
    <circle cx="600" cy="176" r="44" fill="url(#dots-tr)" />
    <circle cx="600" cy="176" r="8" fill="var(--ember)" />
    <circle cx="600" cy="176" r="62" fill="none" stroke="var(--ember)" strokeDasharray="3 6" />
  </Frame>
);

const Cadence = () => (
  <Frame id="cm" caption="FIG. 04 — STOREFRONT → PIPELINE">
    {Array.from({ length: 8 }, (_, i) => {
      const x = 40 + (i % 4) * 140;
      const y = 40 + Math.floor(i / 4) * 170;
      const hot = i === 5;
      return (
        <g key={i} transform={hot ? 'translate(0 -14)' : undefined}>
          <rect
            x={x}
            y={y}
            width="120"
            height="150"
            rx="10"
            fill={hot ? 'var(--ember)' : 'none'}
            stroke={hot ? 'none' : C_DIM}
          />
          <circle
            cx={x + 60}
            cy={y + 58}
            r="30"
            fill={hot ? 'var(--ink)' : `url(#dots-cm)`}
            opacity={hot ? 0.9 : 0.55}
          />
          <rect
            x={x + 16}
            y={y + 108}
            width="64"
            height="6"
            rx="3"
            fill={hot ? 'var(--ink)' : C_DIM}
          />
          <rect
            x={x + 16}
            y={y + 122}
            width="36"
            height="6"
            rx="3"
            fill={hot ? 'var(--ink)' : C_DIM}
          />
        </g>
      );
    })}
    <path d="M640 120V380" stroke={C_DIM} strokeWidth="2" />
    {['BUILD', 'TEST', 'DOCKER', 'DEPLOY'].map((s, i) => (
      <g key={s} transform={`translate(600 ${100 + i * 90})`}>
        <rect
          width="150"
          height="40"
          rx="20"
          fill={i === 3 ? 'var(--ember)' : 'var(--ink-2)'}
          stroke={i === 3 ? 'none' : C}
        />
        <text x="75" y="25" textAnchor="middle" fill={i === 3 ? 'var(--ink)' : C} {...MONO}>
          {s}
        </text>
      </g>
    ))}
  </Frame>
);

const COVERS = { texvision: TexVision, gateway: Gateway, trading: Trading, cadence: Cadence };

const ProjectCover = ({ id, className = '' }) => {
  const Art = COVERS[id];
  return (
    <svg
      viewBox="0 0 800 500"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <Art />
    </svg>
  );
};

export default ProjectCover;
