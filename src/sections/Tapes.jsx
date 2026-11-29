import { useEffect, useRef } from 'react';
import { person } from '../data/profile';

const ITEMS = [...person.roles, `Founder, ${person.company}`];

/**
 * An endlessly looping band whose speed reacts to scroll velocity.
 * One rAF loop per tape, paused while off-screen; static under reduced motion.
 */
const Tape = ({ items, direction = 1, className, rotate }) => {
  const track = useRef(null);

  useEffect(() => {
    const el = track.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let x = 0;
    let raf = 0;
    let lastY = window.scrollY;
    let boost = 0;
    let half = el.scrollWidth / 2;

    const loop = () => {
      const y = window.scrollY;
      boost += (Math.min(Math.abs(y - lastY), 80) * 0.12 - boost) * 0.1;
      lastY = y;
      x -= (0.6 + boost) * direction;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      el.style.transform = `translate3d(${x}px,0,0)`;
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) {
        lastY = window.scrollY;
        raf = requestAnimationFrame(loop);
      }
    });
    const ro = new ResizeObserver(() => (half = el.scrollWidth / 2));
    io.observe(el);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [direction]);

  // Content is duplicated so the loop is seamless; the copy is hidden from AT.
  const row = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap">
          <span className="display px-6 text-[clamp(40px,6.5vw,96px)] leading-none">{t}</span>
          <span className="serif-i text-[clamp(32px,4.5vw,64px)] leading-none">✶</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={`overflow-hidden py-4 ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <div ref={track} className="flex w-max will-change-transform">
        {row(false)}
        {row(true)}
        {row(true)}
        {row(true)}
      </div>
    </div>
  );
};

const Tapes = () => (
  <section
    aria-label="Disciplines"
    className="relative -mt-px overflow-hidden bg-ink py-16 md:py-24"
  >
    <Tape items={ITEMS} className="relative z-[1] -mx-10 bg-ember text-ink" rotate={-3} />
    <Tape items={ITEMS} direction={-1} className="-mx-10 -mt-6 bg-cream text-ink/90" rotate={2.2} />
  </section>
);

export default Tapes;
