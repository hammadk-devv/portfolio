import { useEffect, useRef, useState } from 'react';
import { disciplines, skills } from '../data/profile';
import SectionHead from '../components/SectionHead';
import Reveal from '../components/Reveal';
import SystemDiagram from './SystemDiagram';

const Stack = () => {
  const [activeId, setActiveId] = useState(disciplines[0].id);
  const list = useRef(null);
  const active = disciplines.find((d) => d.id === activeId);

  // The discipline crossing the middle of the viewport becomes active,
  // so the diagram tells the story on touch devices too.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveId(e.target.dataset.id)),
      { rootMargin: '-48% 0px -48% 0px' }
    );
    list.current.querySelectorAll('[data-id]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="stack" className="bg-ink py-20 text-cream md:py-28 lg:py-36">
      <div className="wrap">
        <SectionHead n="02" title="Stack" tone="cream" />
        <Reveal
          className="display mt-10 text-[clamp(64px,11vw,184px)] lg:mt-14"
          lines={[
            'Three disciplines,',
            <span key="b" className="serif-i text-ember">
              one system.
            </span>,
          ]}
        />

        <div className="mt-14 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:block lg:self-start">
            <div className="rounded-[var(--radius)] border border-cream/10 bg-ink-2 p-6">
              <div className="label mb-4 flex justify-between text-cream/45">
                <span>fig. 02 — system map</span>
                <span className="text-ember">{active.title}</span>
              </div>
              <SystemDiagram
                active={active.nodes}
                title={`Architecture map highlighting ${active.title}: ${active.nodes.join(', ')}`}
              />
            </div>
          </div>

          <ol ref={list} className="lg:col-span-7 lg:row-start-1">
            {disciplines.map((d, i) => {
              const on = d.id === activeId;
              return (
                <li
                  key={d.id}
                  data-id={d.id}
                  tabIndex={0}
                  onPointerEnter={() => setActiveId(d.id)}
                  onFocus={() => setActiveId(d.id)}
                  className="group border-t border-cream/15 py-10 outline-none last:border-b md:py-14"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="label text-cream/40">0{i + 1}</span>
                    <h3
                      className={`display text-[clamp(44px,6.4vw,96px)] transition-colors duration-500 ${
                        on ? 'text-ember' : 'text-cream'
                      }`}
                    >
                      {d.title}
                    </h3>
                  </div>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/70 md:pl-12">
                    {d.summary}
                  </p>
                  <ul
                    className="mt-6 flex flex-wrap gap-2 md:pl-12"
                    aria-label={`${d.title} tools`}
                  >
                    {d.stack.map((t) => (
                      <li
                        key={t}
                        className={`rounded-full border px-3.5 py-1.5 font-mono text-[12px] transition-colors duration-500 ${
                          on ? 'border-cream/40 text-cream' : 'border-cream/15 text-cream/55'
                        }`}
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  {/* Touch layouts: each discipline carries its own slice of the map. */}
                  <div className="mt-8 rounded-2xl border border-cream/10 bg-ink-2 p-3 md:ml-12 md:max-w-lg lg:hidden">
                    <SystemDiagram
                      active={d.nodes}
                      title={`Architecture map highlighting ${d.title}`}
                    />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* The complete toolbox, exactly as listed on the résumé. */}
        <div className="mt-24 lg:mt-36">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h3 className="display text-[clamp(48px,6vw,96px)]">
              Full <span className="serif-i text-ember">toolbox</span>
            </h3>
            <p className="label text-cream/45">fig. 02b — technical skills</p>
          </div>
          <dl className="mt-10 border-t border-cream/15">
            {skills.map((g) => (
              <div
                key={g.group}
                className="grid gap-3 border-b border-cream/15 py-5 md:grid-cols-12 md:gap-6"
              >
                <dt className="label pt-1.5 text-ember md:col-span-3">{g.group}</dt>
                <dd className="md:col-span-9">
                  <ul className="flex flex-wrap gap-x-2 gap-y-2">
                    {g.items.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-cream/20 px-3.5 py-1.5 text-[14px] text-cream/85 transition-colors duration-300 hover:border-ember hover:text-ember"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default Stack;
