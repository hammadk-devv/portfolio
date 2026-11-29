import { useEffect, useRef } from 'react';
import { FINE_POINTER, useMedia } from '../hooks/useMedia';

/**
 * A trailing ember dot that grows into a labelled disc over any element with
 * `data-cursor="Label"`. The native cursor stays visible. Fine pointers only;
 * a single rAF loop writes transforms directly, so React never re-renders.
 */
/** Idle scale of the 88px disc (≈ an 11px dot); scaling down keeps the label crisp at 1. */
const IDLE = 0.125;

const Cursor = () => {
  const fine = useMedia(FINE_POINTER);
  const reduced = useMedia('(prefers-reduced-motion: reduce)');
  const enabled = fine && !reduced;
  const dot = useRef(null);
  const text = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;
    const el = dot.current;
    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let scale = IDLE;
    let goal = IDLE;
    let raf = 0;

    const loop = () => {
      pos.x += (target.x - pos.x) * 0.18;
      pos.y += (target.y - pos.y) * 0.18;
      scale += (goal - scale) * 0.16;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${scale})`;
      const settled =
        Math.abs(target.x - pos.x) < 0.1 &&
        Math.abs(target.y - pos.y) < 0.1 &&
        Math.abs(goal - scale) < 0.01;
      raf = settled ? 0 : requestAnimationFrame(loop);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      el.style.opacity = '1';
      wake();
    };
    const onOver = (e) => {
      const host = e.target.closest?.('[data-cursor]');
      const label = host?.getAttribute('data-cursor') ?? '';
      text.current.textContent = label;
      goal = label ? 1 : IDLE;
      el.dataset.active = label ? 'true' : 'false';
      wake();
    };
    const onLeave = () => (el.style.opacity = '0');

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div
      ref={dot}
      aria-hidden="true"
      data-active="false"
      className="group pointer-events-none fixed left-0 top-0 z-[80] grid h-[88px] w-[88px] place-items-center rounded-full bg-white opacity-0 mix-blend-difference transition-[opacity,background-color] duration-300 data-[active=true]:bg-ember data-[active=true]:mix-blend-normal"
    >
      <span
        ref={text}
        className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink opacity-0 transition-opacity duration-200 group-data-[active=true]:opacity-100"
      />
    </div>
  );
};

export default Cursor;
