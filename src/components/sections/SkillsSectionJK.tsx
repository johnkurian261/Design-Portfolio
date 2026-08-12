'use client';

import { JOHN_KURIAN_DATA } from '@/data/johnKurianData';

export function SkillsSectionJK() {
  const { skillGroups } = JOHN_KURIAN_DATA;

  return (
    <section id="skills" className="py-16 max-w-[1080px] mx-auto px-7">
      <div className="font-mono text-[0.75rem] text-[#E8B33D] tracking-[0.14em] uppercase mb-2.5">
        04 — Skills
      </div>
      <h2 className="font-['Space_Grotesk'] font-semibold text-2xl sm:text-4xl text-[#F0EDE4] mb-7">
        Toolkit
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6.5">
        {skillGroups.map((group, idx) => (
          <div key={idx} className="space-y-2.5">
            <div className="font-mono text-[0.75rem] text-[#E8B33D] uppercase tracking-[0.1em]">
              {group.category}
            </div>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="font-mono text-[0.8rem] text-[#F0EDE4] bg-[#171A15] border border-[#2A2E24] px-2.5 py-1 rounded-[5px]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
