'use client';

import { useRef, useState } from 'react';
import { SectionHead } from './SectionHead';

const PIECES = [
  { cls: 'drawing-a', src: '/images/work/poli.webp', w: 1280, h: 720, caption: 'പൊളി (poli): a theyyam face among leaves', alt: 'Digital artwork: a red theyyam face with a silver headdress set among dark leaves, above the Malayalam word poli in orange' },
  { cls: 'drawing-b', src: '/images/work/marker-drawing.webp', w: 720, h: 1280, caption: 'A green giant’s snarl, in marker on paper', alt: 'Marker drawing on paper: a close-up of a snarling green face with bared teeth' },
  { cls: 'drawing-c', src: '/images/work/ai-visual.webp', w: 1800, h: 1013, caption: 'A generative AI visual: a swordsman in red and black', alt: 'AI-generated image: a swordsman with three blades and a red sash, in black, white and red ink' },
];

export function Drawings() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const piece = active === null ? null : PIECES[active];

  const open = (i: number) => { setActive(i); dialog.current?.showModal(); };

  return (
    <section className="section" id="drawings" aria-labelledby="drawings-title">
      <span id="gallery" aria-hidden="true" />
      <div className="wrap">
        <SectionHead id="drawings-title" title="Off the brief" code="DRAW">
          Drawing and image-making I do for myself, by hand and with AI models.
        </SectionHead>
        <div className="drawings grid">
          {PIECES.map((p, i) => (
            <figure className={p.cls} key={p.src}>
              <button type="button" className="drawing-btn" onClick={() => open(i)} aria-label={`Open larger: ${p.caption}`}>
                <img src={p.src} width={p.w} height={p.h} alt={p.alt} loading="lazy" decoding="async" />
              </button>
              <figcaption className="t-meta">{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={piece?.caption ?? 'Artwork'}
        onClose={() => setActive(null)}
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      >
        {piece && (
          <>
            <img src={piece.src} width={piece.w} height={piece.h} alt={piece.alt} />
            <div className="lightbox__bar">
              <p className="t-small" style={{ color: 'inherit' }}>{piece.caption}</p>
              <button type="button" className="btn btn--ghost btn--small" onClick={() => dialog.current?.close()} autoFocus>Close</button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
