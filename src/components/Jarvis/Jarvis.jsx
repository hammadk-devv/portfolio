// src/components/Jarvis/Jarvis.jsx
// Main orchestrator – scroll-aware, route-aware, interaction-free
// Intersection Observer drives all reactions; no scroll event listeners
import React, { useState, useEffect, useRef, useCallback, useMemo, memo } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import JarvisAvatar from './JarvisAvatar';
import SpeechBubble from './SpeechBubble';
import useSectionObserver from './useSectionObserver';
import { SECTION_MESSAGES, HOME_SECTIONS, ROUTE_MESSAGES } from './messages';
import { entranceVariants, pillPulse } from './animations';
import './styles.css';

// ── Avatar size per breakpoint ────────────────────────────────────────────────
const getSize = () => {
  const w = window.innerWidth;
  if (w < 480) return 72;
  if (w < 768) return 84;
  return 100;
};

// ── Minimised pill ────────────────────────────────────────────────────────────
const MinimisedPill = memo(({ onClick }) => (
  <motion.button
    onClick={onClick}
    aria-label="Open Jarvis assistant"
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0 }}
    transition={{ type: 'spring', stiffness: 400, damping: 24 }}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.92 }}
    className="
      jarvis-pill
      w-10 h-10 rounded-full
      bg-white dark:bg-[#1a201b]
      border border-sage-300/50 dark:border-sage-700/50
      flex items-center justify-center
      cursor-pointer
    "
  >
    <motion.div
      variants={pillPulse}
      animate="animate"
      className="w-5 h-5 rounded-full bg-gradient-to-br from-sage-400 to-sage-600 flex items-center justify-center shadow-inner"
    >
      <span className="text-white text-[9px] font-bold select-none font-inter">J</span>
    </motion.div>
  </motion.button>
));
MinimisedPill.displayName = 'MinimisedPill';

// ── Main Component ─────────────────────────────────────────────────────────────
const Jarvis = () => {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  // Determine if we're on the home page (where sections are scrollable)
  const isHome = location.pathname === '/';

  // On home page: observe scroll sections. On other routes: use fixed message.
  const activeSectionId = useSectionObserver(isHome ? HOME_SECTIONS : []);

  // Resolve the message config for the current context
  const messageConfig = useMemo(() => {
    if (isHome) {
      return activeSectionId
        ? (SECTION_MESSAGES[activeSectionId] ?? SECTION_MESSAGES.hero)
        : SECTION_MESSAGES.hero;
    }
    const canonical = location.pathname.replace(/\/$/, '') || '/';
    return ROUTE_MESSAGES[canonical] ?? SECTION_MESSAGES.hero;
  }, [isHome, activeSectionId, location.pathname]);

  const [bubbleVisible, setBubbleVisible] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [animationKey, setAnimationKey] = useState(null);
  const [avatarSize, setAvatarSize] = useState(getSize);

  const bubbleTimer = useRef(null);
  const prevMsgId = useRef(null);

  const clearTimers = useCallback(() => {
    clearTimeout(bubbleTimer.current);
  }, []);

  const showBubble = useCallback((durationMs = 6000) => {
    setBubbleVisible(true);
    clearTimeout(bubbleTimer.current);
    bubbleTimer.current = setTimeout(() => {
      setBubbleVisible(false);
      bubbleTimer.current = setTimeout(() => setMinimized(true), 400);
    }, durationMs);
  }, []);

  // ── Responsive avatar size ─────────────────────────────────────────────────
  useEffect(() => {
    const onResize = () => setAvatarSize(getSize());
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // ── React to section / route changes ──────────────────────────────────────
  useEffect(() => {
    // Skip if same message (prevents re-trigger on re-render)
    if (messageConfig.id === prevMsgId.current) return;
    prevMsgId.current = messageConfig.id;

    clearTimers();
    setBubbleVisible(false);
    setAnimationKey(null);

    if (prefersReducedMotion) {
      setBubbleVisible(true);
      setMinimized(false);
      return;
    }

    // Small delay so the bubble fade-out completes before new one appears
    const delay = prevMsgId.current ? 300 : 1200;
    const t = setTimeout(() => {
      setMinimized(false);
      setAnimationKey(messageConfig.animation);
      showBubble(6500);
    }, delay);

    return () => clearTimeout(t);
    // showBubble is stable (useCallback), clearTimers is stable
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messageConfig.id, prefersReducedMotion]);

  // ── Cleanup on unmount ─────────────────────────────────────────────────────
  useEffect(() => () => clearTimers(), [clearTimers]);

  // ── Handlers ──────────────────────────────────────────────────────────────
  const handleDismiss = useCallback(() => {
    clearTimers();
    setBubbleVisible(false);
    bubbleTimer.current = setTimeout(() => setMinimized(true), 400);
  }, [clearTimers]);

  const handleMinimisedClick = useCallback(() => {
    setMinimized(false);
    setAnimationKey(messageConfig.animation);
    showBubble(6500);
  }, [messageConfig.animation, showBubble]);

  const handleAvatarClick = useCallback(() => {
    if (bubbleVisible) return;
    setAnimationKey(messageConfig.animation);
    showBubble(6500);
  }, [bubbleVisible, messageConfig.animation, showBubble]);

  return (
    <div
      className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-1.5 pointer-events-none"
      aria-label="Jarvis AI assistant"
    >
      {/* Minimised state */}
      <AnimatePresence>
        {minimized && (
          <div className="pointer-events-auto">
            <MinimisedPill onClick={handleMinimisedClick} />
          </div>
        )}
      </AnimatePresence>

      {/* Full assistant */}
      <AnimatePresence>
        {!minimized && (
          <motion.div
            key="jarvis-full"
            variants={entranceVariants}
            initial={prefersReducedMotion ? false : 'hidden'}
            animate="visible"
            exit="exit"
            className="flex flex-col items-end gap-0 pointer-events-auto"
          >
            {/* Speech bubble */}
            <SpeechBubble
              message={messageConfig.text}
              visible={bubbleVisible}
              onDismiss={handleDismiss}
            />

            {/* Avatar */}
            <div
              onClick={handleAvatarClick}
              className="cursor-pointer"
              title="Click to toggle assistant message"
            >
              <JarvisAvatar animationKey={animationKey} size={avatarSize} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default memo(Jarvis);
