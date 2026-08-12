'use client';

import { motion } from 'framer-motion';
import { ArrowDownRight, Mail, Sparkles, Code, Palette, Cpu } from 'lucide-react';
import { aboutData } from '@/data/about';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#0A0A0C]"
    >
      {/* Dynamic Animated Ambient Mesh Grid */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Glow Spheres */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#4F8CFF]/15 blur-[140px] rounded-full animate-pulse-glow" />
        <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute top-20 right-10 w-[300px] h-[300px] bg-indigo-500/10 blur-[120px] rounded-full" />

        {/* Minimal Grid Background pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="relative max-w-6xl mx-auto w-full text-center space-y-10 z-10">
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-panel border border-[#4F8CFF]/30 text-xs font-mono text-gray-300"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4F8CFF] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4F8CFF]"></span>
          </span>
          <span>Available for Roles & Freelance Collaborations</span>
        </motion.div>

        {/* Hero Headline Name */}
        <div className="space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-7xl lg:text-9xl font-black font-display tracking-tight text-white uppercase leading-[0.9]"
          >
            ALEX <span className="text-gradient">VANCE</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg sm:text-2xl font-mono text-[#4F8CFF] tracking-wider uppercase flex items-center justify-center gap-3"
          >
            <span>{aboutData.tagline}</span>
          </motion.p>
        </div>

        {/* Short Bio Sub-caption */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="max-w-2xl mx-auto text-base sm:text-lg text-gray-400 leading-relaxed"
        >
          Crafting award-winning digital experiences, brand identities, and AI generative art with Apple-inspired minimalist precision and high-performance frontend engineering.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <a
            href="#projects"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#4F8CFF] hover:bg-[#3B72E6] text-white font-semibold text-sm uppercase tracking-wider flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(79,140,255,0.5)] transition-all duration-300 hover:scale-105"
          >
            <span>View Projects</span>
            <ArrowDownRight className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 rounded-full glass-panel hover:bg-white/10 text-white font-semibold text-sm uppercase tracking-wider border border-white/15 flex items-center justify-center gap-3 transition-all duration-300 hover:scale-105"
          >
            <Mail className="w-4 h-4 text-[#4F8CFF]" />
            <span>Contact Me</span>
          </a>
        </motion.div>

        {/* Stats Preview Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          {aboutData.stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl glass-card border border-white/10 text-center space-y-1 bg-white/5 backdrop-blur-md"
            >
              <div className="text-3xl sm:text-4xl font-bold font-display text-white accent-gradient">
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
                {stat.label}
              </div>
              <div className="text-[10px] text-gray-500 font-mono">{stat.subtext}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
