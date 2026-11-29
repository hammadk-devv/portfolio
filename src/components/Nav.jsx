import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { person, sections, socials } from '../data/profile';
import { scrollToSection } from '../lib/scroll';
import { EASE_INOUT, EASE_OUT } from '../lib/motion';
import { useLocalTime } from '../hooks/useLocalTime';
import { DESKTOP } from '../hooks/useMedia';
import Monogram from './Monogram';
import RollText from './RollText';

/** Tracks which section is in the middle band of the viewport. */
function useActiveSection(ids, key) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids, key]);
  return active;
}

const ids = ['hero', ...sections.map((s) => s.id)];
/** Routes that render the one-page story (see App.jsx). */
const HOME_ROUTES = new Set(['/', '/projects', '/work', '/tools', '/contact']);

const Nav = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const reduced = useReducedMotion();
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const time = useLocalTime(person.timeZone);
  const onHome = HOME_ROUTES.has(pathname);
  const active = useActiveSection(ids, pathname);

  // Compact, high-contrast bar once the hero has scrolled away.
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Menu: lock scroll, close on Escape, keep focus inside, restore focus on close.
  useEffect(() => {
    if (!open) return undefined;
    const toggle = toggleRef.current;
    document.documentElement.style.overflow = 'hidden';
    const focusables = () => menuRef.current?.querySelectorAll('a, button') ?? [];
    focusables()[0]?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key !== 'Tab') return;
      const list = [toggle, ...focusables()];
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    const desktop = window.matchMedia(DESKTOP);
    const onViewport = (event) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener('change', onViewport);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onViewport);
      if (toggle?.getClientRects().length) toggle.focus();
    };
  }, [open]);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    if (onHome) {
      // Wait a frame so the scroll lock is released before scrolling.
      requestAnimationFrame(() => scrollToSection(id));
    } else {
      navigate(`/#${id}`);
    }
  };

  const overHero = !compact && !open;

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[60] flex items-center justify-between p-[calc(var(--frame)+12px)] lg:px-[calc(var(--frame)+28px)]">
        <a
          href="/"
          onClick={go('top')}
          aria-label="Hammad Khan — home"
          className={`pointer-events-auto flex h-14 items-center rounded-full px-3 transition-colors duration-500 lg:h-16 ${
            overHero ? 'text-cream' : 'bg-ink text-cream'
          }`}
          data-cursor="Top"
        >
          <Monogram className="w-[76px] lg:w-[88px]" />
        </a>

        {/* Desktop links: sit on the cream panel in the hero, then collapse into an ink pill. */}
        <nav
          aria-label="Primary"
          className={`pointer-events-auto hidden items-center gap-1.5 rounded-full p-1.5 transition-colors duration-500 lg:flex ${
            overHero ? 'bg-cream text-ink' : 'bg-ink text-cream'
          }`}
        >
          {sections.map((s) => (
            <a
              key={s.id}
              href={`/#${s.id}`}
              onClick={go(s.id)}
              aria-current={active === s.id ? 'location' : undefined}
              className="roll-host label relative inline-flex min-h-[52px] items-center justify-center rounded-full px-[18px] py-3 text-[15px] leading-5 tracking-[0.08em] xl:text-[16px]"
            >
              <RollText>{s.label}</RollText>
              <span
                className={`absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-ember transition-transform duration-300 ${
                  active === s.id ? 'scale-100' : 'scale-0'
                }`}
              />
            </a>
          ))}
          <a
            href={person.resume}
            download
            className="roll-host label ml-1 inline-flex min-h-[52px] items-center justify-center rounded-full bg-ember px-6 py-3 text-[15px] font-medium leading-5 tracking-[0.08em] text-ink xl:text-[16px]"
          >
            <RollText>Résumé ↓</RollText>
          </a>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="pointer-events-auto relative z-[2] grid h-14 w-14 place-items-center rounded-full bg-ink text-cream lg:hidden"
        >
          <span
            className={`absolute h-px w-[22px] bg-current transition-transform duration-500 ease-out ${open ? 'rotate-45' : '-translate-y-[4px]'}`}
          />
          <span
            className={`absolute h-px w-[22px] bg-current transition-transform duration-500 ease-out ${open ? '-rotate-45' : 'translate-y-[4px]'}`}
          />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[55] flex flex-col justify-between gap-8 overflow-y-auto overscroll-contain bg-ember px-[var(--gutter)] pb-8 pt-28 text-ink lg:hidden"
            initial={reduced ? false : { clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            animate={{
              clipPath: 'circle(150% at calc(100% - 44px) 44px)',
              transition: { duration: reduced ? 0 : 0.8, ease: EASE_INOUT },
            }}
            exit={{
              clipPath: 'circle(0% at calc(100% - 44px) 44px)',
              transition: { duration: reduced ? 0 : 0.6, ease: EASE_INOUT },
            }}
          >
            <nav aria-label="Menu">
              <ol>
                {sections.map((s, i) => (
                  <li key={s.id} className="overflow-hidden border-b border-ink/20">
                    <motion.a
                      href={`/#${s.id}`}
                      onClick={go(s.id)}
                      className="display flex items-baseline justify-between py-2 text-[clamp(48px,min(17.5vw,12svh),124px)]"
                      initial={reduced ? false : { y: '100%' }}
                      animate={{
                        y: '0%',
                        transition: {
                          delay: reduced ? 0 : 0.25 + i * 0.06,
                          duration: reduced ? 0 : 0.8,
                          ease: EASE_OUT,
                        },
                      }}
                    >
                      {s.label}
                      <span aria-hidden="true" className="label font-normal">
                        0{i + 1}
                      </span>
                    </motion.a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="label flex flex-wrap items-end justify-between gap-4">
              <div className="flex gap-5">
                {socials.slice(0, 2).map((s) => (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ul inline-flex min-h-[44px] items-center text-[14px]"
                  >
                    {s.label}
                  </a>
                ))}
                <a
                  href={person.resume}
                  download
                  className="ul inline-flex min-h-[44px] items-center text-[14px]"
                >
                  Résumé
                </a>
              </div>
              <span>
                {person.city} <time>{time}</time>
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Nav;
