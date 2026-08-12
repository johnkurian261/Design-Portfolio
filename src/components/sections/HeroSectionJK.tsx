'use client';

import { textToMorse } from '@/data/johnKurianData';

export function HeroSectionJK() {
  const heroMorseUnits = textToMorse('JOHN KURIAN').split(' ');

  return (
    <section className="pt-22 pb-14 max-w-[1080px] mx-auto px-7">
      {/* Command prompt line */}
      <div className="font-mono text-sm text-[#6FCF97] mb-5.5 flex items-center gap-2">
        $ whoami<span className="inline-block w-2 h-4 bg-[#6FCF97] animate-blink" />
      </div>

      {/* Main Headline */}
      <h1 className="font-['Space_Grotesk'] font-bold text-4xl sm:text-6xl md:text-7xl leading-[1.02] tracking-tight text-[#F0EDE4]">
        John <span className="text-[#E8B33D]">Kurian</span>
      </h1>

      {/* Animated Morse signal readout */}
      <div className="font-mono text-sm sm:text-base text-[#5E5B4D] mt-4.5 tracking-[0.12em] flex flex-wrap gap-x-2.5">
        {heroMorseUnits.map((unit, i) => (
          <span
            key={i}
            className="animate-signal"
            style={{ animationDelay: `${i * 0.12}s` }}
          >
            {unit === '/' ? '/' : unit}
          </span>
        ))}
      </div>

      {/* Subtitle */}
      <p className="text-base sm:text-lg text-[#95917E] max-w-[560px] mt-6 leading-relaxed">
        Third-year Computer Science undergraduate at Mar Athanasius College of Engineering, building machine learning models, embedded systems, and full-stack tools — with a habit of finishing side projects nobody assigned.
      </p>

      {/* Action buttons */}
      <div className="flex flex-wrap gap-3.5 mt-8.5">
        <a
          href="#projects"
          className="font-mono text-[0.85rem] px-5 py-3 rounded-[5px] bg-[#E8B33D] text-[#10120F] font-semibold hover:bg-[#f4c65a] transition-colors inline-flex items-center gap-2 shadow-[0_0_15px_rgba(232,179,61,0.25)]"
        >
          View projects
        </a>
        <a
          href="mailto:johnkurian0823@gmail.com"
          className="font-mono text-[0.85rem] px-5 py-3 rounded-[5px] border border-[#B98F2C] text-[#F0EDE4] hover:border-[#E8B33D] hover:text-[#E8B33D] transition-colors inline-flex items-center gap-2"
        >
          Get in touch
        </a>
      </div>

      {/* Readout Status Grid */}
      <div className="mt-14 border border-[#2A2E24] bg-[#171A15] rounded-lg p-5 sm:p-6 grid grid-cols-2 sm:grid-cols-4 gap-4.5 font-mono">
        <div>
          <div className="text-[0.68rem] text-[#5E5B4D] uppercase tracking-[0.1em]">Status</div>
          <div className="text-[0.92rem] text-[#6FCF97] mt-1 flex items-center gap-1.5 font-medium">
            <span className="w-2 h-2 rounded-full bg-[#6FCF97] animate-pulse" />
            Open to internships
          </div>
        </div>
        <div>
          <div className="text-[0.68rem] text-[#5E5B4D] uppercase tracking-[0.1em]">Focus</div>
          <div className="text-[0.92rem] text-[#F0EDE4] mt-1">ML · Data Science · IoT</div>
        </div>
        <div>
          <div className="text-[0.68rem] text-[#5E5B4D] uppercase tracking-[0.1em]">Cohort</div>
          <div className="text-[0.92rem] text-[#F0EDE4] mt-1">B.Tech CSE, 2023–2027</div>
        </div>
        <div>
          <div className="text-[0.68rem] text-[#5E5B4D] uppercase tracking-[0.1em]">CGPA</div>
          <div className="text-[0.92rem] text-[#E8B33D] mt-1 font-semibold">7.2 / 10</div>
        </div>
      </div>
    </section>
  );
}
