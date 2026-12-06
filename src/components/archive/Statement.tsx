'use client';

import { useCallback, useRef, useState } from 'react';
import { useProgress } from './useProgress';

/* The archive in three panels. The strip holds still while the page scrolls past it, and each panel
   is drawn in turn. Every word is in the page from the start; with reduced motion, all three panels show at once. */
const PANELS = [
  {
    caption: 'I study data science in Kerala, and I design.',
    src: '/images/work/ksrtc-seal.webp',
    w: 1400,
    h: 1400,
    alt: 'The Sree Suraksha seal for KSRTC, Kerala’s state bus service',
    fit: 'contain',
  },
  {
    caption: 'I draw logos and posters.',
    src: '/images/work/telei-posters.webp',
    w: 739,
    h: 1600,
    alt: 'Posters from the Telei 25 Instagram grid',
    fit: 'cover',
  },
  {
    caption: 'And when an idea will not leave me alone, I build it.',
    src: '/images/work/zap-stage-6.webp',
    w: 768,
    h: 1024,
    alt: 'A photo developed by Zap., the camera app I built, with its yellow date stamp',
    fit: 'cover',
  },
];

export function Statement() {
  const run = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(PANELS.length);
  const onProgress = useCallback((p: number) => {
    setShown(Math.min(PANELS.length, 1 + Math.floor(p / 0.3)));
  }, []);
  useProgress(run, 'through', onProgress);

  return (
    <section className="strip" aria-label="In three panels">
      <div className="strip__run" ref={run}>
        <div className="strip__stick wrap">
          <ol className="strip__panels">
            {PANELS.map((p, i) => (
              <li className="strip__panel" key={p.src} data-on={i < shown}>
                <img src={p.src} width={p.w} height={p.h} alt={p.alt} loading="lazy" decoding="async" data-fit={p.fit} />
                <p className="strip__caption">{p.caption}</p>
                {i === 2 && <span className="sfx strip__sfx" aria-hidden="true" data-on={i < shown}>Snap</span>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
