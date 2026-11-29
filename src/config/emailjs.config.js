/**
 * EmailJS settings. These identifiers are public by design (they ship to the
 * browser); override them per environment with VITE_EMAILJS_* variables.
 */
export const EMAILJS_CONFIG = {
  PUBLIC_KEY: import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? '7Ai56NQ6j_Hv6qSqw',
  SERVICE_ID: import.meta.env.VITE_EMAILJS_SERVICE_ID ?? 'service_6r3ejbj',
  TEMPLATE_ID: import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? 'template_pgek4lc',
};
