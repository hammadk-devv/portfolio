import { useEffect, useId, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { COMPONENTS, CONNECTIONS, envelope, layouts, route } from './systemGeometry';
import './SystemDiagram.css';

const SPRING = { type: 'spring', stiffness: 95, damping: 23, mass: 0.8 };

/** Drafting symbols describe function rather than borrowing technology logos. */
function Glyph({ kind }) {
  switch (kind) {
    case 'ui':
      return (
        <>
          <rect x="-25" y="-19" width="50" height="38" rx="5" />
          <path d="M-25-8h50M-15 1h12v11h-12M5 1h12M5 8h9" />
        </>
      );
    case 'auth':
      return (
        <>
          <path d="M0-27 24-14v28L0 27-24 14v-28Z" />
          <circle r="11" />
          <path d="M0-3v8M-4 5h8" />
        </>
      );
    case 'api':
      return (
        <>
          <path d="m0-29 29 29L0 29-29 0Z" />
          <path d="m-16-5-6 5 6 5M16-5l6 5-6 5M-9 0H9" />
          <circle r="4" />
        </>
      );
    case 'db':
      return (
        <>
          <ellipse cy="-18" rx="24" ry="8" />
          <path d="M-24-18v36c0 11 48 11 48 0v-36M-24-1c0 11 48 11 48 0M-24 9c0 11 48 11 48 0" />
        </>
      );
    case 'llm':
      return (
        <>
          {[0, 60, 120].map((angle) => (
            <ellipse key={angle} rx="12" ry="28" transform={`rotate(${angle})`} />
          ))}
          <circle r="4" />
        </>
      );
    case 'pay':
      return (
        <>
          <path d="m0-27 27 27L0 27-27 0Z" />
          <path d="M-12-6H7a6 6 0 0 1 0 12H-7m-5-12 5-5m-5 5 5 5M12 6l-5 5" />
        </>
      );
    case 'rag':
      return (
        <>
          <path d="m0-26 28 15L0 4-28-11ZM-28 0 0 15 28 0M-28 11 0 26 28 11" />
          <path d="m-10-12 10-5 10 5-10 5Z" />
        </>
      );
    default:
      return (
        <>
          {[0, 30, 60, 90, 120, 150].map((angle, i) => (
            <ellipse
              key={angle}
              rx="57"
              ry="27"
              stroke={['var(--cream)', '#80afa2', '#d6b976'][i % 3]}
              transform={`rotate(${angle})`}
            />
          ))}
          <circle r="40" />
          <circle r="6" />
        </>
      );
  }
}

export default function SystemDiagram({ active = [], title }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.1 });
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(() => !document.hidden);
  const [selected, setSelected] = useState(null);
  const [preview, setPreview] = useState(null);
  const [paused, setPaused] = useState(false);
  const detailId = `system-${useId().replace(/:/g, '')}`;
  const mode = active.includes('ui') ? 'product' : active.includes('llm') ? 'ai' : 'backend';
  const positions = layouts[mode];
  const inspected = preview ?? selected;
  const component = COMPONENTS[inspected];
  const on = new Set(active);
  const transition = reduced ? { duration: 0 } : SPRING;

  useEffect(() => {
    const update = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  return (
    <figure
      className="system-instrument"
      ref={ref}
      data-mode={mode}
      data-running={inView && visible && !reduced && !paused}
    >
      <p id={`${detailId}-help`} className="sr-only">
        Select a component to inspect its connections. Use Tab to focus, Enter or Space to select,
        and Escape to reset.
      </p>
      <svg
        viewBox="0 0 560 520"
        role="group"
        aria-label={title}
        aria-describedby={`${detailId}-help`}
      >
        <defs>
          <pattern
            id={`${detailId}-hatch`}
            width="7"
            height="7"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(35)"
          >
            <path d="M0 0V7" stroke="var(--cream)" strokeOpacity="0.08" strokeWidth="0.6" />
          </pattern>
        </defs>
        <g className="system-instrument__scaffold" aria-hidden="true">
          <circle cx="280" cy="254" r="177" />
          <circle cx="280" cy="254" r="215" strokeDasharray="1 9" />
          <path d="M280 15v29M280 465v29M40 254h29M491 254h29" />
          <path d="M59 24H24v35M501 24h35v35M24 461v35h35M501 496h35v-35" />
          <text x="43" y="513">
            HK / SYSTEMS AT WORK
          </text>
          <text x="518" y="513" textAnchor="end">
            {mode === 'backend' ? '01' : mode === 'ai' ? '02' : '03'} / 03
          </text>
        </g>

        <g
          className="system-instrument__domain"
          aria-hidden="true"
          style={{
            '--domain': { backend: 'var(--ember)', ai: '#b4a0c0', product: '#d6b976' }[mode],
          }}
        >
          <motion.path
            animate={{ d: envelope(positions, active) }}
            transition={transition}
            fill={`url(#${detailId}-hatch)`}
          />
          <motion.path
            animate={{ d: envelope(positions, active, 8) }}
            transition={transition}
            className="system-instrument__domain-inset"
          />
        </g>
        <g aria-hidden="true">
          {CONNECTIONS.map(({ from, to, bend, color, label }, i) => {
            const lit = on.has(from) && on.has(to);
            const traced = inspected && (from === inspected || to === inspected);
            const dim = inspected && !traced;
            const d = route(positions[from], positions[to], bend);
            return (
              <g
                key={from + to}
                className="system-instrument__connection"
                style={{ '--signal': color }}
              >
                <title>{label}</title>
                <motion.path
                  className="system-instrument__wire"
                  animate={{ d, opacity: dim ? 0.07 : traced ? 0.85 : lit ? 0.5 : 0.13 }}
                  transition={transition}
                />
                <motion.path
                  className="system-instrument__signal"
                  pathLength="100"
                  strokeDasharray="2 7 0.5 90.5"
                  animate={{ d, opacity: !dim && (lit || traced) ? 1 : 0 }}
                  transition={transition}
                  style={{
                    animationDelay: `${-i * 0.61}s`,
                    animationDuration: `${3.2 + i * 0.21}s`,
                  }}
                />
              </g>
            );
          })}
        </g>

        {Object.entries(COMPONENTS).map(([id, node], i) => {
          const { x, y } = positions[id];
          const focused = inspected === id;
          const related =
            !inspected ||
            focused ||
            CONNECTIONS.some(
              ({ from, to }) =>
                (from === inspected && to === id) || (to === inspected && from === id)
            );
          return (
            <motion.g
              key={id}
              data-component={id}
              className="system-instrument__node"
              data-selected={focused}
              role="button"
              tabIndex={0}
              aria-label={`${node.label}. ${node.detail}`}
              aria-pressed={selected === id}
              animate={{ x, y, opacity: related ? 1 : 0.3 }}
              transition={transition}
              style={{ '--node-color': node.color }}
              onPointerEnter={(event) => {
                if (event.pointerType !== 'touch') setPreview(id);
              }}
              onPointerLeave={() => setPreview(null)}
              onFocus={() => setPreview(id)}
              onBlur={() => setPreview(null)}
              onClick={() => setSelected((current) => (current === id ? null : id))}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setSelected((current) => (current === id ? null : id));
                }
                if (event.key === 'Escape') {
                  setSelected(null);
                  setPreview(null);
                }
              }}
            >
              <circle className="system-instrument__hit" r="48" />
              <circle className="system-instrument__focus" r={id === 'svc' ? 64 : 36} />
              <motion.g
                className="system-instrument__glyph"
                animate={{
                  opacity: on.has(id) || focused ? 1 : 0.42,
                  rotate: id === 'svc' ? { backend: 0, ai: 60, product: 120 }[mode] : 0,
                }}
                transition={transition}
              >
                <Glyph kind={id} />
              </motion.g>
              <text
                className="system-instrument__index"
                x={id === 'svc' ? -62 : -32}
                y={id === 'svc' ? -48 : -36}
              >
                {String(i + 1).padStart(2, '0')}
              </text>
              <text
                className="system-instrument__name"
                y={id === 'svc' ? 82 : 51}
                textAnchor="middle"
              >
                {node.label}
              </text>
            </motion.g>
          );
        })}
      </svg>

      <figcaption className="system-instrument__readout">
        <div className="system-instrument__legend">
          <span>{component ? component.label : 'One connected system'}</span>
          <div className="system-instrument__controls">
            <button
              type="button"
              aria-label={paused ? 'Resume data signals' : 'Pause data signals'}
              aria-pressed={paused}
              onClick={() => setPaused((value) => !value)}
              disabled={reduced}
            >
              {paused ? 'Play' : 'Pause'}
            </button>
            <button
              type="button"
              onClick={() => {
                setSelected(null);
                setPreview(null);
              }}
              disabled={!inspected}
            >
              Reset ↺
            </button>
          </div>
        </div>
        <p aria-live="polite" aria-atomic="true">
          {component
            ? component.detail
            : 'Select a component to trace its connections. Signals follow the discipline in focus.'}
        </p>
      </figcaption>
    </figure>
  );
}
