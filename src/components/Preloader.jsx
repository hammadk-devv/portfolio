import { useEffect, useRef } from 'react';
import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { EASE_INOUT } from '../lib/motion';
import { PORTRAIT_SIZES, PORTRAIT_SRCSET } from './portrait';
import Monogram from './Monogram';
import { markIntroSeen } from '../lib/intro';

/** Resolves when fonts and the hero portrait are ready, or after `ms`. */
function assetsReady(ms) {
  const img = new Image();
  img.sizes = PORTRAIT_SIZES;
  img.srcset = PORTRAIT_SRCSET;
  const work = Promise.all([document.fonts?.ready, img.decode().catch(() => {})]);
  return Promise.race([work, new Promise((r) => setTimeout(r, ms))]);
}

/**
 * The counter reports real loading: it eases toward 85 while waiting and only
 * completes once the fonts and portrait are decoded, so the hero never pops in.
 */
const Preloader = ({ onDone }) => {
  const progress = useMotionValue(0);
  const counter = useRef(null);
  const fill = useTransform(progress, (p) => `inset(${100 - p}% 0 0 0)`);

  useEffect(() => {
    let cancelled = false;
    const unsub = progress.on('change', (v) => {
      if (counter.current) counter.current.textContent = String(Math.round(v)).padStart(3, '0');
    });
    const crawl = animate(progress, 85, { duration: 1.8, ease: [0.3, 0.7, 0.4, 1] });
    const minTime = new Promise((r) => setTimeout(r, 900));

    Promise.all([assetsReady(3000), minTime]).then(() => {
      if (cancelled) return;
      crawl.stop();
      animate(progress, 100, {
        duration: 0.45,
        ease: 'easeOut',
        onComplete: () => {
          markIntroSeen();
          onDone();
        },
      });
    });

    return () => {
      cancelled = true;
      crawl.stop();
      unsub();
    };
  }, [onDone, progress]);

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex flex-col justify-between bg-ink p-[var(--gutter)] text-cream"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.9, ease: EASE_INOUT } }}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="label flex justify-between text-cream/50">
        <span>Hammad Khan</span>
        <span>Portfolio — {new Date().getFullYear()}</span>
      </div>

      <div className="relative mx-auto w-[min(56vw,340px)]">
        <Monogram className="block w-full text-cream/10" />
        <motion.div className="absolute inset-0" style={{ clipPath: fill }}>
          <Monogram className="block w-full text-ember" />
        </motion.div>
      </div>

      <div className="flex items-end justify-between">
        <span className="label max-w-[16ch] text-cream/50">Backend · AI systems · Full-stack</span>
        <span
          ref={counter}
          className="display text-[clamp(64px,14vw,180px)] tabular-nums text-cream"
        >
          000
        </span>
      </div>
    </motion.div>
  );
};

export default Preloader;
