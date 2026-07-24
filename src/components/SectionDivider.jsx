// src/components/SectionDivider.jsx
// Elegant leaf SVG divider used across all section headers
import React from 'react';
import { motion } from 'framer-motion';

/**
 * Decorative divider with gradient lines and a botanical SVG center piece.
 * Fades in on scroll with a subtle scale animation.
 */
const SectionDivider = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.6, delay: 0.3 }}
    viewport={{ once: true }}
    className="flex items-center justify-center gap-4 mt-6"
  >
    <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-sage-500/20 dark:to-sage-500/10" />
    <svg
      className="w-5 h-5 text-sage-500/50"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d="M12 20V10M12 10C12 7 9 5 6 5M12 10C12 7 15 5 18 5M12 15C12 13.5 14.5 12 17 12M12 17C12 15.5 9.5 14 7 14"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-sage-500/20 dark:to-sage-500/10" />
  </motion.div>
);

export default SectionDivider;
