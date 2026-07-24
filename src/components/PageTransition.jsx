// src/components/PageTransition.jsx
// Smooth page entry/exit animation wrapper
import React from 'react';
import { motion } from 'framer-motion';

const pageVariants = {
  initial: {
    opacity: 0,
    y: 16,
  },
  enter: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: {
      duration: 0.3,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

/**
 * Wraps page content in a Framer Motion fade/slide transition.
 * Must be used inside AnimatePresence in Layout.
 * @param {{ children: React.ReactNode }} props
 */
const PageTransition = ({ children }) => (
  <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit">
    {children}
  </motion.div>
);

export default PageTransition;
