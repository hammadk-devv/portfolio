import { useLayoutEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { earlier, projects, socials } from '../data/profile';
import { DESKTOP, useMedia } from '../hooks/useMedia';
import SectionHead from '../components/SectionHead';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import ProjectCover from './ProjectCover';

const github = socials.find((s) => s.id === 'github');

const Heading = ({ className }) => (
  <Reveal
    className={`display ${className}`}
    lines={[
      'Selected',
      <span key="w" className="serif-i text-ember">
        work
      </span>,
    ]}
  />
);

/** Cover image: a link when the project has a public URL, otherwise a plain figure. */
const Cover = ({ p, wide }) => {
  const art = (
    <ProjectCover
      id={p.id}
      className={`block w-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.035] ${
        wide ? 'h-[var(--cover-h)]' : 'aspect-[16/10] h-auto'
      }`}
    />
  );
  const shell = 'relative block shrink-0 overflow-hidden rounded-[calc(var(--radius)-6px)] bg-ink';
  const style = wide ? { width: 'calc(var(--cover-h) * 1.6)' } : undefined;
  if (!p.link) {
    return (
      <div className={shell} style={style}>
        {art}
      </div>
    );
  }
  return (
    <a
      href={p.link.url}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor={p.link.label === 'GitHub' ? 'Code' : 'Visit'}
      aria-label={`${p.title} — ${p.link.label} (opens in a new tab)`}
      className={shell}
      style={style}
    >
      {art}
      <span className="label absolute right-4 top-4 flex items-center gap-2 rounded-full bg-cream px-3 py-1.5 text-ink transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
        {p.link.label} <Icon name="arrow" size={12} />
      </span>
    </a>
  );
};

const Card = ({ p, wide }) => {
  const ref = useRef(null);
  // Cover animations only run while the card is on screen.
  const inView = useInView(ref, { margin: '0px' });
  return (
    <article
      ref={ref}
      data-inview={inView}
      aria-labelledby={`${p.id}-title`}
      className={`group flex shrink-0 ${wide ? 'items-end gap-8' : 'w-full flex-col'}`}
    >
      <Cover p={p} wide={wide} />
      <div className={wide ? 'w-[min(380px,26vw)] pb-1' : 'mt-6'}>
        <div className="flex items-baseline gap-4">
          <span className="display text-[44px] text-ember md:text-[52px]">{p.index}</span>
          <p className="label text-ink/55">{p.kicker}</p>
        </div>
        <h3
          id={`${p.id}-title`}
          className="mt-2 text-[clamp(26px,2.2vw,36px)] font-semibold leading-[1.05] tracking-tight [overflow-wrap:anywhere]"
        >
          {p.title}
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{p.summary}</p>
        <ul className="mt-4 space-y-2 border-t border-ink/15 pt-4 text-[14px] leading-snug text-ink/80">
          {p.points.map((pt) => (
            <li key={pt} className="grid grid-cols-[18px_1fr]">
              <span aria-hidden="true" className="text-ember">
                ↳
              </span>
              {pt}
            </li>
          ))}
        </ul>
        <ul
          className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11.5px] text-ink/55"
          aria-label="Built with"
        >
          {p.stack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </article>
  );
};

/** Earlier projects plus the GitHub profile link. */
const Earlier = ({ large }) => (
  <div>
    <p className="label text-ink/55">Earlier work</p>
    <ul className="mt-3 border-t border-ink/15">
      {earlier.map((e) => (
        <li key={e.title} className="border-b border-ink/15">
          <a
            href={e.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group/e flex items-center justify-between gap-4 py-3"
          >
            <span>
              <span className="block text-lg font-semibold leading-tight">{e.title}</span>
              <span className="label text-ink/50">{e.note}</span>
            </span>
            <Icon
              name="arrow"
              size={16}
              className="transition-transform duration-500 group-hover/e:rotate-45"
            />
          </a>
        </li>
      ))}
    </ul>
    <a
      href={github.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group/g mt-8 inline-flex items-center gap-3 ${
        large ? 'display text-[clamp(56px,5vw,96px)]' : 'pill pill-ink'
      }`}
      data-cursor="Open"
    >
      {large ? 'GitHub' : 'More on GitHub'}
      <Icon
        name="arrow"
        size={large ? 44 : 14}
        strokeWidth={large ? 1.2 : 1.6}
        className="transition-transform duration-500 ease-out group-hover/g:rotate-45"
      />
    </a>
  </div>
);

/** Desktop: the section pins and the reel of projects scrolls sideways. */
const HorizontalReel = () => {
  const outer = useRef(null);
  const track = useRef(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const x = useTransform(smooth, (v) => -v * distance);
  const bar = useTransform(smooth, [0, 1], [0.04, 1]);

  // Keyboard users: focusing a card that is translated off-screen scrolls the
  // page to the point where the reel shows it.
  const onFocus = (e) => {
    const card = e.target.closest('article');
    if (!card || !distance) return;
    const offset = Math.min(Math.max(card.offsetLeft - window.innerWidth * 0.1, 0), distance);
    const top = outer.current.getBoundingClientRect().top + window.scrollY;
    // Deferred a frame so it runs after the browser's own focus scrolling.
    requestAnimationFrame(() => window.scrollTo({ top: top + offset }));
  };

  return (
    <div ref={outer} onFocus={onFocus} style={{ height: `calc(100svh + ${distance}px)` }}>
      {/* Cover height leaves room for the progress rail on short screens. */}
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-clip [--cover-h:min(58svh,calc(100svh-250px))]">
        <motion.div
          ref={track}
          style={{ x }}
          className="flex w-max items-end gap-[8vw] px-[var(--gutter)] will-change-transform"
        >
          <div className="flex h-[var(--cover-h)] w-[30vw] shrink-0 flex-col justify-between">
            <Heading className="text-[clamp(80px,6.8vw,150px)]" />
            <p className="max-w-xs text-lg leading-relaxed text-ink/70">
              Six systems — the Straux stack, billing infrastructure, LLM routing and computer
              vision. Scroll to move through them.
            </p>
          </div>
          {projects.map((p) => (
            <Card key={p.id} p={p} wide />
          ))}
          <div className="w-[26vw] shrink-0">
            <Earlier large />
          </div>
        </motion.div>
        <div className="wrap mt-10 flex items-center gap-4">
          <span className="label text-ink/55">Reel</span>
          <div className="h-px flex-1 bg-ink/15">
            <motion.div style={{ scaleX: bar }} className="h-px origin-left bg-ink" />
          </div>
          <span className="label text-ink/55">{String(projects.length).padStart(2, '0')}</span>
        </div>
      </div>
    </div>
  );
};

const Work = () => {
  const desktop = useMedia(DESKTOP);
  const reduce = useReducedMotion();
  const pinned = desktop && !reduce;

  return (
    <section id="work" className="bg-ink pb-[var(--frame)]">
      {/* overflow-clip (not hidden) keeps position: sticky working inside the sheet */}
      <div className="sheet grain overflow-clip bg-paper pt-20 md:pt-28 lg:pt-32">
        <div className="wrap">
          <SectionHead n="03" title="Work" />
        </div>
        {pinned ? (
          <HorizontalReel />
        ) : (
          <div className="wrap pb-20 md:pb-28">
            <Heading className="mt-10 text-[clamp(72px,17vw,150px)]" />
            <div className="mt-12 grid gap-16 md:grid-cols-2 md:gap-x-8 md:gap-y-20">
              {projects.map((p) => (
                <Card key={p.id} p={p} />
              ))}
            </div>
            <div className="mt-20 max-w-xl">
              <Earlier />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Work;
