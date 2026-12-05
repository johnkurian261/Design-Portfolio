'use client';

import { useRef } from 'react';
import { useProgress } from './useProgress';

type Part = string | { text: string; href: string };

/* What the archive holds, in one paragraph. The words ink in as it comes up the screen; it is all there to read either way. */
const PARTS: Part[] = [
  'I study data science in Kerala, and I design. I draw logos and posters, and when an idea will not leave me alone, I build it:',
  { text: 'a camera that develops every photo on the phone,', href: '#zap' },
  { text: 'a page that reads blinks as Morse,', href: '#blinkly' },
  'and',
  { text: 'a water can that does not spill.', href: '#water' },
];

export function Statement() {
  const ref = useRef<HTMLDivElement>(null);
  useProgress(ref, 'view');

  const total = PARTS.reduce((n, p) => n + (typeof p === 'string' ? p : p.text).split(' ').length, 0);
  let i = 0;
  const words = (t: string) =>
    t.split(' ').map((w) => {
      const k = i++;
      return <span className="w" key={k} style={{ '--k': (k + 0.5) / total } as React.CSSProperties}>{w} </span>;
    });

  return (
    <section className="statement" aria-label="In short">
      <div className="wrap">
        <div className="statement__text" ref={ref}>
          <p>
            {PARTS.map((p, j) =>
              typeof p === 'string'
                ? <span key={j}>{words(p)}</span>
                : <a key={j} href={p.href}>{words(p.text)}</a>,
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
