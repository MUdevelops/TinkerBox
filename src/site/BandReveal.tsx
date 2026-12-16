'use client';
import { useEffect } from 'react';

/**
 * Lets each category band fade up once as it scrolls into view. Renders nothing; skipped for
 * people who ask for reduced motion or are saving data, who simply see the bands in place.
 */
export function BandReveal() {
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
    ).connection;
    if (
      media.matches ||
      connection?.saveData ||
      /2g|3g/.test(connection?.effectiveType ?? '') ||
      typeof IntersectionObserver === 'undefined'
    )
      return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) entry.target.classList.add('arrive');
    });
    document.querySelectorAll('.workband').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return null;
}
