// src/components/Jarvis/animations.js
// Framer Motion animation variants for each Jarvis context animation

/** Idle float */
export const floatVariants = {
  animate: {
    y: [0, -8, 0],
    transition: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' },
  },
};

/** Entrance */
export const entranceVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.88 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 260, damping: 22, duration: 0.5 },
  },
  exit: { opacity: 0, y: 24, scale: 0.9, transition: { duration: 0.3 } },
};

/** Speech bubble */
export const bubbleVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 6 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 320, damping: 24 },
  },
  exit: { opacity: 0, scale: 0.9, y: 4, transition: { duration: 0.2 } },
};

/** Wave arm */
export const waveVariants = {
  idle: { rotate: 0 },
  wave: {
    rotate: [0, 22, -8, 22, -4, 16, 0],
    transition: { duration: 1.1, ease: 'easeInOut' },
  },
};

/** Nod (body tilt) */
export const nodVariants = {
  idle: { rotateX: 0 },
  nod: {
    rotateX: [0, 12, -4, 8, 0],
    transition: { duration: 0.9, ease: 'easeInOut' },
  },
};

/** Scan (eyes sweep left→right) */
export const scanVariants = {
  idle: { x: 0 },
  scan: {
    x: [-4, 4, -4, 4, 0],
    transition: { duration: 1.0, ease: 'easeInOut' },
  },
};

/** Glow pulse */
export const glowVariants = {
  idle: { opacity: 0.55, scale: 1 },
  pulse: {
    opacity: [0.55, 1, 0.55],
    scale: [1, 1.08, 1],
    transition: { duration: 1.2, ease: 'easeInOut' },
  },
};

/** Idle blink (eyes) */
export const blinkVariants = {
  open: { scaleY: 1 },
  blink: { scaleY: 0.08, transition: { duration: 0.08, ease: 'easeInOut' } },
};

/** Minimised pill pulse */
export const pillPulse = {
  animate: {
    scale: [1, 1.08, 1],
    opacity: [0.8, 1, 0.8],
    transition: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
  },
};
