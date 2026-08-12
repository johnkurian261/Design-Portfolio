'use client';

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export function PortfolioScrollProgress() {
  const [percentText, setPercentText] = useState('0%');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const { scrollYProgress } = useScroll();

  // Smooth spring physics for fluid interpolation
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 28,
    restDelta: 0.001,
  });

  const trackScaleY = useTransform(smoothProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const unsubscribe = smoothProgress.on('change', (latest) => {
      const clamped = Math.min(Math.max(latest, 0), 1);
      const intVal = Math.round(clamped * 100);
      setPercentText(`${intVal}%`);
    });

    return () => unsubscribe();
  }, [smoothProgress]);

  return (
    <div className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-40 select-none pointer-events-none font-['Space_Mono'] font-mono flex flex-col items-center gap-2.5 opacity-75 hover:opacity-100 transition-opacity">
      {/* Small Clean Percentage Text */}
      <span className="text-[10px] text-[var(--text-muted)] tracking-widest tabular-nums font-medium">
        {percentText}
      </span>

      {/* Minimal Thin Hairline Track */}
      <div className="w-[1.5px] h-24 sm:h-28 rounded-full bg-[var(--border-hairline)] overflow-hidden">
        <motion.div
          style={{
            scaleY: prefersReducedMotion ? scrollYProgress : trackScaleY,
            originY: 0,
          }}
          className="w-full h-full bg-[var(--text-primary)]"
        />
      </div>
    </div>
  );
}

export default PortfolioScrollProgress;
