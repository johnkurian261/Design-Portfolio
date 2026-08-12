'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Compass, Wrench, Sparkles, UserCheck } from 'lucide-react';
import { aboutData } from '@/data/about';

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0A0A0C] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#4F8CFF]/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#4F8CFF]">
            <Sparkles className="w-4 h-4" />
            <span>01 // About Me</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight">
            DESIGN PHILOSOPHY & <span className="text-gradient">BACKGROUND</span>
          </h2>
        </div>

        {/* Top Grid: Bio + Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Biography Card */}
          <motion.div
            whileHover={{ y: -4 }}
            className="p-8 rounded-3xl glass-card bg-white/5 border border-white/10 space-y-6 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[#4F8CFF]">
                <UserCheck className="w-6 h-6" />
                <h3 className="text-xl font-bold font-display text-white">Short Biography</h3>
              </div>
              <p className="text-gray-300 leading-relaxed text-base">
                {aboutData.bio}
              </p>
            </div>
            <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-gray-400 font-mono">
              <span>Location: Worldwide / Remote</span>
              <span>Focus: Brand, UI/UX, AI Art</span>
            </div>
          </motion.div>

          {/* Philosophy Card */}
          <motion.div
            whileHover={{ y: -4 }}
            className="p-8 rounded-3xl glass-card bg-white/5 border border-white/10 space-y-6 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[#4F8CFF]">
                <Compass className="w-6 h-6" />
                <h3 className="text-xl font-bold font-display text-white">Design Philosophy</h3>
              </div>
              <p className="text-gray-300 leading-relaxed text-base">
                {aboutData.philosophy}
              </p>
            </div>
            <div className="pt-4 border-t border-white/5 text-xs text-[#4F8CFF] font-mono">
              "Minimalism is not the lack of something. It's simply the perfect amount of everything."
            </div>
          </motion.div>
        </div>

        {/* Bottom Grid: Education & Tools */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Education Timeline */}
          <div className="lg:col-span-2 p-8 rounded-3xl glass-card bg-white/5 border border-white/10 space-y-6">
            <div className="flex items-center gap-3 text-[#4F8CFF]">
              <GraduationCap className="w-6 h-6" />
              <h3 className="text-xl font-bold font-display text-white">Education & Qualifications</h3>
            </div>
            <div className="space-y-6">
              {aboutData.education.map((item, idx) => (
                <div key={idx} className="relative pl-6 border-l-2 border-[#4F8CFF]/40 space-y-1">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#4F8CFF] border-4 border-[#0A0A0C]" />
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h4 className="text-lg font-semibold text-white">{item.degree}</h4>
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#4F8CFF]/20 text-[#4F8CFF]">
                      {item.year}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 font-medium">{item.institution}</p>
                  <p className="text-xs text-gray-400 leading-relaxed pt-1">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tools I Use */}
          <div className="p-8 rounded-3xl glass-card bg-white/5 border border-white/10 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[#4F8CFF]">
                <Wrench className="w-6 h-6" />
                <h3 className="text-xl font-bold font-display text-white">Tools I Use</h3>
              </div>
              <p className="text-xs text-gray-400">Daily driver creative software & development stack:</p>
              <div className="flex flex-wrap gap-2">
                {aboutData.tools.map((tool, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-mono px-3 py-1.5 rounded-xl bg-white/5 text-gray-200 border border-white/10 hover:border-[#4F8CFF]/40 hover:text-[#4F8CFF] transition-colors"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
