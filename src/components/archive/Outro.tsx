'use client';

import { useEffect, useRef, useState } from 'react';
import { encodeChar } from '@/lib/morse';
import { useProgress } from './useProgress';

const NAME = 'JOHN KURIAN';

/** The close: the name in Morse alone, set across the page. Its letters light in order as it comes up the screen. */
export function Outro() {
  const ref = useRef<HTMLDivElement>(null);
  useProgress(ref, 'end');
  const letters = NAME.split('');
  const count = letters.filter((c) => c !== ' ').length;
  let n = 0;
  return (
    <div className="outro" ref={ref}>
      <p className="sr-only">John Kurian</p>
      <div className="outro__code" aria-hidden="true">
        {letters.map((ch, i) => {
          if (ch === ' ') return <span className="outro__gap" key={i} />;
          const k = n++;
          return (
            <span className="outro__letter" key={i} style={{ '--k': (k + 1) / count } as React.CSSProperties}>
              <span className="outro__marks">
                {encodeChar(ch).split('').map((s, j) => <i key={j} className={s === '-' ? 'dash' : undefined} />)}
              </span>
              <span className="outro__char">{ch}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

/** Local time where I am. Rendered after mount so the server and the browser never disagree. */
export function KeralaTime() {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return <p className="t-meta">Kerala{t ? `, ${t} IST` : ''}</p>;
}
