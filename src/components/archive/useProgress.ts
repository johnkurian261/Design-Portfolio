'use client';

import { useEffect, type RefObject } from 'react';

type Mode = 'through' | 'view' | 'end';

/**
 * Reads how far the page has scrolled past an element and writes it to --p on that element, 0 to 1.
 * 'through': across a tall container with a sticky child (0 when its top meets the viewport top, 1 when its bottom meets the viewport bottom).
 * 'view': as the element comes up the screen (0 when its top enters at the bottom, 1 when it is well inside).
 * 'end': for the last thing on the page (0 when its top enters, 1 when the page can scroll no further).
 * It only reads: it never moves the page, and it runs at most once a frame.
 */
export function useProgress(ref: RefObject<HTMLElement>, mode: Mode, onChange?: (p: number) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    let last = -1;
    const read = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let raw: number;
      if (mode === 'through') raw = -r.top / Math.max(1, r.height - vh);
      else if (mode === 'end') {
        const start = r.top + window.scrollY - vh;
        const stop = document.documentElement.scrollHeight - vh;
        raw = (window.scrollY - start) / Math.max(1, stop - start);
      } else raw = (vh * 0.9 - r.top) / Math.max(1, Math.min(r.height, vh) * 0.9 + vh * 0.25);
      const p = Math.min(1, Math.max(0, raw));
      if (Math.abs(p - last) < 0.001) return;
      last = p;
      el.style.setProperty('--p', p.toFixed(4));
      onChange?.(p);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
    // onChange is read fresh through closure on purpose; callers pass a stable setter
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, mode]);
}
