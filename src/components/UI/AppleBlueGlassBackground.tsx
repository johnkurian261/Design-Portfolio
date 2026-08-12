'use client';

import React, { useEffect, useState } from 'react';
import {
  motion,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionValueEvent,
} from 'framer-motion';

export function AppleBlueGlassBackground() {
  const [isScrolling, setIsScrolling] = useState(false);

  // 1. Scroll dynamics
  const { scrollY, scrollYProgress } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  // Smooth scroll velocity spring for side glows
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 35,
    stiffness: 280,
  });

  // 2. Overscroll Elastic Spring Physics for Soft Bottom Glow
  const overscrollValue = useMotionValue(0);
  const smoothOverscroll = useSpring(overscrollValue, {
    damping: 26,
    stiffness: 180,
  });

  // Track scrolling state with auto-timeout
  useMotionValueEvent(scrollY, 'change', () => {
    setIsScrolling(true);
  });

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const handleScroll = () => {
      setIsScrolling(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        setIsScrolling(false);
      }, 350);
    };

    // Track wheel & touch overscroll impulses at bottom of page
    const handleWheel = (e: WheelEvent) => {
      const scrollBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20;

      if (scrollBottom && e.deltaY > 0) {
        const current = overscrollValue.get();
        overscrollValue.set(Math.min(current + Math.abs(e.deltaY) * 0.25, 70));
      } else {
        overscrollValue.set(0);
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const scrollBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20;
      const currentY = e.touches[0].clientY;
      const deltaY = touchStartY - currentY;

      if (scrollBottom && deltaY > 0) {
        overscrollValue.set(Math.min(deltaY * 0.45, 70));
      } else {
        overscrollValue.set(0);
      }
    };

    const handleTouchEnd = () => {
      overscrollValue.set(0);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      clearTimeout(timeout);
    };
  }, [overscrollValue]);

  // Transform velocity into side glow intensity [0, 1]
  const velocityGlow = useTransform(smoothVelocity, [-1500, 0, 1500], [0.85, 0.15, 0.85]);

  // Softened, restrained bottom overscroll glow
  const bottomProgressOpacity = useTransform(scrollYProgress, [0.93, 0.98, 1.0], [0, 0.15, 0.35]);
  const bottomProgressHeight = useTransform(scrollYProgress, [0.93, 1.0], [0, 80]);

  // Subtle overscroll spring response
  const overscrollGlowHeight = useTransform(smoothOverscroll, [0, 70], [0, 75]);
  const overscrollGlowOpacity = useTransform(smoothOverscroll, [0, 70], [0, 0.30]);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden select-none transform-gpu">
      {/* ============================================================ */}
      {/* 1. REACTIVE SCROLL SIDE BORDER GLOW (Left & Right Only) */}
      {/* ============================================================ */}

      {/* A. Left & Right Inset Diffusion Glow */}
      <motion.div
        style={{
          opacity: velocityGlow,
        }}
        className="absolute inset-0 transition-opacity duration-300 pointer-events-none transform-gpu"
      >
        {/* Left Edge Glow */}
        <div
          className="absolute top-0 bottom-0 left-0 w-16 sm:w-24 transition-all duration-300"
          style={{
            background:
              'linear-gradient(to right, rgba(10, 132, 255, 0.32) 0%, rgba(48, 176, 255, 0.10) 45%, transparent 100%)',
            filter: 'blur(8px)',
          }}
        />

        {/* Right Edge Glow */}
        <div
          className="absolute top-0 bottom-0 right-0 w-16 sm:w-24 transition-all duration-300"
          style={{
            background:
              'linear-gradient(to left, rgba(10, 132, 255, 0.32) 0%, rgba(48, 176, 255, 0.10) 45%, transparent 100%)',
            filter: 'blur(8px)',
          }}
        />
      </motion.div>

      {/* B. Ultra-Crisp Left & Right High-Velocity Laser Beams */}
      <motion.div
        animate={{
          opacity: isScrolling ? 0.90 : 0.20,
        }}
        transition={{ duration: 0.25 }}
        className="absolute inset-0 pointer-events-none transform-gpu"
      >
        {/* Left Edge Laser */}
        <div
          className="absolute top-0 bottom-0 left-0 w-[1.5px] opacity-80 shadow-[0_0_15px_#0A84FF]"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(48, 176, 255, 0.7) 15%, rgba(10, 132, 255, 0.9) 50%, rgba(48, 176, 255, 0.7) 85%, transparent 100%)',
          }}
        />

        {/* Right Edge Laser */}
        <div
          className="absolute top-0 bottom-0 right-0 w-[1.5px] opacity-80 shadow-[0_0_15px_#0A84FF]"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(48, 176, 255, 0.7) 15%, rgba(10, 132, 255, 0.9) 50%, rgba(48, 176, 255, 0.7) 85%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* ============================================================ */}
      {/* 2. RESTRAINED & SOFT BOTTOM OVERSCROLL GLOW */}
      {/* ============================================================ */}

      {/* A. Soft Bottom Radiant Arc Bloom (Reduced & Subtle) */}
      <motion.div
        style={{
          opacity: bottomProgressOpacity,
          height: bottomProgressHeight,
        }}
        className="absolute bottom-0 left-0 right-0 pointer-events-none transition-all duration-300 transform-gpu"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(ellipse 65% 100% at 50% 100%, rgba(10, 132, 255, 0.35) 0%, rgba(48, 176, 255, 0.15) 50%, transparent 85%)',
            filter: 'blur(16px)',
          }}
        />
      </motion.div>

      {/* B. Gentle Overscroll Flare */}
      <motion.div
        style={{
          opacity: overscrollGlowOpacity,
          height: overscrollGlowHeight,
        }}
        className="absolute bottom-0 left-0 right-0 pointer-events-none transform-gpu"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(ellipse 70% 100% at 50% 100%, rgba(48, 176, 255, 0.40) 0%, rgba(10, 132, 255, 0.20) 50%, transparent 100%)',
            filter: 'blur(18px)',
          }}
        />
      </motion.div>

      {/* ============================================================ */}
      {/* 3. AMBIENT BACKGROUND MORPHING GLASS ORBS */}
      {/* ============================================================ */}
      <div className="absolute inset-0 -z-30 overflow-hidden transform-gpu">
        {/* Primary Apple Cobalt Blue Luminous Mesh Glow */}
        <motion.div
          animate={{
            scale: [1, 1.08, 0.96, 1],
            x: [0, 25, -20, 0],
            y: [0, -20, 18, 0],
            opacity: [0.25, 0.35, 0.28, 0.25],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-[10%] left-[15%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full blur-[60px] sm:blur-[75px] opacity-30 dark:opacity-25 transform-gpu"
          style={{
            background:
              'radial-gradient(circle, rgba(10, 132, 255, 0.35) 0%, rgba(0, 90, 255, 0.15) 45%, transparent 70%)',
            willChange: 'transform, opacity',
          }}
        />

        {/* Secondary Electric Cyan / Azure Prism Light */}
        <motion.div
          animate={{
            scale: [1.05, 0.95, 1.08, 1.05],
            x: [0, -30, 25, 0],
            y: [0, 25, -15, 0],
            opacity: [0.18, 0.28, 0.20, 0.18],
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
          className="absolute top-[25%] right-[5%] w-[50vw] h-[50vw] max-w-[700px] max-h-[700px] rounded-full blur-[60px] sm:blur-[80px] opacity-22 dark:opacity-20 transform-gpu"
          style={{
            background:
              'radial-gradient(circle, rgba(48, 176, 255, 0.30) 0%, rgba(10, 132, 255, 0.10) 50%, transparent 72%)',
            willChange: 'transform, opacity',
          }}
        />

        {/* Deep Royal Indigo / Midnight Glass Depth */}
        <motion.div
          animate={{
            scale: [0.96, 1.08, 0.98, 0.96],
            x: [0, 20, -18, 0],
            y: [0, -18, 22, 0],
            opacity: [0.14, 0.22, 0.16, 0.14],
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 4,
          }}
          className="absolute bottom-[10%] left-[20%] w-[55vw] h-[55vw] max-w-[750px] max-h-[750px] rounded-full blur-[65px] sm:blur-[85px] opacity-18 dark:opacity-16 transform-gpu"
          style={{
            background:
              'radial-gradient(circle, rgba(88, 86, 214, 0.25) 0%, rgba(10, 132, 255, 0.08) 55%, transparent 75%)',
            willChange: 'transform, opacity',
          }}
        />
      </div>
    </div>
  );
}

export default AppleBlueGlassBackground;
