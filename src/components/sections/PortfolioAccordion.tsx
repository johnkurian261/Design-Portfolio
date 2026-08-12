'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Plus, User, GraduationCap, Briefcase, Code, Cpu, Compass } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AccordionItemData {
  id: string;
  number: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  icon: React.ElementType;
  highlights: { label: string; value: string }[];
  tags: string[];
  imageSrc?: string;
  imageAlt?: string;
}

const ACCORDION_ITEMS: AccordionItemData[] = [
  {
    id: 'about',
    number: '01',
    category: 'BIOGRAPHY • PHILOSOPHY',
    title: 'ABOUT ME',
    tagline: 'Bridging mathematical logic, brutalist visual identity, and physical computing.',
    description:
      "I am John Kurian, a third-year Computer Science & Engineering student at Mar Athanasius College of Engineering. My practice revolves around treating design not as mere decoration, but as systemic architecture. I transform complex datasets, embedded telemetry, and brand identities into intuitive, high-impact digital artifacts.",
    icon: User,
    highlights: [
      { label: 'Role', value: 'Lead Visual Designer & Creative Technologist' },
      { label: 'Location', value: 'Kerala, India' },
      { label: 'Focus', value: 'Data × Design × Code' },
    ],
    tags: ['Swiss Design', 'Data Visualization', 'Creative Coding', 'Editorial Systems'],
    imageSrc: '/images/artworks/art-1.jpeg',
    imageAlt: 'John Kurian Creative Specimen — Theyyam Folk Art Series',
  },
  {
    id: 'education',
    number: '02',
    category: 'ACADEMIC RIGOR // CREDENTIALS',
    title: 'EDUCATION',
    tagline: 'Rigorous engineering foundations coupled with deep design self-direction.',
    description:
      'Pursuing B.Tech in Computer Science & Engineering with coursework spanning Data Structures, Algorithms, Machine Learning, Database Architecture, and Embedded IoT Systems. Consistently combining academic computational theory with practical open-source and event visual direction.',
    icon: GraduationCap,
    highlights: [
      { label: 'Institution', value: 'Mar Athanasius College of Engineering' },
      { label: 'Degree', value: 'B.Tech Computer Science (2023 — 2027)' },
      { label: 'Higher Secondary', value: '96.4% Distinction (Science & CS)' },
    ],
    tags: ['Computer Science', 'Data Structures', 'Embedded Systems', 'Machine Learning'],
    imageSrc: '/images/artworks/art-7.png',
    imageAlt: 'Monochrome Grid Architecture',
  },
  {
    id: 'experience',
    number: '03',
    category: 'LEADERSHIP // PRODUCTION',
    title: 'EXPERIENCE & LEADERSHIP',
    tagline: 'Leading multidisciplinary design pipelines for premier state-level exhibitions.',
    description:
      'Appointed Design Head for TAKSHAK \'25 Telei, the state\'s premier automobile and tech festival. Directed the end-to-end visual pipeline comprising 80+ print and digital assets, motion graphics, and marketing collaterals reaching over 15,000 attendees.',
    icon: Briefcase,
    highlights: [
      { label: 'Flagship Role', value: 'Design Head — Takshak \'25 Telei' },
      { label: 'Footfall Impact', value: '15,000+ Attendees' },
      { label: 'Asset Throughput', value: '80+ High-Res Deliverables' },
    ],
    tags: ['Creative Direction', 'Team Leadership', 'Brand Operations', 'Live Production'],
    imageSrc: '/images/artworks/art-3.jpeg',
    imageAlt: 'Takshak 25 Auto Expo Visual Direction',
  },
  {
    id: 'skills',
    number: '04',
    category: 'COMPETENCIES // ARCHITECTURE',
    title: 'SKILLS ARCHITECTURE',
    tagline: 'Cross-disciplinary synthesis across visual design, frontend, and embedded IoT.',
    description:
      'Mastery of Figma design tokens, vector heraldry, responsive web layout engines, and embedded microcontrollers. Capable of architecting design systems in Figma and coding them down to the metal in TypeScript and C++.',
    icon: Code,
    highlights: [
      { label: 'Design Systems', value: 'Figma Tokens, Typography, Vector Suites' },
      { label: 'Frontend', value: 'React, Next.js 14, Tailwind, Framer Motion' },
      { label: 'Hardware / IoT', value: 'ESP32, C/C++ Firmware, WebSockets' },
    ],
    tags: ['Design Systems', 'TypeScript', 'Tailwind CSS', 'Figma', 'Next.js 14'],
    imageSrc: '/images/projects/ksrtc-logo.png',
    imageAlt: 'KSRTC Rebrand Emblem Specimen',
  },
  {
    id: 'technologies',
    number: '05',
    category: 'STACK // TOOLCHAIN',
    title: 'TECHNOLOGIES',
    tagline: 'Modern, high-performance toolchain for web, hardware, and data science.',
    description:
      'Active daily stack: Next.js 14 App Router, React Server Components, TypeScript, Tailwind CSS, Python (Scikit-Learn, Pandas, NumPy), FreeRTOS/ESP-IDF for microcontrollers, Git versioning, and Adobe Creative Cloud.',
    icon: Cpu,
    highlights: [
      { label: 'Web Engine', value: 'Next.js 14, React 18, Vercel' },
      { label: 'Data & ML', value: 'Python, K-Means Clustering, GIS Mapping' },
      { label: 'Hardware Protocols', value: 'I2C, SPI, MQTT, WebSockets' },
    ],
    tags: ['Next.js', 'React', 'Python', 'C++', 'ESP32', 'Git', 'Vercel'],
    imageSrc: '/images/artworks/art-5.jpeg',
    imageAlt: 'ESP32 Telemetry & Morse Signal Suite',
  },
  {
    id: 'interests',
    number: '06',
    category: 'CURATION // EXPERIMENTAL LAB',
    title: 'INTERESTS & RESEARCH',
    tagline: 'Parametric folklore, ritual geometry, audio frequency synthesis, and motorsport.',
    description:
      'Deeply interested in digitizing traditional ritual folk art (Theyyam) using vector math, exploring audio synthesis and Morse code CW signaling, spatial crime clustering via GIS, and aerodynamic aesthetics of Formula racing.',
    icon: Compass,
    highlights: [
      { label: 'Folk Art', value: 'Theyyam Ritual Vector Specimen Series' },
      { label: 'Signal Audio', value: '700Hz WPM Morse Code Synthesizers' },
      { label: 'Spatial Data', value: 'GIS Spatio-Temporal Crime Modeling' },
    ],
    tags: ['Theyyam Art', 'Web Audio', 'GIS Mapping', 'Automotive Aesthetics'],
    imageSrc: '/images/artworks/art-6.jpg',
    imageAlt: 'Spatial Crime GIS Clustering',
  },
];

export function PortfolioAccordion() {
  const [activeId, setActiveId] = useState<string | null>('about');
  const shouldReduceMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setActiveId((current) => (current === id ? null : id));
  };

  const springTransition = shouldReduceMotion
    ? { duration: 0.25 }
    : { type: 'spring', stiffness: 320, damping: 26, mass: 0.8 };

  return (
    <section
      id="about-experience"
      className="py-20 px-4 sm:px-6 lg:px-8 border-b border-[var(--border-hairline)] relative select-none"
    >
      <div id="skills" className="absolute -top-24" />
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--border-hairline)] pb-8">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--text-primary)]" />
              <span className="px-3 py-1 glass-pill font-mono text-[10px] font-bold tracking-widest uppercase">
                INDEX & SPECIFICATIONS
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase font-['SF_Pro_Display','Inter',sans-serif] tracking-tight text-[var(--text-primary)]">
              ABOUT & EXPERIENCE.
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] font-['SF_Pro_Text','Inter',sans-serif] font-light">
              Comprehensive editorial index covering background, leadership track record, and technical architecture.
            </p>
          </div>

          <div className="font-mono text-xs text-[var(--text-muted)] space-y-1 sm:text-right">
            <p>EDITORIAL SPRING ACCORDION</p>
            <p className="text-[var(--text-primary)] font-bold">[ 06 CATALOGUED SPECIMENS ]</p>
          </div>
        </div>

        {/* Full-Width Magazine Spring Accordion List inside Frosted Glass Shell */}
        <div className="glass-chromatic p-2 sm:p-6 rounded-3xl border border-[var(--border-hairline)] bg-[var(--glass-bg)] backdrop-blur-24px divide-y divide-[var(--border-hairline)] shadow-xl transition-colors duration-300">
          {ACCORDION_ITEMS.map((item) => {
            const isOpen = activeId === item.id;
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className={cn(
                  'group transition-all duration-300 rounded-2xl my-1.5',
                  isOpen ? 'bg-[var(--surface-container-high)] border border-[var(--border-strong)] shadow-md backdrop-blur-xl' : 'hover:bg-[var(--surface-container-low)] border border-transparent'
                )}
              >
                {/* Accordion Item Header Trigger */}
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`accordion-content-${item.id}`}
                  className="w-full py-6 sm:py-7 flex items-center justify-between text-left cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--text-primary)] transition-all px-4 sm:px-6"
                >
                  {/* Left: Index Number & Title */}
                  <div className="flex items-center gap-4 sm:gap-7 min-w-0">
                    <span className="font-mono text-xs sm:text-sm text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors shrink-0">
                      {item.number}
                    </span>

                    {/* Subtle Restrained Glass Icon Container */}
                    <div
                      className={cn(
                        'w-9 h-9 rounded-xl border hidden sm:flex items-center justify-center transition-all duration-300 backdrop-blur-md',
                        isOpen
                          ? 'bg-[var(--text-primary)] text-[var(--surface)] border-[var(--text-primary)] shadow-md'
                          : 'bg-[var(--surface-container)] border-[var(--border-hairline)] text-[var(--text-muted)] group-hover:text-[var(--text-primary)] group-hover:border-[var(--border-strong)]'
                      )}
                    >
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="space-y-0.5 min-w-0">
                      <span className="text-[10px] font-mono tracking-widest text-[var(--text-muted)] block uppercase truncate">
                        {item.category}
                      </span>
                      <h3
                        className={cn(
                          "text-xl sm:text-2xl lg:text-3xl font-extrabold uppercase font-['SF_Pro_Display','Inter',sans-serif] tracking-tight transition-all duration-300 group-hover:translate-x-1.5",
                          isOpen ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]'
                        )}
                      >
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  {/* Right: Spring Plus/Minus Icon Button */}
                  <div className="flex items-center gap-4 shrink-0 pl-4">
                    <span className="hidden md:inline font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-wider">
                      {isOpen ? 'COLLAPSE' : 'EXPAND'}
                    </span>

                    <motion.div
                      animate={{
                        rotate: isOpen ? 45 : 0,
                        backgroundColor: isOpen ? 'var(--text-primary)' : 'var(--glass-bg)',
                        borderColor: isOpen ? 'var(--text-primary)' : 'var(--border-hairline)',
                        color: isOpen ? 'var(--surface)' : 'var(--text-primary)',
                      }}
                      transition={springTransition}
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center shadow-sm backdrop-blur-md transition-all cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </motion.div>
                  </div>
                </button>

                {/* Animated Spring Accordion Content Stage */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`accordion-content-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: 'auto',
                        opacity: 1,
                        transition: springTransition,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                        transition: shouldReduceMotion ? { duration: 0.2 } : { duration: 0.35, ease: [0.32, 0.72, 0, 1] },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pt-2 px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-t border-[var(--border-hairline)]">
                        {/* Narrative & Highlights (Left 7 Cols) */}
                        <div className="lg:col-span-7 space-y-6">
                          <div className="space-y-2">
                            <p className="font-mono text-xs text-[var(--text-secondary)] font-bold uppercase tracking-wider">
                              // {item.tagline}
                            </p>
                            <p className="text-sm sm:text-base text-[var(--text-secondary)] font-['SF_Pro_Text','Inter',sans-serif] leading-relaxed font-light">
                              {item.description}
                            </p>
                          </div>

                          {/* Key Highlight Cards with Frosted Glass */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 font-mono">
                            {item.highlights.map((hl, hlIdx) => (
                              <div
                                key={hlIdx}
                                className="p-3.5 rounded-2xl bg-[var(--surface-container)] border border-[var(--border-hairline)] space-y-1 backdrop-blur-xl shadow-sm"
                              >
                                <span className="text-[10px] text-[var(--text-muted)] uppercase block">
                                  {hl.label}
                                </span>
                                <p className="text-xs font-bold text-[var(--text-primary)] leading-tight">
                                  {hl.value}
                                </p>
                              </div>
                            ))}
                          </div>

                          {/* Metadata Tags */}
                          <div className="flex flex-wrap gap-2 pt-1">
                            {item.tags.map((tag, tIdx) => (
                              <span
                                key={tIdx}
                                className="px-3 py-1 text-[10px] font-mono rounded-full border border-[var(--border-hairline)] bg-[var(--surface-container)] text-[var(--text-secondary)] backdrop-blur-md"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Optional Visual Specimen Frame (Right 5 Cols) */}
                        {item.imageSrc && (
                          <div className="lg:col-span-5">
                            <div className="relative rounded-2xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-container)] shadow-xl group/img">
                              <img
                                src={item.imageSrc}
                                alt={item.imageAlt || item.title}
                                className="w-full h-52 sm:h-60 object-cover grayscale transition-all duration-700 group-hover/img:scale-105 group-hover/img:grayscale-0"
                                loading="lazy"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface-container)]/90 via-transparent to-transparent pointer-events-none" />
                              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none font-mono text-[10px] text-[var(--text-primary)]">
                                <span className="px-2.5 py-0.5 rounded-full bg-[var(--glass-bg)] backdrop-blur-md border border-[var(--border-hairline)]">
                                  SPECIMEN {item.number}
                                </span>
                                <span className="text-[var(--text-secondary)] font-bold">
                                  ARCHIVE VERIFIED
                                </span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default PortfolioAccordion;
