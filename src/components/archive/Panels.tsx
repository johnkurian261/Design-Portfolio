'use client';

import { useEffect } from 'react';

/* Everything that reads as a comic panel. The same list styles the frames in globals.css. */
export const PANEL_SELECTOR = [
  '.e-blinkly .shot',
  '.seal',
  '.telei-band__mark',
  '.telei-band__posters img',
  '.e-lokha .film',
  '.e-water iframe',
  '.e-water .plate',
  '.e-web .tall .plate',
  '.entry:not(.e-zap) .entry__facts > div',
  '.zap__frame',
].join(', ');

/**
 * Panels pop in, one after another, as each page of the comic scrolls into view.
 * Only marks elements; the page is fully drawn without it, and with reduced motion nothing waits.
 */
export function Panels() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;
    const root = document.documentElement;
    const panels = Array.from(document.querySelectorAll<HTMLElement>(PANEL_SELECTOR));
    // Order panels within their page so they arrive left to right, top to bottom.
    const pages = new Map<Element, number>();
    panels.forEach((el) => {
      const page = el.closest('.entry') ?? document.body;
      const i = pages.get(page) ?? 0;
      pages.set(page, i + 1);
      el.style.setProperty('--i', String(Math.min(i, 5)));
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          (e.target as HTMLElement).dataset.in = 'true';
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    // Panels already on screen stay drawn; only those below the fold wait for their turn.
    const vh = window.innerHeight;
    panels.forEach((el) => {
      if (el.getBoundingClientRect().top < vh) el.dataset.in = 'true';
      else io.observe(el);
    });
    root.classList.add('js');
    return () => {
      io.disconnect();
      root.classList.remove('js');
    };
  }, []);
  return null;
}
