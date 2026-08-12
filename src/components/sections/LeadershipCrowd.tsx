'use client';

import { motion } from 'framer-motion';
import { Palette, Video, PenTool, CheckCircle2 } from 'lucide-react';
import { DESIGNER_DATA } from '@/data/designerData';

export function LeadershipCrowd() {
  const experiences = [
    {
      title: 'Telei Design Head (3rd Year)',
      org: 'College Design Team',
      desc: 'Joined the college design team and became the Telei Design Head in my third year. Designed the official Telei logo in Adobe Illustrator.',
      icon: Palette,
      items: [
        'Designed the official Telei logo in Adobe Illustrator.',
        'Contributed visual designs and graphic assets for the event team.',
      ],
    },
    {
      title: 'School Media & Design Activities',
      org: 'School Years',
      desc: 'Actively participated in video editing and poster making for various school events and creative activities.',
      icon: Video,
      items: [
        'Created event posters and visual graphics.',
        'Edited school videos and presentation cuts.',
      ],
    },
  ];

  return (
    <section id="leadership" className="py-20 px-4 sm:px-6 lg:px-8 border-b border-[var(--border-hairline)] relative">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--border-hairline)] pb-8">
          <div className="space-y-2 max-w-2xl">
            <span className="px-3.5 py-1 glass-pill font-bold">
              EXPERIENCE & BACKGROUND
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase font-['SF_Pro_Display','Inter',sans-serif] tracking-tight text-[var(--text-primary)]">
              SCHOOL & COLLEGE EXPERIENCE.
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] font-['SF_Pro_Text','Inter',sans-serif] font-light">
              Design team involvement, logo creation, video editing, and creative poster making.
            </p>
          </div>

          <div className="font-mono text-xs text-[var(--text-muted)] space-y-1">
            <p className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--text-primary)]" />
              <span>COLLEGE DESIGN TEAM</span>
            </p>
            <p>TELEI DESIGN HEAD • LOGO DESIGN</p>
          </div>
        </div>

        {/* 12-Column Grid: Experience Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 5 Columns: Telei Spotlight Card */}
          <div className="lg:col-span-5 glass-chromatic p-8 rounded-3xl space-y-6 flex flex-col justify-between shadow-xl bg-[var(--glass-bg)] border border-[var(--border-hairline)]">
            <div className="space-y-4">
              <div className="flex items-center justify-between font-mono text-xs pb-3 border-b border-[var(--border-hairline)]">
                <span className="text-[var(--text-primary)] font-bold">DESIGN HEAD</span>
                <span className="text-[var(--text-muted)]">College (3rd Year)</span>
              </div>

              <h3 className="text-2xl font-bold font-['SF_Pro_Display','Inter',sans-serif] text-[var(--text-primary)]">
                Telei Design Head
              </h3>
              <p className="text-xs font-mono text-[var(--text-muted)]">
                COLLEGE DESIGN TEAM
              </p>

              <p className="text-sm text-[var(--text-secondary)] font-['Inter'] leading-relaxed">
                During college, I joined the design team and became the Telei Design Head in my third year. I designed the official Telei logo in Adobe Illustrator and created visually appealing graphics for the showcase.
              </p>
            </div>

            {/* Key Focus Badges */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[var(--border-hairline)] font-mono text-xs">
              <div className="p-3 rounded-2xl bg-[var(--surface-container)] border border-[var(--border-hairline)]">
                <span className="text-[10px] text-[var(--text-muted)] uppercase block">KEY WORK</span>
                <span className="font-bold text-[var(--text-primary)]">Telei Logo</span>
              </div>
              <div className="p-3 rounded-2xl bg-[var(--surface-container)] border border-[var(--border-hairline)]">
                <span className="text-[10px] text-[var(--text-muted)] uppercase block">SOFTWARE</span>
                <span className="font-bold text-[var(--text-primary)]">Illustrator</span>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Experience Points */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-5">
            {experiences.map((exp, idx) => {
              const Icon = exp.icon;
              return (
                <div
                  key={idx}
                  className="glass-chromatic p-6 sm:p-7 rounded-3xl space-y-4 shadow-md border border-[var(--border-hairline)] hover:border-[var(--text-primary)]/40 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-2xl bg-[var(--surface-container-high)] flex items-center justify-center text-[var(--text-primary)]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-base sm:text-lg text-[var(--text-primary)] font-['SF_Pro_Display','Inter',sans-serif]">
                          {exp.title}
                        </h4>
                        <span className="text-xs font-mono text-[var(--text-muted)]">
                          {exp.org}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-['Inter'] leading-relaxed">
                    {exp.desc}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-[var(--border-hairline)]">
                    {exp.items.map((item, iIdx) => (
                      <div key={iIdx} className="flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FF2E2E] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default LeadershipCrowd;
