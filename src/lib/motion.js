/** Shared motion tokens so every animation speaks the same language. */
export const EASE_OUT = [0.16, 1, 0.3, 1];
export const EASE_INOUT = [0.76, 0, 0.24, 1];

/** Mask-reveal for a line of text: slides up from below its clip box. */
export const lineReveal = {
  hidden: { y: '110%' },
  show: (i = 0) => ({ y: '0%', transition: { duration: 1, ease: EASE_OUT, delay: i * 0.08 } }),
};

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE_OUT, delay: i * 0.07 },
  }),
};
