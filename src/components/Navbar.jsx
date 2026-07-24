// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaDownload } from 'react-icons/fa';
import ThemeToggle from './ThemeToggle';

/**
 * Navigation links configuration
 */
const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

// ── Mobile Menu Animation ───────────────────────────────────────────────────
const mobileMenuVariants = {
  hidden: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  visible: {
    opacity: 1,
    height: 'auto',
    transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const mobileItemVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.06, duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

/**
 * Navbar component with responsive mobile menu
 * @returns {JSX.Element} Navigation bar
 */
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Detect scroll for background change
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-ivory-50/80 dark:bg-ivory-900/80 backdrop-blur-md border-b border-gray-250/10 dark:border-gray-800/10 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white font-playfair tracking-tight hover:opacity-90 transition-opacity duration-200"
          >
            Hammad<span className="text-sage-500 dark:text-sage-400">.</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-xs font-semibold tracking-wider uppercase font-inter transition-colors duration-200 relative py-1 ${
                    isActive
                      ? 'text-sage-600 dark:text-[#a3b899]'
                      : 'text-gray-500 dark:text-gray-400 hover:text-sage-600 dark:hover:text-[#a3b899]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.div
                        className="absolute -bottom-1 left-0 right-0 h-[2px] bg-sage-500 dark:bg-sage-400 rounded-full"
                        layoutId="navbar-indicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    {/* Hover underline for non-active links */}
                    {!isActive && (
                      <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-sage-500/0 hover:bg-sage-500/30 rounded-full transition-all duration-300 scale-x-0 hover:scale-x-100 origin-left" />
                    )}
                  </>
                )}
              </NavLink>
            ))}

            {/* Resume Button */}
            <a
              href="/Hammad_Khan_Resume.pdf"
              download
              className="inline-flex items-center gap-2 px-4 py-2 bg-sage-500 dark:bg-sage-600 hover:bg-sage-600 dark:hover:bg-sage-500 text-white font-semibold rounded-xl text-xs font-inter transition-all duration-300 shadow-sm hover:shadow-md hover:shadow-sage-500/20 hover:-translate-y-0.5 active:scale-95"
            >
              <FaDownload className="text-[10px]" />
              Resume
            </a>

            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <FaTimes size={24} />
                </motion.div>
              ) : (
                <motion.div
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <FaBars size={24} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="md:hidden overflow-hidden"
            >
              <div className="py-4 space-y-2 border-t border-gray-200 dark:border-gray-700">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.to}
                    custom={i}
                    variants={mobileItemVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <NavLink
                      to={link.to}
                      className={({ isActive }) =>
                        `block px-4 py-2.5 rounded-lg text-xs font-semibold tracking-wider uppercase font-inter transition-all duration-200 ${
                          isActive
                            ? 'bg-sage-100 dark:bg-sage-950/20 text-sage-600 dark:text-sage-400'
                            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-850'
                        }`
                      }
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
                <motion.div
                  custom={navLinks.length}
                  variants={mobileItemVariants}
                  initial="hidden"
                  animate="visible"
                  className="px-4 pt-2 flex items-center justify-between"
                >
                  <a
                    href="/Hammad_Khan_Resume.pdf"
                    download
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-sage-500 text-white font-semibold rounded-xl text-xs font-inter transition-all duration-200 shadow-sm active:scale-95"
                  >
                    <FaDownload className="text-[10px]" />
                    Resume
                  </a>
                  <ThemeToggle />
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;
