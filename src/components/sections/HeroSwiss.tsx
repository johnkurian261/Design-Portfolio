'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { InteractiveDotWave } from '@/components/UI/InteractiveDotWave';

interface HeroSwissProps {
  onOpenResume: () => void;
}

const FIRST_NAME = 'JOHN'.split('');
const LAST_NAME = 'KURIAN'.split('');

export function HeroSwiss({ onOpenResume }: HeroSwissProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [hoveredCharIndex, setHoveredCharIndex] = useState<number | null>(null);

  // Mouse coordinate MotionValues for subtle 3D perspective parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 200 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothMouseY, [-300, 300], [3, -3]);
  const rotateY = useTransform(smoothMouseX, [-500, 500], [-5, 5]);

  // Scroll Parallax Physics
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Cinematic scroll animation for "JOHN KURIAN"
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.95], [1, 0.1]);
  const johnScrollX = useTransform(scrollYProgress, [0, 0.85], [0, -85]);
  const kurianScrollX = useTransform(scrollYProgress, [0, 0.85], [0, 85]);
  const stageScale = useTransform(scrollYProgress, [0, 0.85], [1, 0.92]);
  const stageLetterSpacing = useTransform(scrollYProgress, [0, 0.85], ['-0.02em', '0.04em']);
  const stage3dRotateX = useTransform(scrollYProgress, [0, 0.85], [0, 12]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setHoveredCharIndex(null);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[100vh] min-h-[660px] max-h-[1080px] text-[var(--text-primary)] flex flex-col justify-between pt-28 sm:pt-36 pb-6 sm:pb-10 px-4 sm:px-8 lg:px-12 select-none overflow-hidden font-['Inter'] bg-transparent transition-colors duration-300 z-0"
    >
      {/* 1. Subtle Radial Atmospheric Glow */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 opacity-80 dark:opacity-100 transition-opacity duration-300"
        style={{
          background: 'radial-gradient(ellipse 65% 55% at 55% 55%, rgba(20, 32, 54, 0.25) 0%, rgba(10, 16, 26, 0.08) 50%, transparent 85%)',
        }}
      />

      {/* 2. Interactive 3D Wave of Dots Background */}
      <InteractiveDotWave />

      {/* 1. TOP SPACER / AMBIENT ANCHOR */}
      <div className="w-full flex items-center justify-between font-mono text-[10px] sm:text-xs text-[var(--text-muted)] tracking-widest uppercase z-20">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--text-primary)] animate-pulse" />
          <span className="text-[var(--text-primary)] font-bold tracking-widest">JOHN KURIAN</span>
          <span className="hidden sm:inline text-[var(--text-muted)]">• PORTFOLIO</span>
        </div>
        <div className="text-[var(--text-muted)] hidden sm:block font-mono text-[10px]">
          [ DATA SCIENCE & CREATIVE DESIGN ]
        </div>
      </div>

      {/* 2. CENTER STAGE: Interactive Kinetic Brutalist Typography with Cinematic Scroll Physics */}
      <motion.div 
        style={{
          y: prefersReducedMotion ? 0 : heroY,
          opacity: prefersReducedMotion ? 1 : heroOpacity,
          scale: prefersReducedMotion ? 1 : stageScale,
          rotateX: prefersReducedMotion ? 0 : stage3dRotateX,
          transformPerspective: 1200,
        }}
        className="my-auto w-full flex flex-col items-center justify-center relative z-10 space-y-4 sm:space-y-6"
      >
        {/* Editorial Pill Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="px-3.5 py-1 rounded-full border border-[var(--border-hairline)] bg-[var(--glass-bg)] font-mono text-[10px] sm:text-xs text-[var(--text-secondary)] tracking-widest uppercase flex items-center gap-2 shadow-sm backdrop-blur-md"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-primary)]" />
          <span>FOURTH-YEAR DATA SCIENCE STUDENT</span>
        </motion.div>

        {/* Interactive 3D Typography Stage */}
        <motion.div
          style={{
            perspective: 1000,
            rotateX: prefersReducedMotion ? 0 : rotateX,
            rotateY: prefersReducedMotion ? 0 : rotateY,
          }}
          className="w-full text-center overflow-visible flex items-center justify-center py-4"
          aria-label="John Kurian"
        >
          {/* Desktop & Tablet Display: Single Balanced Line with Scroll Expansion */}
          <motion.div 
            style={{
              letterSpacing: prefersReducedMotion ? '-0.02em' : stageLetterSpacing,
            }}
            className="hidden sm:flex items-center justify-center gap-3 md:gap-5 lg:gap-7 text-[12.2vw] lg:text-[12.8vw] font-black uppercase leading-[1.05] font-['Bebas_Neue','Hanken_Grotesk',sans-serif] whitespace-nowrap select-none drop-shadow-[0_25px_60px_rgba(0,0,0,0.12)] dark:drop-shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-visible"
          >
            {/* FIRST NAME: JOHN (Glides Left on Scroll) */}
            <motion.div 
              style={{
                x: prefersReducedMotion ? 0 : johnScrollX,
              }}
              className="flex items-center overflow-visible"
            >
              {FIRST_NAME.map((char, index) => {
                const globalIndex = index;
                const isHovered = hoveredCharIndex === globalIndex;
                return (
                  <motion.span
                    key={`first-${index}`}
                    initial={prefersReducedMotion ? { opacity: 0 } : { y: 80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1, color: isHovered ? '#FF1F1F' : 'var(--text-primary)' }}
                    transition={{
                      duration: 0.5,
                      delay: 0.2 + index * 0.04,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={
                      prefersReducedMotion
                        ? {}
                        : {
                            y: -16,
                            scale: 1.08,
                            color: '#FF1F1F',
                            textShadow: '0 0 40px rgba(255, 31, 31, 0.6)',
                            transition: { type: 'spring', stiffness: 450, damping: 14 },
                          }
                    }
                    onMouseEnter={() => setHoveredCharIndex(globalIndex)}
                    onMouseLeave={() => setHoveredCharIndex(null)}
                    className="inline-block cursor-default transition-colors duration-200 py-1"
                  >
                    {char}
                  </motion.span>
                );
              })}
            </motion.div>

            {/* LAST NAME: KURIAN (Glides Right on Scroll) */}
            <motion.div 
              style={{
                x: prefersReducedMotion ? 0 : kurianScrollX,
              }}
              className="flex items-center overflow-visible"
            >
              {LAST_NAME.map((char, index) => {
                const globalIndex = FIRST_NAME.length + index;
                const isHovered = hoveredCharIndex === globalIndex;
                return (
                  <motion.span
                    key={`last-${index}`}
                    initial={prefersReducedMotion ? { opacity: 0 } : { y: 80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1, color: isHovered ? '#FF1F1F' : 'var(--text-primary)' }}
                    transition={{
                      duration: 0.5,
                      delay: 0.36 + index * 0.04,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={
                      prefersReducedMotion
                        ? {}
                        : {
                            y: -16,
                            scale: 1.08,
                            color: '#FF1F1F',
                            textShadow: '0 0 40px rgba(255, 31, 31, 0.6)',
                            transition: { type: 'spring', stiffness: 450, damping: 14 },
                          }
                    }
                    onMouseEnter={() => setHoveredCharIndex(globalIndex)}
                    onMouseLeave={() => setHoveredCharIndex(null)}
                    className="inline-block cursor-default transition-colors duration-200 py-1"
                  >
                    {char}
                  </motion.span>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Mobile Display: 2 Balanced Rows with Dynamic Scroll Stagger */}
          <div className="flex sm:hidden flex-col items-center justify-center w-full text-[25vw] font-black uppercase tracking-[-0.02em] leading-[1.0] font-['Bebas_Neue','Hanken_Grotesk',sans-serif] overflow-visible py-2">
            {/* FIRST NAME ROW (Scrolls Left) */}
            <motion.div 
              style={{
                x: prefersReducedMotion ? 0 : johnScrollX,
              }}
              className="flex items-center justify-center overflow-visible"
            >
              {FIRST_NAME.map((char, index) => (
                <motion.span
                  key={`mob-first-${index}`}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1, color: 'var(--text-primary)' }}
                  transition={{
                    duration: 0.5,
                    delay: 0.2 + index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileTap={{ scale: 1.12, color: '#FF1F1F' }}
                  className="inline-block py-1"
                >
                  {char}
                </motion.span>
              ))}
            </motion.div>

            {/* LAST NAME ROW (Scrolls Right) */}
            <motion.div 
              style={{
                x: prefersReducedMotion ? 0 : kurianScrollX,
              }}
              className="flex items-center justify-center overflow-visible"
            >
              {LAST_NAME.map((char, index) => (
                <motion.span
                  key={`mob-last-${index}`}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1, color: 'var(--text-primary)' }}
                  transition={{
                    duration: 0.5,
                    delay: 0.35 + index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileTap={{ scale: 1.12, color: '#FF1F1F' }}
                  className="inline-block py-1"
                >
                  {char}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Dynamic Secondary Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-xs sm:text-sm md:text-base text-[var(--text-muted)] font-mono tracking-widest uppercase text-center max-w-2xl px-4"
        >
          COMBINING TECHNOLOGY, CREATIVITY, DESIGN, AND ARTIFICIAL INTELLIGENCE
        </motion.p>
      </motion.div>

      {/* 3. BOTTOM BAR: Editorial Colophon & Coordinates */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-[10px] sm:text-xs text-[var(--text-muted)] tracking-widest uppercase border-t border-[var(--border-hairline)] pt-4 sm:pt-6 z-20"
      >
        {/* Bottom-Left */}
        <div>
          <span className="text-[var(--text-muted)]">FOCUS: </span>
          <span className="text-[var(--text-primary)] font-bold">DATA SCIENCE • CREATIVE DESIGN • AI</span>
        </div>

        {/* Bottom-Center Scroll Trigger */}
        <a
          href="#projects"
          className="self-center flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[#FF1F1F] transition-colors group cursor-pointer"
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-1 transition-transform" />
        </a>

        {/* Bottom-Right */}
        <div className="self-end sm:self-auto">
          <span className="text-[var(--text-muted)]">LOCATION: </span>
          <span className="text-[var(--text-primary)]">KERALA, INDIA</span>
        </div>
      </motion.div>
    </section>
  );
}

export default HeroSwiss;
