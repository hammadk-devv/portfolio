import { useEffect } from 'react';
import { motion, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { person } from '../data/profile';
import { scrollToSection } from '../lib/scroll';
import Monogram from './Monogram';
import Icon from './Icon';
import './FooterClosing.css';

export default function FooterClosing() {
  const reduced = useReducedMotion();
  const fold = useSpring(32, { stiffness: 150, damping: 25 });
  const foldSize = useTransform(fold, (value) => `${value}px`);
  const reset = () => (reduced ? fold.jump(32) : fold.set(32));

  useEffect(() => {
    if (reduced) fold.jump(32);
  }, [reduced, fold]);

  return (
    <div className="footer-spread wrap">
      <div className="footer-spread__imprint">
        <p className="label footer-spread__edition">
          Independent by design.<span>HK / 06</span>
        </p>
        <Monogram className="footer-spread__mark text-ember" label="HK monogram" />
        <div className="footer-spread__signature label">
          <span>Backend. AI. Full-stack.</span>
          <span>Built with intent.</span>
        </div>
      </div>

      <motion.a
        href={`mailto:${person.email}`}
        className="footer-letter"
        aria-label={`Over to you. Let's talk — email Hammad Khan at ${person.email}`}
        style={{ '--fold': foldSize }}
        onPointerMove={(event) => {
          if (event.pointerType !== 'mouse' || reduced) return;
          const rect = event.currentTarget.getBoundingClientRect();
          const reach =
            1 -
            Math.min(
              1,
              Math.hypot(rect.right - event.clientX, rect.bottom - event.clientY) / rect.width
            );
          fold.set(32 + reach * 52);
        }}
        onPointerLeave={reset}
        onFocus={() => {
          if (!reduced) fold.set(72);
        }}
        onBlur={reset}
      >
        <div className="footer-letter__content">
          <div className="footer-letter__heading label">
            <span>To the next collaborator</span>
            <span aria-hidden="true">↗</span>
          </div>
          <div className="footer-letter__type" aria-hidden="true">
            <span className="footer-letter__line">
              <span className="footer-letter__base">Over</span>
              <span className="footer-letter__next">Let’s</span>
            </span>
            <span className="footer-letter__line">
              <span className="footer-letter__base">to you.</span>
              <span className="footer-letter__next">talk.</span>
            </span>
          </div>
          <div className="footer-letter__address">
            <span className="label">A conversation starts here</span>
            <span>
              {person.email}
              <Icon name="arrow" size={18} />
            </span>
          </div>
        </div>
      </motion.a>

      <button
        type="button"
        className="footer-spread__return label"
        onClick={() => scrollToSection('top')}
      >
        <span>Back to top</span>
        <Icon name="up" size={16} />
      </button>
    </div>
  );
}
