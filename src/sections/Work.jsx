import { useLayoutEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { projects, socials } from '../data/profile';
import { DESKTOP, useMedia } from '../hooks/useMedia';
import SectionHead from '../components/SectionHead';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import ProjectCover from './ProjectCover';

const github = socials.find((s) => s.id === 'github');

const Card = ({ p, wide }) => {
  const ref = useRef(null);
  // Cover animations only run while the card is on screen.
  const inView = useInView(ref, { margin: '0px' });
  return (
    <article
      ref={ref}
      data-inview={inView}
      aria-labelledby={`${p.id}-title`}
      className={`group flex shrink-0 flex-col ${wide ? 'w-[calc(var(--cover-h)*1.6)] max-w-[78vw]' : 'w-full'}`}
    >
      <a
        href={p.live}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="Visit"
        aria-label={`Open ${p.title} (live site, new tab)`}
        className="relative block overflow-hidden rounded-[calc(var(--radius)-6px)] bg-ink"
      >
        <ProjectCover
          id={p.id}
          className={`block w-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.035] ${
            wide ? 'h-[var(--cover-h)]' : 'aspect-[16/10] h-auto'
          }`}
        />
        <span className="label absolute right-4 top-4 flex items-center gap-2 rounded-full bg-cream px-3 py-1.5 text-ink transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
          Live <Icon name="arrow" size={12} />
        </span>
      </a>
      <div className="mt-6 grid gap-x-8 gap-y-4 md:grid-cols-[auto_1fr]">
        <span className="display text-[44px] text-ember md:text-[56px]">{p.index}</span>
        <div>
          <p className="label text-ink/55">{p.kicker}</p>
          <h3
            id={`${p.id}-title`}
            className="mt-1 text-[clamp(26px,2.4vw,38px)] font-semibold leading-[1.05] tracking-tight"
          >
            {p.title}
          </h3>
          <p className="mt-3 max-w-[58ch] text-[16px] leading-relaxed text-ink/75">{p.summary}</p>
          <ul
            className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[12px] text-ink/60"
            aria-label="Built with"
          >
            {p.stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
};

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
      {/* Cover height leaves room for the caption and progress rail on short screens. */}
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-clip [--cover-h:min(54svh,calc(100svh-390px))]">
        <motion.div
          ref={track}
          style={{ x }}
          className="flex w-max items-start gap-[4vw] px-[var(--gutter)] will-change-transform"
        >
          <div className="flex w-[32vw] shrink-0 flex-col justify-between self-stretch py-2">
            <Reveal
              className="display text-[clamp(80px,6.8vw,150px)]"
              lines={[
                'Selected',
                <span key="w" className="serif-i text-ember">
                  work
                </span>,
              ]}
            />
            <p className="max-w-xs text-lg leading-relaxed text-ink/70">
              Four systems across AI infrastructure, computer vision, applied ML and commerce.
              Scroll to move through them.
            </p>
          </div>
          {projects.map((p) => (
            <Card key={p.id} p={p} wide />
          ))}
          <div className="flex w-[22vw] shrink-0 flex-col justify-center self-stretch">
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
              data-cursor="Open"
            >
              <span className="label text-ink/55">More on</span>
              <span className="display mt-2 flex items-center gap-3 text-[clamp(64px,6vw,110px)]">
                GitHub
                <Icon
                  name="arrow"
                  size={48}
                  strokeWidth={1.2}
                  className="transition-transform duration-500 ease-out group-hover:rotate-45"
                />
              </span>
            </a>
          </div>
        </motion.div>
        <div className="wrap mt-8 flex items-center gap-4">
          <span className="label text-ink/55">Reel</span>
          <div className="h-px flex-1 bg-ink/15">
            <motion.div style={{ scaleX: bar }} className="h-px origin-left bg-ink" />
          </div>
          <span className="label text-ink/55">0{projects.length}</span>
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
            <Reveal
              className="display mt-10 text-[clamp(72px,17vw,150px)]"
              lines={[
                'Selected',
                <span key="w" className="serif-i text-ember">
                  work
                </span>,
              ]}
            />
            <div className="mt-12 grid gap-16 md:grid-cols-2 md:gap-x-8 md:gap-y-20">
              {projects.map((p) => (
                <Card key={p.id} p={p} />
              ))}
            </div>
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="pill pill-ink mt-16"
            >
              More on GitHub <Icon name="arrow" size={14} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default Work;
