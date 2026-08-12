'use client';

import { JOHN_KURIAN_DATA } from '@/data/johnKurianData';
import { MorseWidget } from './MorseWidget';

export function ProjectsSectionJK() {
  const { projects } = JOHN_KURIAN_DATA;

  return (
    <section id="projects" className="py-16 max-w-[1080px] mx-auto px-7">
      <div className="font-mono text-[0.75rem] text-[#E8B33D] tracking-[0.14em] uppercase mb-2.5">
        03 — Projects
      </div>
      <h2 className="font-['Space_Grotesk'] font-semibold text-2xl sm:text-4xl text-[#F0EDE4] mb-7">
        Things I&apos;ve built
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5.5">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className={`border border-[#2A2E24] bg-[#171A15] rounded-lg p-6 flex flex-col hover:border-[#B98F2C] transition-colors ${
              proj.wide ? 'md:col-span-2' : ''
            }`}
          >
            <div className="font-['Space_Grotesk'] font-semibold text-lg text-[#F0EDE4]">
              {proj.name}
            </div>
            <div className="text-[#95917E] text-sm mt-2.5 flex-1 leading-relaxed">
              {proj.desc}
            </div>

            {/* Tags */}
            <div className="flex gap-2 flex-wrap mt-4">
              {proj.tags.map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="font-mono text-[0.72rem] text-[#95917E] border border-[#2A2E24] px-2 py-0.5 rounded bg-[#10120F]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Link if available */}
            {proj.link && (
              <a
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 font-mono text-[0.8rem] text-[#E8B33D] hover:underline inline-block"
              >
                github.com/johnkurian261/blink-translator →
              </a>
            )}

            {/* Live Morse Widget embedded in Blink Translator card */}
            {proj.id === 'blink-translator' && <MorseWidget />}
          </div>
        ))}
      </div>
    </section>
  );
}
