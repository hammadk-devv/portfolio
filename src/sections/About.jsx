import { useRef } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { facts, person } from '../data/profile';
import SectionHead from '../components/SectionHead';
import Monogram from '../components/Monogram';

// Manifesto, as segments; `em` segments are set in the italic serif.
const MANIFESTO = [
  { t: "I'm Hammad, a software engineer who works on the parts of a product people" },
  { t: 'rarely see', em: true },
  {
    t: '— the API contracts, the data models, the pipelines that turn a trained model into a tool someone actually uses. I founded',
  },
  { t: person.company, em: true },
  { t: 'to do that work properly, for teams that care how their software is built.' },
];
const WORDS = MANIFESTO.flatMap((seg) => seg.t.split(' ').map((w) => ({ w, em: seg.em })));

const About = () => {
  const para = useRef(null);
  const section = useRef(null);

  // One CSS variable (--p) drives every word's opacity — no per-word React state.
  const { scrollYProgress } = useScroll({ target: para, offset: ['start 0.85', 'end 0.55'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) =>
    para.current?.style.setProperty('--p', v.toFixed(4))
  );

  const { scrollYProgress: sectionP } = useScroll({
    target: section,
    offset: ['start end', 'end start'],
  });
  const spin = useTransform(sectionP, [0, 1], [-18, 18]);

  return (
    <section id="about" ref={section} className="bg-ink pb-[var(--frame)]">
      <div className="sheet grain overflow-hidden bg-paper py-20 md:py-28 lg:py-36">
        <div className="wrap">
          <SectionHead n="01" title="About" />
          <h2 className="sr-only">About Hammad</h2>
          <div className="mt-12 grid gap-14 lg:mt-20 lg:grid-cols-12">
            <p
              ref={para}
              className="text-[clamp(28px,4.4vw,64px)] font-medium leading-[1.06] tracking-[-0.02em] lg:col-span-9"
              style={{ '--n': WORDS.length }}
            >
              {WORDS.map(({ w, em }, i) => (
                <span
                  key={i}
                  className={`scrub-word ${em ? 'serif-i text-ember' : ''}`}
                  style={{ '--i': i }}
                >
                  {w}{' '}
                </span>
              ))}
            </p>

            <aside className="flex flex-col gap-10 lg:col-span-3 lg:items-end lg:pt-3">
              <motion.div style={{ rotate: spin }} className="hidden lg:block">
                <div className="grid h-40 w-40 place-items-center rounded-full bg-ink text-cream">
                  <Monogram className="w-24" />
                </div>
              </motion.div>
              <dl className="w-full divide-y divide-ink/15 border-y border-ink/15 lg:max-w-[300px]">
                {facts.map((f) => (
                  <div key={f.k} className="grid grid-cols-[96px_1fr] gap-3 py-3.5">
                    <dt className="label pt-0.5 text-ink/50">{f.k}</dt>
                    <dd className="text-[15px] leading-snug">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
