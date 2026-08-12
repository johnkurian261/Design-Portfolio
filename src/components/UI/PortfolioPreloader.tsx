'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PortfolioPreloaderProps {
  onComplete?: () => void;
  brandName?: string;
}

const WORDS = [
  { text: 'DESIGN', subtitle: 'SYSTEMIC ARCHITECTURE' },
  { text: 'DATA', subtitle: 'QUANTITATIVE LOGIC' },
  { text: 'CODE', subtitle: 'FULL STACK PRECISION' },
  { text: 'CREATIVE', subtitle: 'VISUAL EXPRESSION' },
  { text: 'TECHNOLOGY', subtitle: 'PHYSICAL & DIGITAL' },
  { text: 'JOHN KURIAN', subtitle: 'DATA × DESIGN × CODE' },
];

export function PortfolioPreloader({
  onComplete,
  brandName = 'JOHN KURIAN',
}: PortfolioPreloaderProps) {
  const [index, setIndex] = useState(0);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });
  const [isDone, setIsDone] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const handleDismiss = () => {
    setIsDone(true);
    try {
      sessionStorage.setItem('portfolio_preloaded', 'true');
    } catch {}
    onComplete?.();
  };

  useEffect(() => {
    try {
      if (sessionStorage.getItem('portfolio_preloaded') === 'true') {
        setIsDone(true);
        onComplete?.();
        return;
      }
    } catch {}

    setDimension({ width: window.innerWidth, height: window.innerHeight });

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleResize = () => {
      setDimension({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener('resize', handleResize);

    // Hard fallback safety timer (max 1.8s)
    const fallbackTimer = setTimeout(() => {
      handleDismiss();
    }, 1800);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(fallbackTimer);
    };
  }, []);

  useEffect(() => {
    if (isDone) return;

    if (prefersReducedMotion) {
      handleDismiss();
      return;
    }

    if (index === WORDS.length - 1) {
      const timer = setTimeout(() => {
        handleDismiss();
      }, 400);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, 220);

    return () => clearTimeout(timer);
  }, [index, prefersReducedMotion, isDone]);

  // SVG curved path for organic curtain lift
  const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height + 300} 0 ${dimension.height} L0 0`;
  const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height} 0 ${dimension.height} L0 0`;

  const curveVariants = {
    initial: {
      d: initialPath,
      transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
    },
    exit: {
      d: targetPath,
      transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.3 },
    },
  };

  return (
    <AnimatePresence mode="wait">
      {!isDone && (
        <motion.div
          key="portfolio-preloader"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100vh',
            transition: {
              duration: 0.85,
              ease: [0.76, 0, 0.24, 1],
              delay: 0.2,
            },
          }}
          onClick={handleDismiss}
          className="fixed inset-0 z-[100] flex flex-col justify-between items-center bg-[#050505] text-[#FFFFFF] select-none pointer-events-auto overflow-hidden font-['Inter'] cursor-pointer"
        >
          {/* Top Header Colophon in Preloader */}
          <div className="w-full max-w-7xl mx-auto px-6 pt-8 flex items-center justify-between font-mono text-xs text-[#888888]">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <span className="font-bold tracking-widest text-white">
                PORTFOLIO // VOL. 2026
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="hidden sm:inline text-[#666666]">DATA × DESIGN × CODE</span>
              <span className="px-2.5 py-0.5 rounded-full border border-white/20 bg-white/5 font-bold text-white">
                [ 0{index + 1} / 0{WORDS.length} ]
              </span>
            </div>
          </div>

          {/* Central Sequential Word Typography Stage */}
          <div className="my-auto flex flex-col items-center justify-center text-center px-4 w-full">
            {/* Word Mask Container */}
            <div className="h-28 sm:h-36 md:h-44 overflow-hidden flex items-center justify-center relative w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={WORDS[index].text}
                  initial={{ y: '100%', opacity: 0, scale: 0.96 }}
                  animate={{ y: '0%', opacity: 1, scale: 1 }}
                  exit={{ y: '-100%', opacity: 0, scale: 1.04 }}
                  transition={{
                    duration: 0.36,
                    ease: [0.33, 1, 0.68, 1],
                  }}
                  className="flex flex-col items-center justify-center"
                >
                  <h1 className="text-4xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase font-['Bebas_Neue','Hanken_Grotesk',sans-serif] text-white leading-none">
                    {WORDS[index].text}
                  </h1>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Subtitle / Discipline Label */}
            <div className="h-8 overflow-hidden flex items-center justify-center mt-2">
              <AnimatePresence mode="wait">
                <motion.span
                  key={WORDS[index].subtitle}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="font-mono text-xs sm:text-sm uppercase tracking-[0.25em] text-[#AAAAAA] font-bold"
                >
                  {WORDS[index].subtitle}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Technical Grid Indicator */}
          <div className="w-full max-w-7xl mx-auto px-6 pb-8 flex items-center justify-between font-mono text-[10px] text-[#666666]">
            <div className="flex items-center gap-2">
              <span>LOADING ARCHIVE</span>
              <span>—</span>
              <span className="font-bold text-white">INITIALIZING EXPERIENCE</span>
            </div>

            <div className="flex items-center gap-1.5">
              {WORDS.map((_, dotIdx) => (
                <span
                  key={dotIdx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    dotIdx === index
                      ? 'w-6 bg-white'
                      : 'w-1.5 bg-white/20'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* SVG Organic Curtain Path */}
          {dimension.width > 0 && (
            <svg className="absolute top-0 left-0 w-full h-[calc(100%+300px)] pointer-events-none fill-[#050505] -z-10">
              <motion.path
                variants={curveVariants}
                initial="initial"
                exit="exit"
              />
            </svg>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default PortfolioPreloader;
