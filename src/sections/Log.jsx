import { motion } from 'framer-motion';
import { certifications, log } from '../data/profile';
import { fadeUp } from '../lib/motion';
import SectionHead from '../components/SectionHead';
import Reveal from '../components/Reveal';

const Log = () => (
  <section id="log" className="bg-ink py-20 text-cream md:py-28 lg:py-36">
    <div className="wrap">
      <SectionHead n="04" title="Log" tone="cream" />
      <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12">
        <Reveal
          className="display text-[clamp(64px,10vw,170px)] lg:col-span-7"
          lines={[
            'The path',
            <span key="s" className="serif-i text-ember">
              so far
            </span>,
          ]}
        />
        <p className="max-w-md self-end text-lg leading-relaxed text-cream/65 lg:col-span-4 lg:col-start-9">
          A software engineering degree, two internships — full-stack, then backend AI — and a
          studio of my own.
        </p>
      </div>

      <ol className="mt-16 border-t border-cream/15 lg:mt-24">
        {log.map((e, i) => (
          <motion.li
            key={e.role}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-8% 0px' }}
            custom={i * 0.5}
            className="group relative isolate grid gap-3 border-b border-cream/15 py-8 md:grid-cols-12 md:gap-6 md:py-10"
          >
            {/* Ember wash sweeps in from the left on hover. */}
            <span
              aria-hidden="true"
              className="absolute inset-0 -z-10 origin-left scale-x-0 bg-ember transition-transform duration-700 ease-out group-hover:scale-x-100"
            />
            <span className="label pt-2 text-cream/50 transition-colors duration-500 group-hover:text-ink md:col-span-2 md:pl-3">
              {e.when}
            </span>
            <h3 className="text-[clamp(28px,3vw,44px)] font-semibold leading-[1.02] tracking-tight transition-colors duration-500 group-hover:text-ink md:col-span-4">
              {e.role}
              <span className="serif-i mt-1 block text-[0.72em] font-normal text-ember transition-colors duration-500 group-hover:text-ink">
                {e.url ? (
                  <a href={e.url} target="_blank" rel="noopener noreferrer" className="ul">
                    {e.org} ↗
                  </a>
                ) : (
                  e.org
                )}
              </span>
            </h3>
            <ul className="space-y-2.5 pt-1 leading-relaxed text-cream/70 transition-colors duration-500 group-hover:text-ink md:col-span-6 md:pr-3">
              {e.points.map((pt) => (
                <li key={pt} className="grid grid-cols-[18px_1fr]">
                  <span
                    aria-hidden="true"
                    className="text-ember transition-colors duration-500 group-hover:text-ink"
                  >
                    ↳
                  </span>
                  {pt}
                </li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ol>

      <div className="mt-16 grid gap-8 md:grid-cols-12">
        <p className="label text-cream/50 md:col-span-2">Certifications</p>
        <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 md:col-span-10 lg:grid-cols-3">
          {certifications.map((c) => (
            <li key={c.title} className="border-l border-ember pl-4">
              <p className="font-medium leading-snug">{c.title}</p>
              <p className="label mt-2 text-cream/50">{c.issuer}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Log;
