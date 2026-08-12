'use client';

import { JOHN_KURIAN_DATA } from '@/data/johnKurianData';

export function AboutSectionJK() {
  const { aboutDetailed, education } = JOHN_KURIAN_DATA;

  return (
    <section id="about" className="py-16 max-w-[1080px] mx-auto px-7">
      <div className="font-mono text-[0.75rem] text-[#E8B33D] tracking-[0.14em] uppercase mb-2.5">
        01 — About
      </div>
      <h2 className="font-['Space_Grotesk'] font-semibold text-2xl sm:text-4xl text-[#F0EDE4] mb-7">
        Profile
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-10 items-start">
        <p className="text-[#95917E] text-base sm:text-lg leading-relaxed">
          {aboutDetailed}
        </p>

        {/* Education Card */}
        <div className="border border-[#2A2E24] bg-[#171A15] rounded-lg p-5.5 space-y-3">
          <div className="font-['Space_Grotesk'] font-semibold text-base sm:text-lg text-[#F0EDE4]">
            {education.school}
          </div>
          <div className="text-[#95917E] text-sm">
            {education.degree}
          </div>
          <div className="flex items-center gap-2.5 pt-2">
            <div className="flex-1 h-1.5 bg-[#1D2118] rounded overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#B98F2C] to-[#E8B33D] rounded transition-all duration-1000"
                style={{ width: `${education.cgpaPercentage}%` }}
              />
            </div>
            <span className="font-mono text-xs text-[#E8B33D] font-semibold">
              {education.cgpa}
            </span>
          </div>
          <div className="text-[#95917E] text-xs font-mono pt-1">
            {education.year}
          </div>
        </div>
      </div>
    </section>
  );
}
