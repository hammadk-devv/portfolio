import { useRef, useState } from 'react';
import { motion, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import './HeroRegister.css';

// Static engraving and pigment geometry; spring values only transform whole plates.
const CONTOURS = Array.from({ length: 24 }, (_, line) => {
  const phase = (line / 24) * Math.PI * 2;
  return (
    Array.from({ length: 361 }, (_, step) => {
      const angle = (step / 360) * Math.PI * 2;
      const radius = 89 + 30 * Math.cos(8 * angle + phase);
      return `${step ? 'L' : 'M'}${(140 + radius * Math.cos(angle)).toFixed(2)},${(140 + radius * Math.sin(angle)).toFixed(2)}`;
    }).join(' ') + 'Z'
  );
});

const PIGMENTS = ['var(--ember-deep)', '#39766f', '#ad8036', 'var(--ink)'];
const SPECKS = Array.from({ length: 48 }, (_, i) => {
  const ring = i % 3;
  const angle = (Math.floor(i / 3) / 16) * Math.PI * 2 + ring * 0.11;
  const radius = 123 + ring * 6;
  return {
    cx: 140 + Math.cos(angle) * radius,
    cy: 140 + Math.sin(angle) * radius,
    r: i % 7 === 0 ? 1.8 : i % 3 === 0 ? 1.1 : 0.65,
    fill: PIGMENTS[i % PIGMENTS.length],
  };
});

export default function HeroRegister() {
  const [alignment, setAlignment] = useState(38);
  const drag = useRef(null);
  const reduced = useReducedMotion();
  const plate = useSpring(38, { stiffness: 110, damping: 24 });
  const progress = useTransform(plate, (value) => (100 - value) / 100);
  const rotate = useTransform(progress, (value) => value * 24);
  const x = useTransform(progress, (value) => value * 12);
  const y = useTransform(progress, (value) => value * -7);
  const orbit = useTransform(progress, (value) => value * -42);
  const aligned = alignment === 100;

  const tune = (value) => {
    const next = Math.round(Math.max(0, Math.min(100, value)));
    setAlignment(next);
    if (reduced) plate.jump(next);
    else plate.set(next);
  };

  return (
    <figure className="hero-register" aria-labelledby="register-caption">
      <div className="hero-register__edition" aria-hidden="true">
        <span>Fig. 01</span>
        <span>A study in precision</span>
      </div>

      <div
        className="hero-register__art"
        aria-hidden="true"
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = {
            pointerId: event.pointerId,
            x: event.clientX,
            value: alignment,
            width: event.currentTarget.getBoundingClientRect().width,
          };
        }}
        onPointerMove={(event) => {
          if (drag.current?.pointerId === event.pointerId) {
            const { x: start, value, width } = drag.current;
            tune(value + ((event.clientX - start) / width) * 100);
          }
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
      >
        <svg viewBox="0 0 280 280" fill="none">
          <circle className="hero-register__guide" cx="140" cy="140" r="135" />
          <circle className="hero-register__rim" cx="140" cy="140" r="125" />
          <circle className="hero-register__rim" cx="140" cy="140" r="57" />
          {[0, 90, 180, 270].map((angle) => (
            <path
              key={angle}
              className="hero-register__mark"
              d="M140 9v14M133 16h14"
              transform={`rotate(${angle} 140 140)`}
            />
          ))}
          <g className="hero-register__ink">
            {CONTOURS.filter((_, i) => i % 2 === 0).map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
          <motion.g
            className="hero-register__ember"
            style={{ rotate, x, y, originX: '140px', originY: '140px' }}
          >
            {CONTOURS.filter((_, i) => i % 2 === 1).map((d, i) => (
              <path key={i} d={d} />
            ))}
          </motion.g>
          <motion.g style={{ rotate: orbit, originX: '140px', originY: '140px' }}>
            <circle
              className="hero-register__accent"
              cx="140"
              cy="140"
              r="130"
              pathLength="100"
              strokeDasharray="8 17"
            />
            {SPECKS.map((speck, i) => (
              <circle key={i} {...speck} />
            ))}
          </motion.g>
        </svg>
        <div className="hero-register__center">
          <span>Code</span>
          <span className="hero-register__ampersand">&amp;</span>
          <span>Craft</span>
        </div>
      </div>

      <figcaption id="register-caption" className="hero-register__caption">
        Independent parts.
        <br />
        One working whole.
      </figcaption>

      <div className="hero-register__control">
        <label htmlFor="hero-registration">
          {aligned ? 'In good register' : 'Drag to align the plates'}
        </label>
        <output htmlFor="hero-registration" aria-hidden="true">
          {String(alignment).padStart(3, '0')} / 100
        </output>
        <input
          id="hero-registration"
          type="range"
          min="0"
          max="100"
          value={alignment}
          onChange={(event) => tune(Number(event.target.value))}
          aria-label="Print plate alignment"
          aria-valuetext={aligned ? '100 percent, plates aligned' : `${alignment} percent aligned`}
          style={{ '--registration': `${alignment}%` }}
        />
      </div>
    </figure>
  );
}
