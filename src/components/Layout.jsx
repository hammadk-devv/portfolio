import { useCallback, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { IntroContext } from '../hooks/useIntro';
import { shouldShowPreloader } from '../lib/intro';
import Preloader from './Preloader';
import Nav from './Nav';
import Cursor from './Cursor';
import Footer from './Footer';

const Layout = () => {
  const [loading, setLoading] = useState(shouldShowPreloader);
  const finish = useCallback(() => setLoading(false), []);

  return (
    <IntroContext.Provider value={!loading}>
      <a
        href="#main"
        className="label fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-cream px-4 py-2 text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <AnimatePresence>{loading && <Preloader key="preloader" onDone={finish} />}</AnimatePresence>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      <Cursor />
    </IntroContext.Provider>
  );
};

export default Layout;
