const SESSION_KEY = 'hk:intro-seen';

/** The preloader plays once per session and never for reduced-motion users. */
export function shouldShowPreloader() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return sessionStorage.getItem(SESSION_KEY) !== '1';
  } catch {
    return false;
  }
}

export function markIntroSeen() {
  try {
    sessionStorage.setItem(SESSION_KEY, '1');
  } catch {
    /* storage unavailable: the intro simply plays again next visit */
  }
}
