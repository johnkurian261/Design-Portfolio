'use client';

import { JOHN_KURIAN_DATA } from '@/data/johnKurianData';

export function BeyondSectionJK() {
  const { softSkills, languagesSpoken } = JOHN_KURIAN_DATA;

  return (
    <section className="py-16 max-w-[1080px] mx-auto px-7">
      <div className="font-mono text-[0.75rem] text-[#E8B33D] tracking-[0.14em] uppercase mb-7">
        05 — Beyond the stack
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Soft Skills */}
        <div>
          <div className="font-mono text-[0.75rem] text-[#E8B33D] uppercase tracking-[0.1em] mb-2.5">
            Soft skills
          </div>
          <div className="flex flex-wrap gap-2">
            {softSkills.map((skill, idx) => (
              <span
                key={idx}
                className="font-mono text-[0.8rem] text-[#F0EDE4] bg-[#171A15] border border-[#2A2E24] px-2.5 py-1 rounded-[5px]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Languages Spoken */}
        <div>
          <div className="font-mono text-[0.75rem] text-[#E8B33D] uppercase tracking-[0.1em] mb-2.5">
            Languages spoken
          </div>
          <div className="space-y-1">
            {languagesSpoken.map((lang, idx) => (
              <div
                key={idx}
                className="flex justify-between items-center text-sm text-[#95917E] py-1.5 border-b border-dashed border-[#2A2E24] last:border-b-0"
              >
                <span>{lang.language}</span>
                <span className="font-mono text-[0.78rem] text-[#5E5B4D]">
                  {lang.proficiency}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
