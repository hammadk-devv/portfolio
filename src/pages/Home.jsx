import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useIntro } from '../hooks/useIntro';
import Hero from '../sections/Hero';
import Tapes from '../sections/Tapes';
import About from '../sections/About';
import Stack from '../sections/Stack';
import Work from '../sections/Work';
import Log from '../sections/Log';
import Contact from '../sections/Contact';

/**
 * The one-page story. `section` (from legacy routes like /projects) or the URL
 * hash picks a chapter to land on once the intro has finished.
 */
const Home = ({ section }) => {
  const { hash, pathname } = useLocation();
  const intro = useIntro();

  useEffect(() => {
    const target = section ?? hash.slice(1);
    if (!intro) return;
    if (!target) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    // Two frames: let layout (e.g. the pinned work reel height) settle first.
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        document.getElementById(target)?.scrollIntoView({ behavior: 'instant' })
      )
    );
  }, [section, hash, pathname, intro]);

  return (
    <>
      <Hero />
      <Tapes />
      <About />
      <Stack />
      <Work />
      <Log />
      <Contact />
    </>
  );
};

export default Home;
