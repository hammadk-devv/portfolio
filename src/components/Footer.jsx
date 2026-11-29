import { person, sections, socials } from '../data/profile';
import { useLocalTime } from '../hooks/useLocalTime';
import { scrollToSection } from '../lib/scroll';
import Monogram from './Monogram';
import Icon from './Icon';

const Footer = () => {
  const time = useLocalTime(person.timeZone);
  return (
    <footer className="relative overflow-hidden bg-ink pb-[var(--frame)] pt-24 text-cream">
      <div className="wrap grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="label text-cream/45">Hammad Khan</p>
          <p className="mt-4 max-w-sm text-xl leading-snug text-cream/80">
            {person.title} — AI systems. Founder of{' '}
            <a href={person.companyUrl} target="_blank" rel="noopener noreferrer" className="ul">
              {person.company}
            </a>
            .
          </p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className="label text-cream/45">Index</p>
          <ul className="mt-4 space-y-1.5">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`/#${s.id}`} className="ul text-lg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-2">
          <p className="label text-cream/45">Elsewhere</p>
          <ul className="mt-4 space-y-1.5">
            {socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.url}
                  className="ul text-lg"
                  {...(s.id !== 'email' && { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href={person.resume} download className="ul text-lg">
                Résumé
              </a>
            </li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="label text-cream/45">Local time</p>
          <p className="mt-4 text-lg">
            <time>{time}</time> <span className="text-cream/50">PKT</span>
          </p>
        </div>
      </div>

      <div className="wrap mt-20 flex items-end justify-between gap-6">
        <Monogram className="w-[min(46vw,560px)] text-ember" label="HK monogram" />
        <button
          type="button"
          onClick={() => scrollToSection('top')}
          className="group grid h-14 w-14 shrink-0 place-items-center rounded-full border border-cream/25 transition-colors duration-300 hover:bg-cream hover:text-ink"
          aria-label="Back to top"
        >
          <Icon
            name="up"
            size={20}
            className="transition-transform duration-500 ease-out group-hover:-translate-y-1"
          />
        </button>
      </div>
      <div className="wrap label mt-10 flex flex-wrap justify-between gap-3 border-t border-cream/15 pt-6 text-cream/45">
        <span>© {new Date().getFullYear()} Hammad Khan</span>
        <span>Designed & engineered in {person.city}</span>
      </div>
    </footer>
  );
};

export default Footer;
