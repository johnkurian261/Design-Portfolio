'use client';

import { motion } from 'framer-motion';
import { Award, ShieldCheck, Flag, ArrowRight, Sparkles } from 'lucide-react';
import { DESIGNER_DATA } from '@/data/designerData';

export function LeadershipCrowd() {
  const leadershipPoints = [
    {
      title: 'Design Direction & Brand Identity',
      desc: 'Directed comprehensive visual language, typography scales, vector heraldry, and 80+ print/digital assets for flagship auto expo.',
    },
    {
      title: 'Media Pipeline & Team Orchestration',
      desc: 'Coordinated media pipelines across marketing, logistical, and technical development squads to ensure 100% brand consistency.',
    },
    {
      title: 'Conversion UI & Digital Portals',
      desc: 'Designed high-converting registration portals and promotional campaign assets reaching 15,000+ attendees.',
    },
  ];

  return (
    <section id="leadership" className="py-20 px-4 sm:px-6 lg:px-8 border-b border-[var(--border-hairline)] relative">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--border-hairline)] pb-8">
          <div className="space-y-2 max-w-2xl">
            <span className="px-3.5 py-1 glass-pill font-bold">
              EVENT DIRECTION & LEADERSHIP
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase font-['SF_Pro_Display','Inter',sans-serif] tracking-tight text-[var(--text-primary)]">
              TAKSHAK '25 TELEI.
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] font-['SF_Pro_Text','Inter',sans-serif] font-light">
              Lead Visual Direction for South India's premier collegiate automotive & engineering showcase.
            </p>
          </div>

          <div className="font-mono text-xs text-[var(--text-muted)] space-y-1">
            <p className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--text-primary)]" />
              <span>MAR ATHANASIUS COLLEGE OF ENGINEERING</span>
            </p>
            <p>15,000+ PARTICIPANTS // 2024–2025</p>
          </div>
        </div>

        {/* 12-Column Grid: Leadership Highlights & Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 5 Columns: Role Brief */}
          <div className="lg:col-span-5 glass-chromatic p-8 rounded-3xl space-y-6 flex flex-col justify-between shadow-xl bg-[var(--glass-bg)] border border-[var(--border-hairline)]">
            <div className="space-y-4">
              <div className="flex items-center justify-between font-mono text-xs pb-3 border-b border-[var(--border-hairline)]">
                <span className="text-[var(--text-primary)] font-bold">ROLE SPECIFICATION</span>
                <span className="text-[var(--text-muted)]">2024 — 2025</span>
              </div>

              <h3 className="text-2xl font-bold font-['SF_Pro_Display','Inter',sans-serif] text-[var(--text-primary)]">
                Design Head — Telei
              </h3>
              <p className="text-xs font-mono text-[var(--text-muted)]">
                MAR ATHANASIUS COLLEGE OF ENGINEERING
              </p>

              <p className="text-sm text-[var(--text-secondary)] font-['Inter'] leading-relaxed">
                As Design Head for Takshak '25 Telei, I led the brand identity system, creative campaigns, and digital touchpoints that engaged an audience of over 15,000 students and automotive enthusiasts.
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[var(--border-hairline)] font-mono">
              <div className="p-3.5 rounded-2xl bg-[var(--surface-container)] border border-[var(--border-hairline)]">
                <span className="text-[10px] text-[var(--text-muted)] uppercase block">FOOTFALL REACH</span>
                <span className="text-xl font-bold text-[var(--text-primary)]">15,000+</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[var(--surface-container)] border border-[var(--border-hairline)]">
                <span className="text-[10px] text-[var(--text-muted)] uppercase block">ASSETS SHIPPED</span>
                <span className="text-xl font-bold text-[var(--text-primary)]">80+ UNITS</span>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Core Impact Points */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-4">
            {leadershipPoints.map((point, idx) => (
              <div
                key={idx}
                className="glass-chromatic p-6 rounded-2xl space-y-2 hover:border-[#ff375f]/50 transition-all shadow-md"
              >
                <div className="flex items-center gap-3 font-mono text-xs">
                  <span className="w-6 h-6 rounded-full bg-[var(--accent-red)] text-white font-bold flex items-center justify-center text-[11px] shadow-sm">
                    0{idx + 1}
                  </span>
                  <h4 className="font-bold text-[var(--text-primary)] font-['Hanken_Grotesk'] text-base">
                    {point.title}
                  </h4>
                </div>
                <p className="text-xs text-[var(--text-secondary)] font-['Inter'] leading-relaxed pl-9">
                  {point.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
