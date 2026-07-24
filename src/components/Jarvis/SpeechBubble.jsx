// src/components/Jarvis/SpeechBubble.jsx
// Premium floating speech bubble – white bg, sage border, smooth transitions
import React, { memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { bubbleVariants } from './animations';
import './styles.css';

const SpeechBubble = memo(({ message, visible, onDismiss }) => {
  return (
    <AnimatePresence mode="wait">
      {visible && (
        <motion.div
          key={message}
          role="status"
          aria-live="polite"
          aria-label={`Jarvis says: ${message}`}
          variants={bubbleVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="relative max-w-[220px] sm:max-w-[240px] mb-2"
        >
          {/* Bubble card */}
          <div
            className="
            bg-white dark:bg-[#1a201b]
            border border-sage-200/70 dark:border-sage-700/50
            rounded-2xl
            px-4 py-3
            shadow-[0_8px_32px_-6px_rgba(95,113,97,0.18)]
            dark:shadow-[0_8px_32px_-6px_rgba(0,0,0,0.45)]
            relative
          "
          >
            {/* Top micro-label */}
            <div className="flex items-center gap-1.5 mb-1.5">
              {/* Pulsing status dot */}
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sage-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-sage-500" />
              </span>
              <span className="text-[9px] font-bold text-sage-500 dark:text-sage-400 uppercase tracking-[0.18em] font-inter">
                J.A.R.V.I.S
              </span>
            </div>

            {/* Message text */}
            <p className="text-[11px] sm:text-xs text-gray-700 dark:text-gray-200 font-inter leading-relaxed">
              {message}
            </p>

            {/* Dismiss button */}
            <button
              onClick={onDismiss}
              aria-label="Dismiss Jarvis message"
              className="absolute top-2 right-2.5 w-4 h-4 flex items-center justify-center text-gray-300 dark:text-gray-600 hover:text-sage-500 dark:hover:text-sage-400 transition-colors duration-150 leading-none text-[10px]"
            >
              ✕
            </button>

            {/* Sage left accent bar */}
            <div className="absolute left-0 top-3 bottom-3 w-[2.5px] rounded-full bg-gradient-to-b from-sage-400 to-sage-600 dark:from-sage-500 dark:to-sage-700 opacity-70" />
          </div>

          {/* Tail → points down toward avatar */}
          <div className="jarvis-bubble-tail" />
        </motion.div>
      )}
    </AnimatePresence>
  );
});

SpeechBubble.displayName = 'SpeechBubble';
export default SpeechBubble;
