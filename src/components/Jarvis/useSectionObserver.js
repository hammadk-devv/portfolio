// src/components/Jarvis/useSectionObserver.js
// Intersection Observer hook – detects the currently dominant visible section
// Uses IntersectionObserver (no scroll listeners) for zero-jank performance
import { useState, useEffect, useRef, useCallback } from 'react';
import { HOME_SECTIONS } from './messages';

/**
 * @param {string[]} sectionIds  – array of element IDs to observe
 * @param {object}   options     – IntersectionObserver options override
 * @returns {string|null}        – ID of the section most visible in viewport
 */
const useSectionObserver = (sectionIds = HOME_SECTIONS, options = {}) => {
  const [activeSection, setActiveSection] = useState(null);

  // Keep a ref map of each section's current ratio so we can pick the dominant one
  const ratiosRef = useRef({});
  const observerRef = useRef(null);

  const pickDominant = useCallback(() => {
    let bestId = null;
    let bestVal = 0;
    for (const id of sectionIds) {
      const ratio = ratiosRef.current[id] ?? 0;
      if (ratio > bestVal) {
        bestVal = ratio;
        bestId = id;
      }
    }
    setActiveSection((prev) => (prev === bestId ? prev : bestId));
  }, [sectionIds]);

  useEffect(() => {
    // Disconnect any previous observer
    if (observerRef.current) observerRef.current.disconnect();

    const defaultOpts = {
      root: null,
      // Use multiple thresholds for smooth ratio tracking
      threshold: Array.from({ length: 21 }, (_, i) => i * 0.05),
      rootMargin: '-10% 0px -10% 0px',
      ...options,
    };

    observerRef.current = new IntersectionObserver((entries) => {
      let changed = false;
      for (const entry of entries) {
        const id = entry.target.id || entry.target.dataset.jarvisSection;
        if (!id) continue;
        ratiosRef.current[id] = entry.intersectionRatio;
        changed = true;
      }
      if (changed) pickDominant();
    }, defaultOpts);

    // Wait one tick so sections are mounted
    const raf = requestAnimationFrame(() => {
      for (const id of sectionIds) {
        // Support id="" on the element or data-jarvis-section=""
        const el =
          document.getElementById(id) || document.querySelector(`[data-jarvis-section="${id}"]`);
        if (el) observerRef.current.observe(el);
      }
    });

    return () => {
      cancelAnimationFrame(raf);
      observerRef.current?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionIds.join(','), pickDominant]);

  return activeSection;
};

export default useSectionObserver;
