'use client';

import { motion } from 'framer-motion';
import { ChevronRight, Eye } from 'lucide-react';
import { DESIGNER_DATA } from '@/data/designerData';

interface HeroDesignerProps {
  onOpenResume?: () => void;
}

export function HeroDesigner({ onOpenResume }: HeroDesignerProps) {
  return (
    <section className="relative min-h-screen pt-36 pb-24 px-4 sm:px-6 lg:px-8 flex items-center justify-center overflow-hidden bg-grid-canvas">
      {/* Radial Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[var(--accent-muted)] rounded-full blur-[160px] pointer-events-none opacity-40 animate-pulse-glow" />

      <div className="max-w-6xl mx-auto w-full text-center relative z-10 space-y-8 font-['Plus_Jakarta_Sans']">
        {/* Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4.5 py-2 rounded-full apple-glass-pill text-xs font-mono text-[var(--text-apple-sub)]"
        >
          <span className="w-2 h-2 rounded-full bg-[#30D158] animate-pulse" />
          <span className="text-[var(--text-apple-main)] font-semibold uppercase tracking-wider">
            {DESIGNER_DATA.status}
          </span>
        </motion.div>

        {/* Main Apple Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-4 max-w-4xl mx-auto"
        >
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.05] apple-headline-gradient">
            John Kurian.
          </h1>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--accent-primary)]">
            Designer &amp; Creative Technologist.
          </h2>
          <p className="text-lg sm:text-2xl text-[var(--text-apple-sub)] font-normal max-w-2xl mx-auto pt-2 leading-relaxed">
            {DESIGNER_DATA.tagline}
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-4 pt-4"
        >
          <a
            href="#work"
            className="flex items-center gap-2 px-8 py-4 rounded-full bg-[var(--accent-primary)] text-white font-semibold text-sm hover:opacity-90 transition-transform hover:scale-105 shadow-lg"
          >
            <span>Explore Projects</span>
            <ChevronRight className="w-4 h-4" />
          </a>

          {onOpenResume && (
            <button
              onClick={onOpenResume}
              className="flex items-center gap-2 px-8 py-4 rounded-full apple-glass-pill text-[var(--text-apple-main)] font-semibold text-sm hover:border-[var(--border-bento-strong)] transition-all"
            >
              <Eye className="w-4 h-4 text-[var(--accent-primary)]" />
              <span>View &amp; Download Resume</span>
            </button>
          )}
        </motion.div>

        {/* Apple 4-Card Bento Metrics Ticker */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12 max-w-4xl mx-auto"
        >
          {DESIGNER_DATA.heroStats.map((stat, idx) => (
            <div
              key={idx}
              className="p-6 bento-card text-center space-y-1"
            >
              <span className="text-3xl font-extrabold text-[var(--text-apple-main)] block">
                {stat.value}
              </span>
              <span className="text-xs font-mono text-[var(--accent-primary)] font-bold block">
                {stat.label}
              </span>
              <span className="text-[10px] text-[var(--text-apple-sub)] block font-mono">
                {stat.sub}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
