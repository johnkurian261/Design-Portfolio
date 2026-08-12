'use client';

import { JOHN_KURIAN_DATA } from '@/data/johnKurianData';

export function ExperienceSectionJK() {
  const { experiences } = JOHN_KURIAN_DATA;

  return (
    <section id="experience" className="py-16 max-w-[1080px] mx-auto px-7">
      <div className="font-mono text-[0.75rem] text-[#E8B33D] tracking-[0.14em] uppercase mb-2.5">
        02 — Experience
      </div>
      <h2 className="font-['Space_Grotesk'] font-semibold text-2xl sm:text-4xl text-[#F0EDE4] mb-7">
        Where I&apos;ve worked
      </h2>

      <div className="space-y-8 pl-1">
        {experiences.map((exp, idx) => (
          <div
            key={idx}
            className="border-l-2 border-[#2A2E24] pl-5.5 pt-1 relative pb-7 last:pb-0"
          >
            {/* Timeline Dot */}
            <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-[#10120F] border-2 border-[#E8B33D]" />

            <div className="font-['Space_Grotesk'] font-semibold text-lg text-[#F0EDE4]">
              {exp.role}
            </div>
            <div className="font-mono text-xs text-[#E8B33D] mt-0.5 font-medium">
              {exp.org}
            </div>
            <ul className="mt-3 pl-4 list-disc text-[#95917E] text-sm sm:text-base space-y-1.5">
              {exp.points.map((pt, pIdx) => (
                <li key={pIdx}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
