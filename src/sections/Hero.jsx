import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { person } from '../data/profile';
import { EASE_OUT, fadeUp } from '../lib/motion';
import { scrollToSection } from '../lib/scroll';
import { useIntro } from '../hooks/useIntro';
import { useLocalTime } from '../hooks/useLocalTime';
import { DESKTOP, FINE_POINTER, useMedia } from '../hooks/useMedia';
import { PORTRAIT_SIZES, PORTRAIT_SRCSET, PORTRAIT_SRCSET_WEBP } from '../components/portrait';
import Icon from '../components/Icon';
import HeroRegister from './HeroRegister';

/** Each verb pairs with the line that completes it. */
const VERBS = [
  { word: 'Build', tail: 'backends that last.' },
  { word: 'Ship', tail: 'products, end to end.' },
  { word: 'Scale', tail: 'AI into real systems.' },
];
const CYCLE_MS = 2800;

/** Cycles VERBS while the hero is on screen and the tab is visible. */
function useVerbCycle(ref, enabled) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!enabled) return undefined;
    let timer = 0;
    let visible = true;
    const start = () => {
      clearInterval(timer);
      if (visible && !document.hidden)
        timer = setInterval(() => setI((n) => (n + 1) % VERBS.length), CYCLE_MS);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      start();
    });
    io.observe(ref.current);
    document.addEventListener('visibilitychange', start);
    return () => {
      clearInterval(timer);
      io.disconnect();
      document.removeEventListener('visibilitychange', start);
    };
  }, [ref, enabled]);
  return VERBS[i];
}

const letter = {
  hidden: { y: '105%' },
  show: (i) => ({ y: '0%', transition: { duration: 0.9, ease: EASE_OUT, delay: i * 0.045 } }),
  exit: (i) => ({
    y: '-105%',
    transition: { duration: 0.55, ease: [0.7, 0, 0.84, 0], delay: i * 0.03 },
  }),
};

const Verb = ({ word }) => (
  <motion.span
    key={word}
    className="col-start-1 row-start-1 flex overflow-hidden pb-[0.04em] pt-[0.06em]"
    initial="hidden"
    animate="show"
    exit="exit"
  >
    {[...word].map((ch, i) => (
      <motion.span key={i} custom={i} variants={letter} className="block">
        {ch}
      </motion.span>
    ))}
  </motion.span>
);

const Portrait = ({ className = '' }) => (
  <div className={`relative ${className}`}>
    <picture>
      <source type="image/avif" srcSet={PORTRAIT_SRCSET} sizes={PORTRAIT_SIZES} />
      <img
        src="/img/portrait-800.webp"
        srcSet={PORTRAIT_SRCSET_WEBP}
        sizes={PORTRAIT_SIZES}
        width="1107"
        height="1402"
        alt="Illustrated portrait of Hammad Khan in sunglasses, looking up"
        // React 18 passes the lowercase attribute through untouched.
        // eslint-disable-next-line react/no-unknown-property
        fetchpriority="high"
        decoding="async"
        draggable="false"
        className="block h-full w-auto max-w-none select-none object-contain object-bottom"
      />
    </picture>
    {/* A slow light sweep across the lenses (polygons traced in the source image's pixel space). */}
    <svg
      aria-hidden="true"
      viewBox="0 0 1107 1402"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <defs>
        <clipPath id="lenses">
          <polygon points="708,268 870,262 885,290 850,345 780,365 725,350 705,310" />
          <polygon points="895,300 975,305 990,345 970,410 930,420 905,395 890,340" />
        </clipPath>
        <linearGradient id="glint-g" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g clipPath="url(#lenses)">
        <rect className="lens-glint" x="560" y="230" width="70" height="220" fill="url(#glint-g)" />
      </g>
    </svg>
  </div>
);

const Hero = () => {
  const ref = useRef(null);
  const intro = useIntro();
  const reduce = useReducedMotion();
  const desktop = useMedia(DESKTOP);
  const fine = useMedia(FINE_POINTER);
  const time = useLocalTime(person.timeZone);
  const verb = useVerbCycle(ref, intro && !reduce);

  // Scroll-out choreography: the word lifts faster than the portrait.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const wordY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-40%']);
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '12%']);
  const sheetScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.92]);

  // Pointer parallax (desktop, fine pointer only).
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 20 });
  const sy = useSpring(py, { stiffness: 60, damping: 20 });
  const portraitX = useTransform(sx, (v) => v * -14);
  const portraitTilt = useTransform(sy, (v) => v * -8);
  const wordX = useTransform(sx, (v) => v * 22);
  const onMove = (e) => {
    if (!fine || reduce) return;
    if (e.target.closest('.hero-register')) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  const state = intro ? 'show' : 'hidden';

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="hero"
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={() => {
          px.set(0);
          py.set(0);
        }}
        aria-labelledby="hero-title"
        className="relative bg-ink p-[var(--frame)] md:h-[100svh] md:min-h-[760px] lg:min-h-[680px]"
      >
        <motion.div
          style={{ scale: sheetScale }}
          className="relative isolate flex min-h-[calc(100svh-2*var(--frame))] flex-col overflow-hidden rounded-[var(--radius)] md:h-full md:min-h-0"
        >
          {/* Ember field: radial glow + halftone vignette */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10"
            style={{
              background:
                'radial-gradient(120% 90% at 42% 38%, var(--ember-hot) 0%, var(--ember) 38%, #c8460f 70%, var(--ember-deep) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="halftone absolute inset-0 -z-10 text-ink/25"
            style={{
              WebkitMaskImage: 'radial-gradient(90% 80% at 42% 40%, transparent 35%, #000 100%)',
              maskImage: 'radial-gradient(90% 80% at 42% 40%, transparent 35%, #000 100%)',
            }}
          />

          {/* Cream panel (desktop) — the nav and availability live here, as in a printed spread. */}
          <motion.aside
            aria-label="Availability"
            className="hero-ivory absolute bottom-3 right-3 top-3 hidden w-[36%] flex-col justify-between rounded-[calc(var(--radius)-6px)] bg-cream px-10 pb-8 pt-32 lg:flex"
            initial={reduce ? false : { clipPath: 'inset(0 0 100% 0 round 24px)' }}
            animate={intro ? { clipPath: 'inset(0 0 0% 0 round 24px)' } : undefined}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
          >
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={state}
              custom={6}
              className="ml-auto w-[60%]"
            >
              <p className="label flex items-center gap-2 text-ember">
                Available for
                <span
                  className="h-1.5 w-1.5 rounded-full bg-ember"
                  style={{ animation: 'blink 1.6s steps(2) infinite' }}
                />
              </p>
              <p className="mt-3 text-[clamp(22px,1.9vw,30px)] font-medium leading-[1.1] tracking-tight">
                Full-time roles &amp; founding-engineer work
              </p>
            </motion.div>

            {desktop && <HeroRegister />}

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={state}
              custom={8}
              className="ml-auto w-[60%] rounded-2xl bg-paper p-5"
            >
              <p className="label text-ink/50">Currently</p>
              <p className="mt-2 font-serif text-[26px] leading-[1.05]">
                Building{' '}
                <a
                  href={person.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ul italic"
                >
                  {person.company}
                </a>
              </p>
              <div className="label mt-4 flex justify-between border-t border-ink/10 pt-3 text-ink/60">
                <span>{person.city}</span>
                <time>{time} PKT</time>
              </div>
            </motion.div>
          </motion.aside>

          {/* Portrait — straddles the seam between the two panels on desktop.
            Outer div positions (CSS transform); inner motion.div owns the animated transform. */}
          <div className="pointer-events-none order-2 mt-auto flex justify-end md:absolute md:bottom-0 md:right-[-3%] md:mt-0 md:h-[68%] lg:right-auto lg:left-[57%] lg:h-[94%] lg:-translate-x-[58%]">
            <motion.div
              className="h-full origin-bottom"
              style={desktop ? { y: portraitY, x: portraitX, rotate: portraitTilt } : undefined}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={intro ? { opacity: 1, scale: 1 } : undefined}
              transition={{ duration: 1.4, ease: EASE_OUT, delay: 0.25 }}
            >
              <Portrait className="-mr-6 h-[62svh] max-h-[620px] min-h-[360px] sm:h-[70svh] md:mr-0 md:h-full md:max-h-none md:min-h-0" />
            </motion.div>
          </div>

          {/* Type block */}
          <div className="pointer-events-none relative order-1 flex flex-col px-[var(--gutter)] pt-28 lg:h-full lg:justify-between lg:pb-10 lg:pt-32">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate={state}
              custom={1}
              className="flex flex-col gap-1 font-mono uppercase tracking-[0.06em] text-ink lg:max-w-[44%]"
            >
              <span className="text-[20px] font-medium leading-tight sm:text-[22px] 2xl:text-[24px]">
                Hammad Khan<span className="sr-only"> — </span>
              </span>
              <span className="text-[13px] leading-relaxed sm:text-[14px] xl:text-[16px] 2xl:text-[18px]">
                {person.title}
              </span>
            </motion.p>

            <motion.div style={{ y: wordY, x: desktop ? wordX : 0 }} className="mt-4 lg:mt-0">
              <h1 id="hero-title">
                <span className="sr-only">
                  Hammad Khan — full-stack, backend and AI systems engineer. I build, ship and scale
                  software.
                </span>
                <span
                  aria-hidden="true"
                  className="display grid text-[clamp(120px,33vw,190px)] text-cream md:text-[clamp(160px,24vw,260px)] lg:text-[clamp(180px,17.5vw,330px)]"
                >
                  <AnimatePresence initial={false}>
                    {intro ? (
                      <Verb key={verb.word} word={verb.word} />
                    ) : (
                      <span className="opacity-0">Build</span>
                    )}
                  </AnimatePresence>
                </span>
              </h1>
              <div
                aria-hidden="true"
                className="relative -mt-1 h-[1.15em] overflow-hidden text-[clamp(30px,8.6vw,46px)] lg:text-[clamp(34px,3.4vw,62px)]"
              >
                <AnimatePresence initial={false}>
                  <motion.span
                    key={verb.tail}
                    className="serif-i absolute left-[0.1em] whitespace-nowrap text-ink"
                    initial={{ y: '110%' }}
                    animate={
                      intro
                        ? { y: '0%', transition: { duration: 0.9, ease: EASE_OUT, delay: 0.15 } }
                        : undefined
                    }
                    exit={{ y: '-110%', transition: { duration: 0.5, ease: [0.7, 0, 0.84, 0] } }}
                  >
                    {verb.tail}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <div className="pointer-events-auto mt-8 max-w-[420px] md:max-w-[46%] lg:mt-0 lg:max-w-[420px]">
              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate={state}
                custom={3}
                className="text-[17px] leading-[1.45] text-ink lg:text-lg"
              >
                Backend systems, AI infrastructure and full-stack products — engineered from the
                data model up to the interface.
              </motion.p>
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate={state}
                custom={4}
                className="mt-7 flex flex-wrap items-center gap-5"
              >
                <a
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('work');
                  }}
                  className="pill pill-cream group"
                  data-cursor="Go"
                >
                  Selected work
                  <Icon
                    name="arrow"
                    size={14}
                    className="transition-transform duration-500 ease-out group-hover:rotate-45"
                  />
                </a>
                <a href={person.resume} download className="label ul py-1 text-ink">
                  Résumé (PDF)
                </a>
              </motion.div>
            </div>
          </div>

          {/* Mobile / tablet availability card, overlapping the portrait. */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={state}
            custom={6}
            className="absolute bottom-[var(--gutter)] left-[var(--gutter)] z-10 w-[min(62%,280px)] rounded-2xl bg-cream p-4 lg:hidden"
          >
            <p className="label flex items-center gap-2 text-ember">
              Available <span className="h-1.5 w-1.5 rounded-full bg-ember" />
            </p>
            <p className="mt-1.5 text-[15px] font-medium leading-tight">
              Full-time roles &amp; founding-engineer work
            </p>
            <p className="label mt-3 border-t border-ink/10 pt-2 text-ink/55">
              Founder · {person.company}
            </p>
          </motion.div>
        </motion.div>
      </section>
    </MotionConfig>
  );
};

export default Hero;
