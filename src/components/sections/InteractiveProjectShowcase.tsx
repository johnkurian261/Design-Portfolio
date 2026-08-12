'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Sparkles, ExternalLink, Layers, Eye } from 'lucide-react';
import { DESIGNER_DATA, DesignerProject } from '@/data/designerData';

interface ShowcaseProject {
  number: string;
  id: string;
  title: string;
  category: string;
  year: string;
  tagline: string;
  image: string;
  tags: string[];
}

const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    number: '01',
    id: 'takshak-telei',
    title: "TAKSHAK '25 TELEI",
    category: 'BRAND IDENTITY / AUTOMOBILE UI',
    year: '2025',
    tagline: 'Brutalist kinetic visual identity for South India’s premier automobile showcase.',
    image: '/images/artworks/art-3.jpeg',
    tags: ['Branding', 'Event UI', 'Takshak 2025', 'Media Pipeline'],
  },
  {
    number: '02',
    id: 'blink-translator',
    title: 'BLINKLY MORSE TRANSLATOR',
    category: 'AI / ASSISTIVE COMPUTER VISION',
    year: '2025',
    tagline: 'AI-powered hands-free communication translating eye blinks to Morse code and live text with word predictions.',
    image: '/images/projects/blinkly.png',
    tags: ['Eye Blink Vision', 'Morse Code', 'AI Prediction', 'Vercel'],
  },
  {
    number: '03',
    id: 'esp32-plant-health',
    title: 'PLANTPULSE IOT TELEMETRY',
    category: 'HARDWARE / REAL-TIME SENSORS',
    year: '2025',
    tagline: 'Hardware sensor rig and real-time plant vitals telemetry dashboard at IEEE .hack.',
    image: '/images/artworks/art-5.jpeg',
    tags: ['ESP32', 'IoT Telemetry', 'Sensors', 'IEEE .hack'],
  },
  {
    number: '04',
    id: 'crime-cluster-system',
    title: 'SPATIAL CRIME VISUALIZER',
    category: 'ML ANALYTICS / SPATIAL GIS',
    year: '2024',
    tagline: 'Surfacing spatio-temporal crime patterns with K-Means clustering and dynamic heatmaps.',
    image: '/images/artworks/art-6.jpg',
    tags: ['Machine Learning', 'K-Means', 'Python', 'GIS Data'],
  },
  {
    number: '05',
    id: 'theyyam-monolith',
    title: 'THEYYAM FOLK MONOLITH',
    category: 'DIGITAL ART / RITUAL VECTOR',
    year: '2024',
    tagline: 'Parametric geometry applied to centuries-old ritual performance art specimens.',
    image: '/images/artworks/art-1.jpeg',
    tags: ['Digital Art', 'Folk Art', '600DPI', 'Editorial'],
  },
  {
    number: '06',
    id: 'blink-translator',
    title: 'BLINK MORSE ENGINE',
    category: 'CREATIVE CODE / SIGNAL SUITE',
    year: '2024',
    tagline: 'High-speed Python CLI and interactive web widget translating text to Morse code.',
    image: '/images/artworks/art-8.jpg',
    tags: ['Python CLI', 'TypeScript', 'Web Audio', 'Algorithms'],
  },
];

interface InteractiveProjectShowcaseProps {
  onSelectProject?: (projectId: string) => void;
}

export function InteractiveProjectShowcase({ onSelectProject }: InteractiveProjectShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState<ShowcaseProject | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Mouse coordinate MotionValues relative to the section
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring physics for cursor following
  const springConfig = { damping: 22, stiffness: 240, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Subtle dynamic rotation based on horizontal cursor speed
  const rotateValue = useTransform(smoothX, [0, 1000], [-4, 4]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleProjectClick = (project: ShowcaseProject) => {
    if (onSelectProject) {
      onSelectProject(project.id);
    } else {
      const el = document.getElementById('projects');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="selected-work"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="py-20 px-4 sm:px-6 lg:px-8 border-b border-[var(--border-hairline)] relative overflow-hidden select-none font-['Inter']"
    >
      {/* Background Accent Removed for Pure Monochrome */}
      <div className="max-w-7xl mx-auto space-y-8 relative">
        {/* Top Header Colophon Line */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
          <div className="space-y-1 max-w-2xl">
            <span className="px-3.5 py-1 glass-pill font-bold font-mono text-[10px]">
              01 // INTERACTIVE PROJECT SHOWCASE
            </span>

            {/* Dynamic Stage Header Typography */}
            <div className="h-14 sm:h-16 flex items-center">
              <AnimatePresence mode="wait">
                <motion.h2
                  key={activeProject ? activeProject.title : 'DEFAULT'}
                  initial={{ y: 15, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -15, opacity: 0 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="text-3xl sm:text-5xl font-extrabold uppercase font-['SF_Pro_Display','Inter',sans-serif] tracking-tight text-[var(--text-primary)]"
                >
                  {activeProject ? activeProject.title : 'SELECTED WORK.'}
                </motion.h2>
              </AnimatePresence>
            </div>
          </div>

          <div className="font-mono text-xs text-[var(--text-muted)] space-y-1">
            <p className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--text-primary)] animate-pulse" />
              <span>HOVER TO SUMMON CURSOR-FOLLOWING SPECIMEN</span>
            </p>
            <p className="text-[var(--text-secondary)]">06 PRODUCTION UNITS // 2026 ARCHIVE</p>
          </div>
        </div>

        {/* Project Items Vertical List */}
        <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {SHOWCASE_PROJECTS.map((project) => {
            const isHovered = activeProject?.id === project.id;
            return (
              <motion.div
                key={project.id}
                tabIndex={0}
                onMouseEnter={() => setActiveProject(project)}
                onMouseLeave={() => setActiveProject(null)}
                onFocus={() => setActiveProject(project)}
                onBlur={() => setActiveProject(null)}
                onClick={() => handleProjectClick(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleProjectClick(project);
                  }
                }}
                className={`py-7 px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer transition-all duration-300 relative group outline-none ${
                  isHovered ? 'bg-[var(--surface-container-high)]' : ''
                }`}
              >
                {/* Left Number & Title */}
                <div className="flex items-start md:items-center gap-6 sm:gap-10">
                  <span
                    className={`font-mono text-sm sm:text-base font-bold transition-colors ${
                      isHovered ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {project.number}
                  </span>

                  <div className="space-y-1">
                    <h3
                      className={`text-2xl sm:text-3xl font-extrabold font-['SF_Pro_Display','Inter',sans-serif] tracking-tight transition-all duration-300 ${
                        isHovered
                          ? 'text-[var(--text-primary)] translate-x-2'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-[var(--text-muted)]">
                      {project.category}
                    </p>
                  </div>
                </div>

                {/* Right Year, Tags & Arrow Action */}
                <div className="flex items-center gap-6 self-end md:self-auto font-mono text-xs">
                  <div className="hidden lg:flex items-center gap-2">
                    {project.tags.slice(0, 2).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-0.5 rounded-full border border-white/15 bg-white/5 text-[10px] text-[var(--text-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="text-[var(--text-muted)]">{project.year}</span>

                  <div
                    className={`w-10 h-10 rounded-full border transition-all duration-300 flex items-center justify-center shadow-md ${
                      isHovered
                        ? 'bg-[var(--accent-red)] text-white border-[var(--accent-red)] scale-110'
                        : 'border-[var(--glass-border)] glass-chromatic text-[var(--text-muted)]'
                    }`}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Mobile Inline Preview (Tap-based) */}
                <div className="md:hidden pt-3 block">
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden rounded-2xl border border-white/20 mt-2 bg-black/60 p-3 space-y-2"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-44 object-cover rounded-xl"
                      />
                      <p className="text-xs text-[var(--text-secondary)] font-['Inter']">
                        {project.tagline}
                      </p>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Desktop Floating Cursor-Following Image Container */}
      {!prefersReducedMotion && (
        <AnimatePresence>
          {activeProject && (
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              style={{
                left: smoothX,
                top: smoothY,
                rotate: rotateValue,
                transform: 'translate(-50%, -50%)',
              }}
              className="pointer-events-none hidden md:block absolute z-30 w-80 lg:w-96 rounded-3xl overflow-hidden glass-chromatic p-2.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] border border-white/30"
            >
              {/* Image Frame */}
              <div className="relative w-full h-52 lg:h-60 rounded-2xl overflow-hidden bg-black">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--accent-red)] font-bold">
                    {activeProject.category}
                  </span>
                  <h4 className="text-sm font-bold font-['Hanken_Grotesk'] text-white">
                    {activeProject.title}
                  </h4>
                </div>
              </div>

              {/* Floating Tiny Cursor Action Pill */}
              <div className="px-4 py-2 mt-2 flex items-center justify-between font-mono text-[10px] text-[var(--text-primary)] bg-white/10 rounded-full backdrop-blur-md">
                <span className="flex items-center gap-1 font-bold text-[var(--accent-red)]">
                  <Eye className="w-3 h-3" />
                  <span>VIEW CASE SPECIMEN</span>
                </span>
                <span className="text-[var(--text-muted)]">{activeProject.year}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </section>
  );
}

export default InteractiveProjectShowcase;
