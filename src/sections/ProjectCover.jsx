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

const TexVision = () => (
  <Frame id="tex" caption="FIG. 06 — DEFECT LOCALISATION">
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
    <Frame id="gw" caption="FIG. 05 — ONE API, MANY MODELS">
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

const StrauxWeb = () => (
  <Frame id="sw" caption="FIG. 01 — SHIP, THEN HARDEN">
    {/* Browser window built from reusable components */}
    <rect x="40" y="40" width="470" height="380" rx="12" fill="var(--ink)" stroke={C_DIM} />
    <path d="M40 76H510" stroke={C_DIM} />
    {[64, 82, 100].map((x) => (
      <circle key={x} cx={x} cy="58" r="5" fill={C_DIM} />
    ))}
    <rect x="130" y="49" width="300" height="18" rx="9" fill="rgb(246 232 211 / 0.08)" />
    <text x="146" y="62" fill={C} {...MONO} fontSize="10">
      HTTPS://STRAUXTECHNOLOGIES.COM
    </text>
    <rect x="64" y="100" width="200" height="22" rx="4" fill="var(--ember)" />
    <rect x="64" y="132" width="290" height="10" rx="5" fill={C_DIM} />
    <rect x="64" y="150" width="240" height="10" rx="5" fill={C_DIM} />
    {[0, 1, 2].map((i) => (
      <rect
        key={i}
        x={64 + i * 146}
        y="190"
        width="130"
        height="100"
        rx="8"
        fill={i === 1 ? 'url(#dots-sw)' : 'none'}
        stroke={C_DIM}
      />
    ))}
    <rect
      x="64"
      y="310"
      width="422"
      height="86"
      rx="8"
      fill="none"
      stroke="var(--ember)"
      strokeDasharray="4 8"
      className="cover-flow"
    />
    <text x="80" y="358" fill={C} {...MONO}>
      CONTACT → VALIDATE → RATE-LIMIT → ZOHO
    </text>
    {/* Launch checklist */}
    {['HTTPS · DNS', 'CANONICAL 301', 'SITEMAP · 23 URLS', 'ROBOTS.TXT', 'SEARCH CONSOLE'].map(
      (t, i) => (
        <g key={t} transform={`translate(560 ${70 + i * 66})`}>
          <rect
            width="200"
            height="44"
            rx="22"
            fill={i === 2 ? 'var(--ember)' : 'none'}
            stroke={i === 2 ? 'none' : C}
          />
          <text x="22" y="27" fill={i === 2 ? 'var(--ink)' : C} {...MONO} fontSize="11">
            ✓ {t}
          </text>
        </g>
      )
    )}
  </Frame>
);

const Engine = () => {
  const docs = [0.92, 0.71, 0.46, 0.28];
  return (
    <Frame id="en" caption="FIG. 02 — GROUNDED ANSWERS">
      {/* Conversation */}
      <rect x="40" y="48" width="230" height="56" rx="18" fill="none" stroke={C} />
      <text x="58" y="82" fill={C} {...MONO} fontSize="11">
        USER QUERY
      </text>
      <rect x="40" y="330" width="250" height="72" rx="18" fill="var(--ember)" />
      <text x="58" y="362" fill="var(--ink)" {...MONO} fontSize="11">
        STRUCTURED
      </text>
      <text x="58" y="382" fill="var(--ink)" {...MONO} fontSize="11">
        RESPONSE {'{ }'}
      </text>
      {/* BM25 ranking */}
      <text x="330" y="70" fill={C_DIM} {...MONO}>
        BM25 RETRIEVAL
      </text>
      {docs.map((d, i) => (
        <g key={d} transform={`translate(330 ${92 + i * 46})`}>
          <rect width="260" height="30" rx="4" fill="rgb(246 232 211 / 0.06)" />
          <rect
            width={260 * d}
            height="30"
            rx="4"
            fill={i === 0 ? 'var(--ember)' : 'url(#dots-en)'}
          />
          <text x="270" y="20" fill={C} {...MONO} fontSize="10">
            {d.toFixed(2)}
          </text>
        </g>
      ))}
      <path
        d="M270 76C300 76 300 107 330 107"
        fill="none"
        stroke="var(--ember)"
        strokeWidth="2"
        strokeDasharray="4 8"
        className="cover-flow"
      />
      {/* Pluggable providers */}
      {['GEMINI', 'CLAUDE', 'OPENAI', 'MOCK'].map((t, i) => (
        <g key={t} transform={`translate(${330 + i * 112} 300)`}>
          <rect
            width="100"
            height="40"
            rx="20"
            fill={i === 0 ? 'var(--ember)' : 'none'}
            stroke={i === 0 ? 'none' : C}
          />
          <text
            x="50"
            y="25"
            textAnchor="middle"
            fill={i === 0 ? 'var(--ink)' : C}
            {...MONO}
            fontSize="11"
          >
            {t}
          </text>
        </g>
      ))}
      <path
        d="M380 340C380 370 330 366 290 366"
        fill="none"
        stroke="var(--ember)"
        strokeWidth="2"
        strokeDasharray="4 8"
        className="cover-flow"
      />
      <text x="470" y="384" fill={C_DIM} {...MONO}>
        71 TESTS PASSING
      </text>
    </Frame>
  );
};

const LEAD_COLS = [
  ['NEW', 3],
  ['QUALIFIED', 2],
  ['PROPOSAL', 2],
  ['WON', 1],
];

const LeadOS = () => (
  <Frame id="lo" caption="FIG. 03 — ORG-SCOPED PIPELINE">
    {LEAD_COLS.map(([name, n], c) => (
      <g key={name} transform={`translate(${40 + c * 150} 40)`}>
        <text x="0" y="12" fill={C} {...MONO} fontSize="11">
          {name}
        </text>
        <rect y="24" width="134" height="246" rx="10" fill="rgb(246 232 211 / 0.04)" />
        {Array.from({ length: n }, (_, i) => {
          const hot = c === 1 && i === 0;
          return (
            <g key={i} transform={`translate(10 ${36 + i * 72})`}>
              <rect
                width="114"
                height="60"
                rx="8"
                fill={hot ? 'var(--ember)' : 'var(--ink)'}
                stroke={hot ? 'none' : C_DIM}
              />
              <rect
                x="12"
                y="14"
                width="64"
                height="7"
                rx="3.5"
                fill={hot ? 'var(--ink)' : C_DIM}
              />
              <rect
                x="12"
                y="30"
                width="40"
                height="7"
                rx="3.5"
                fill={hot ? 'var(--ink)' : C_DIM}
              />
              <circle cx="96" cy="44" r="6" fill={hot ? 'var(--ink)' : 'url(#dots-lo)'} />
            </g>
          );
        })}
      </g>
    ))}
    <text x="650" y="52" fill={C_DIM} {...MONO} fontSize="10">
      ORG · A
    </text>
    {/* Workflow worker: trigger → run → steps */}
    <path d="M100 368H620" stroke="var(--ember)" strokeDasharray="4 8" className="cover-flow" />
    {['TRIGGER', 'RUN', 'STEP 1', 'STEP 2'].map((t, i) => (
      <g key={t} transform={`translate(${40 + i * 170} 350)`}>
        <rect
          width="120"
          height="36"
          rx="18"
          fill={i === 1 ? 'var(--ember)' : 'var(--ink-2)'}
          stroke={i === 1 ? 'none' : C}
        />
        <text
          x="60"
          y="23"
          textAnchor="middle"
          fill={i === 1 ? 'var(--ink)' : C}
          {...MONO}
          fontSize="11"
        >
          {t}
        </text>
      </g>
    ))}
  </Frame>
);

const EVENTS = ['EVT_7F2A', 'EVT_91C0', 'EVT_91C0', 'EVT_B3E8'];

const Billing = () => (
  <Frame id="bi" caption="FIG. 04 — EXACTLY-ONCE METERING">
    {/* Usage events; the duplicate is rejected by its idempotency key */}
    {EVENTS.map((k, i) => {
      const dup = i === 2;
      return (
        <g key={i} transform={`translate(40 ${56 + i * 62})`} opacity={dup ? 0.5 : 1}>
          <rect
            width="190"
            height="42"
            rx="21"
            fill="none"
            stroke={dup ? 'var(--ember)' : C}
            strokeDasharray={dup ? '4 6' : undefined}
          />
          <text x="20" y="26" fill={C} {...MONO} fontSize="11">
            {k}
          </text>
          {dup && <path d="M150 12l18 18M168 12l-18 18" stroke="var(--ember)" strokeWidth="2" />}
        </g>
      );
    })}
    <path
      d="M230 160H330"
      stroke="var(--ember)"
      strokeWidth="2"
      strokeDasharray="4 8"
      className="cover-flow"
    />
    {/* Meter */}
    <circle cx="430" cy="160" r="96" fill="none" stroke={C_DIM} strokeWidth="14" />
    <circle
      cx="430"
      cy="160"
      r="96"
      fill="none"
      stroke="var(--ember)"
      strokeWidth="14"
      strokeDasharray="420 604"
      transform="rotate(-90 430 160)"
    />
    <text x="430" y="156" textAnchor="middle" fill={C} {...MONO} fontSize="20">
      INTEGER
    </text>
    <text x="430" y="180" textAnchor="middle" fill={C_DIM} {...MONO} fontSize="10">
      MICRO-UNIT COSTING
    </text>
    {/* Stripe webhook */}
    <path d="M526 160H600" stroke={C_DIM} strokeWidth="2" />
    <rect x="600" y="132" width="160" height="56" rx="28" fill="var(--ember)" />
    <text x="680" y="158" textAnchor="middle" fill="var(--ink)" {...MONO} fontSize="11">
      STRIPE
    </text>
    <text x="680" y="174" textAnchor="middle" fill="var(--ink)" {...MONO} fontSize="9">
      SIGNED WEBHOOK
    </text>
    <path
      d="M680 188V320H430V256"
      fill="none"
      stroke={C}
      strokeDasharray="4 8"
      className="cover-flow"
    />
    <text x="450" y="310" fill={C_DIM} {...MONO} fontSize="10">
      DEDUPE · RECONCILE · RETRY
    </text>
    <rect x="40" y="360" width="720" height="1" fill={C_DIM} />
    <text x="40" y="400" fill={C} {...MONO} fontSize="11">
      QUOTA · API + AI TOKENS
    </text>
    <rect x="300" y="388" width="460" height="14" rx="7" fill="rgb(246 232 211 / 0.08)" />
    <rect x="300" y="388" width="330" height="14" rx="7" fill="url(#dots-bi)" />
  </Frame>
);

const COVERS = {
  'straux-web': StrauxWeb,
  engine: Engine,
  leados: LeadOS,
  billing: Billing,
  gateway: Gateway,
  texvision: TexVision,
};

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
