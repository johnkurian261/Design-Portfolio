'use client';

import { motion } from 'framer-motion';
import { Layout, Code2, Cpu, Sparkles, Binary, Terminal } from 'lucide-react';
import { DESIGNER_DATA } from '@/data/designerData';

export function SkillsMatrix() {
  const skillDomains = [
    {
      title: 'VISUAL & BRAND SYSTEMS',
      icon: Layout,
      skills: [
        { name: 'Figma Design Systems & Tokens', level: 95 },
        { name: 'Vector Heraldry & Logo Suites', level: 90 },
        { name: 'Swiss Editorial Layout & Typography', level: 95 },
        { name: 'Print Production & CMYK Collateral', level: 85 },
      ],
    },
    {
      title: 'FRONTEND ARCHITECTURE',
      icon: Code2,
      skills: [
        { name: 'Next.js 14 / React Server Components', level: 92 },
        { name: 'TypeScript & Type-Safe APIs', level: 88 },
        { name: 'Tailwind CSS & CSS Architecture', level: 95 },
        { name: 'Framer Motion & GSAP Canvas Interactions', level: 90 },
      ],
    },
    {
      title: 'PHYSICAL COMPUTING & IOT',
      icon: Cpu,
      skills: [
        { name: 'ESP32 / ESP8266 Microcontrollers', level: 85 },
        { name: 'C/C++ Embedded Firmware', level: 82 },
        { name: 'Hardware Telemetry & Sensor Protocols', level: 80 },
        { name: 'WebSockets & Real-time Web Audio Signal', level: 88 },
      ],
    },
    {
      title: 'SPATIAL & CREATIVE TECH',
      icon: Binary,
      skills: [
        { name: 'Parametric GIS & Spatial Data Mapping', level: 82 },
        { name: 'Digital Ritual Folk Art (Theyyam)', level: 90 },
        { name: 'Audio Synthesis & Signal Frequency Studies', level: 85 },
        { name: 'Machine Learning & Python Scikit-Learn', level: 78 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 border-b border-[var(--border-hairline)] relative">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--border-hairline)] pb-8">
          <div className="space-y-2 max-w-2xl">
            <span className="px-3.5 py-1 glass-pill text-[var(--accent-red)] font-bold">
              04 // DISCIPLINE ARCHITECTURE
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase font-['Hanken_Grotesk'] tracking-tight text-[var(--text-primary)]">
              SKILLS MATRIX.
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] font-['Inter'] font-light">
              Mathematical rigor meets aesthetic precision across visual design, frontend engineering, and embedded C systems.
            </p>
          </div>

          <div className="font-mono text-xs text-[var(--text-muted)] space-y-1">
            <p>12-COLUMN HIERARCHICAL MATRIX</p>
            <p>EVALUATED AGAINST PRODUCTION STANDARDS</p>
          </div>
        </div>

        {/* 4-Domain Grid with Rounded Corners */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillDomains.map((domain, idx) => {
            const Icon = domain.icon;
            return (
              <div
                key={idx}
                className="glass-chromatic p-8 rounded-3xl space-y-6 shadow-xl hover:border-[#ff375f]/50 transition-all"
              >
                <div className="flex items-center justify-between pb-4 border-b border-white/10 font-mono text-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-2xl border border-white/15 bg-white/5 flex items-center justify-center text-[var(--accent-red)] shadow-sm">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-[var(--text-primary)] uppercase tracking-wider">
                      {domain.title}
                    </span>
                  </div>
                  <span className="text-[var(--text-muted)]">0{idx + 1}</span>
                </div>

                <div className="space-y-4">
                  {domain.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-1.5 font-mono text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-[var(--text-primary)] font-medium">
                          {skill.name}
                        </span>
                        <span className="text-[var(--accent-red)] font-bold">
                          {skill.level}%
                        </span>
                      </div>
                      {/* Rounded Progress Bar */}
                      <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: sIdx * 0.1 }}
                          className="h-full rounded-full bg-[#FF1F1F]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
