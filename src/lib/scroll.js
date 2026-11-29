/**
 * Smoothly scroll to a section id ("top" for the page start) and reflect it
 * in the URL without pushing a history entry for every click.
 */
export function scrollToSection(id) {
  if (id === 'top') {
    window.scrollTo({ top: 0 });
    window.history.replaceState(null, '', window.location.pathname);
    return true;
  }
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ block: 'start' });
  window.history.replaceState(null, '', `#${id}`);
  return true;
}
