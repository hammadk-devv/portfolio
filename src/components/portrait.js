/** Responsive sources for the illustrated portrait (generated from brand/portrait-source.webp). */
const WIDTHS = [480, 800, 1100];
export const PORTRAIT_SRCSET = WIDTHS.map((w) => `/img/portrait-${w}.avif ${w}w`).join(', ');
export const PORTRAIT_SRCSET_WEBP = WIDTHS.map((w) => `/img/portrait-${w}.webp ${w}w`).join(', ');
export const PORTRAIT_SIZES = '(min-width: 1024px) 40vw, 80vw';
export const PORTRAIT_RATIO = 1107 / 1402;
