'use client';

import { useEffect } from 'react';
import { ProjectItem } from '@/data/projects';

interface LightboxModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function LightboxModal({ project, onClose, onPrev, onNext }: LightboxModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 md:p-8 animate-fadeIn">
      {/* Modal Container */}
      <div className="relative w-full max-w-6xl max-h-[90vh] bg-zinc-950 light:bg-white border border-zinc-800 light:border-black flex flex-col lg:flex-row overflow-hidden shadow-2xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 font-mono-swiss text-xs font-bold bg-[#b62226] text-white px-3 py-1.5 hover:bg-white hover:text-black transition-colors uppercase"
        >
          CLOSE [ ✕ ]
        </button>

        {/* Graphic Canvas Stage */}
        <div className="w-full lg:w-2/3 bg-zinc-950 flex flex-col items-center justify-center p-8 relative min-h-[300px] lg:min-h-[500px] border-b lg:border-b-0 lg:border-r border-zinc-800">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#b6222615_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none" />

          <div className="relative z-10 text-center space-y-4 max-w-md">
            <div className="w-24 h-24 mx-auto rounded-3xl bg-[#b62226]/10 border border-[#b62226]/30 flex items-center justify-center text-[#b62226] font-mono-swiss font-bold text-3xl shadow-[0_0_40px_rgba(182,34,38,0.3)]">
              {project.title.substring(0, 2).toUpperCase()}
            </div>
            <h3 className="font-hanken text-2xl md:text-3xl font-extrabold text-white uppercase tracking-tight">
              {project.title}
            </h3>
            <span className="inline-block font-mono-swiss text-xs font-bold bg-[#b62226] text-white px-3 py-1 uppercase tracking-widest">
              {project.categoryLabel}
            </span>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={onPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 font-mono-swiss text-xs font-bold bg-black/80 text-white border border-zinc-700 p-2 hover:bg-[#b62226] hover:border-[#b62226] transition-colors"
            title="Previous Artwork"
          >
            ← PREV
          </button>
          <button
            onClick={onNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 font-mono-swiss text-xs font-bold bg-black/80 text-white border border-zinc-700 p-2 hover:bg-[#b62226] hover:border-[#b62226] transition-colors"
            title="Next Artwork"
          >
            NEXT →
          </button>
        </div>

        {/* Metadata Details Sidebar */}
        <div className="w-full lg:w-1/3 p-6 md:p-8 flex flex-col justify-between overflow-y-auto border-t lg:border-t-0 lg:border-l border-zinc-800 light:border-zinc-300">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono-swiss text-[10px] font-bold text-[#b62226] tracking-widest uppercase">
                {project.categoryLabel}
              </span>
              <span className="font-mono-swiss text-[10px] text-zinc-400 light:text-zinc-500">
                YEAR: {project.year}
              </span>
            </div>

            <h2 className="font-hanken text-2xl md:text-3xl font-extrabold uppercase leading-tight text-white light:text-black mb-2">
              {project.title}
            </h2>

            <p className="font-mono-swiss text-xs text-zinc-400 light:text-zinc-600 mb-6 uppercase tracking-wider">
              {project.subtitle}
            </p>

            <p className="font-sans text-sm text-zinc-300 light:text-zinc-700 leading-relaxed mb-6">
              {project.description}
            </p>

            {/* Tags */}
            <div className="mb-6">
              <div className="font-mono-swiss text-[10px] text-zinc-400 light:text-zinc-500 mb-2 uppercase tracking-wider">
                TAGS &amp; TECHNIQUE:
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="font-mono-swiss text-[10px] bg-zinc-900 light:bg-zinc-100 text-zinc-300 light:text-zinc-800 border border-zinc-800 light:border-zinc-300 px-2 py-1 uppercase"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Action */}
          <div className="pt-4 border-t border-zinc-800 light:border-zinc-300 flex items-center justify-between">
            <span className="font-mono-swiss text-[10px] text-zinc-400 light:text-zinc-500">
              ARTIST: JOHN KURIAN
            </span>
            <button
              onClick={() => {
                navigator.clipboard.writeText(`${project.title} - ${project.subtitle}`);
                alert('Project details copied to clipboard!');
              }}
              className="font-mono-swiss text-[10px] text-zinc-300 light:text-zinc-700 hover:text-[#b62226] uppercase transition-colors"
            >
              SHARE LINK ↗
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
