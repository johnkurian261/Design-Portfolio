'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { DESIGNER_DATA } from '@/data/designerData';

const FIRST_NAME = 'JOHN'.split('');
const LAST_NAME = 'KURIAN'.split('');

interface LetterState {
  x: number;
  y: number;
  scaleX: number;
  scaleY: number;
  rotateZ: number;
  skewX: number;
  limeOpacity: number;
  limeX: number;
  limeY: number;
  redOpacity: number;
  redX: number;
  redY: number;
}

export function ClosingEditorialSection() {
  const containerRef = useRef<HTMLElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false, speed: 0 });
  const prevMouseRef = useRef({ x: 0, y: 0 });
  const [hoveredLetter, setHoveredLetter] = useState<number | null>(null);

  const totalLetters = FIRST_NAME.length + LAST_NAME.length;

  const currentStatesRef = useRef<LetterState[]>(
    Array.from({ length: totalLetters }, () => ({
      x: 0,
      y: 0,
      scaleX: 1,
      scaleY: 1,
      rotateZ: 0,
      skewX: 0,
      limeOpacity: 0,
      limeX: 0,
      limeY: 0,
      redOpacity: 0,
      redX: 0,
      redY: 0,
    }))
  );

  // Parallax on scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end'],
  });

  const wordmarkParallaxY = useTransform(scrollYProgress, [0, 1], [50, 0]);
  const wordmarkScale = useTransform(scrollYProgress, [0, 1], [0.94, 1.0]);

  // Mouse move handler with velocity tracking
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const dx = x - prevMouseRef.current.x;
    const dy = y - prevMouseRef.current.y;
    const speed = Math.min(Math.sqrt(dx * dx + dy * dy), 40);

    prevMouseRef.current = { x, y };
    mouseRef.current = { x, y, active: true, speed };
  }, []);

  const handleMouseLeave = useCallback(() => {
    mouseRef.current = { x: -9999, y: -9999, active: false, speed: 0 };
    setHoveredLetter(null);
  }, []);

  // 60 FPS Fluid Kinetic Physics Simulation Engine
  useEffect(() => {
    let animationFrameId: number;
    let time = 0;

    const updatePhysics = () => {
      time += 0.03;
      const isTouch = window.innerWidth < 768;

      letterRefs.current.forEach((el, index) => {
        if (!el || !containerRef.current) return;

        const elRect = el.getBoundingClientRect();
        const containerRect = containerRef.current.getBoundingClientRect();

        const elCenterX = elRect.left + elRect.width / 2 - containerRect.left;
        const elCenterY = elRect.top + elRect.height / 2 - containerRect.top;

        // Ambient Harmonic Wave Baseline
        const wave = Math.sin(time * 2.2 + index * 0.45);
        const waveCos = Math.cos(time * 1.8 + index * 0.38);

        let targetX = wave * 3.5;
        let targetY = waveCos * 4.5;
        let targetScaleX = 1 + wave * 0.02;
        let targetScaleY = 1 - wave * 0.02;
        let targetRotateZ = wave * 1.5;
        let targetSkewX = waveCos * 1.8;

        let targetLimeOpacity = 0.08 + Math.max(0, wave * 0.12);
        let targetLimeX = wave * 4;
        let targetLimeY = waveCos * 3;

        let targetRedOpacity = 0.06 + Math.max(0, -wave * 0.10);
        let targetRedX = -wave * 4;
        let targetRedY = -waveCos * 3;

        // Dynamic Cursor Repulsion & Chromatic Flare
        if (mouseRef.current.active && !isTouch) {
          const dx = mouseRef.current.x - elCenterX;
          const dy = mouseRef.current.y - elCenterY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const influenceRadius = 340;

          if (dist < influenceRadius) {
            const force = 1 - dist / influenceRadius;
            const smoothForce = Math.pow(force, 1.7);
            const speedBoost = 1 + mouseRef.current.speed * 0.03;

            const pushDirX = dx > 0 ? -1 : 1;
            const pushDirY = dy > 0 ? -1 : 1;

            targetX += pushDirX * smoothForce * 36 * speedBoost;
            targetY += (dy / (dist || 1)) * smoothForce * 22 * speedBoost;
            targetScaleX = 1 + smoothForce * 0.22;
            targetScaleY = 1 - smoothForce * 0.12;
            targetRotateZ = (dx / influenceRadius) * smoothForce * -14;
            targetSkewX = (dx / influenceRadius) * smoothForce * -16;

            // Lime-green ghost layer lags behind on push direction
            targetLimeOpacity = smoothForce * 0.85;
            targetLimeX = targetX * 1.5 + (dx > 0 ? -8 : 8);
            targetLimeY = targetY * 1.35;

            // Crimson red ghost counter-displacement
            targetRedOpacity = smoothForce * 0.65;
            targetRedX = -targetX * 1.2 + (dx > 0 ? 6 : -6);
            targetRedY = -targetY * 1.2;
          }
        }

        const curr = currentStatesRef.current[index];
        if (curr) {
          // Smooth Spring Damping Interpolation
          curr.x += (targetX - curr.x) * 0.15;
          curr.y += (targetY - curr.y) * 0.15;
          curr.scaleX += (targetScaleX - curr.scaleX) * 0.15;
          curr.scaleY += (targetScaleY - curr.scaleY) * 0.15;
          curr.rotateZ += (targetRotateZ - curr.rotateZ) * 0.14;
          curr.skewX += (targetSkewX - curr.skewX) * 0.15;

          curr.limeOpacity += (targetLimeOpacity - curr.limeOpacity) * 0.18;
          curr.limeX += (targetLimeX - curr.limeX) * 0.16;
          curr.limeY += (targetLimeY - curr.limeY) * 0.16;

          curr.redOpacity += (targetRedOpacity - curr.redOpacity) * 0.18;
          curr.redX += (targetRedX - curr.redX) * 0.16;
          curr.redY += (targetRedY - curr.redY) * 0.16;

          el.style.transform = `translate3d(${curr.x.toFixed(2)}px, ${curr.y.toFixed(2)}px, 0px) scale(${curr.scaleX.toFixed(3)}, ${curr.scaleY.toFixed(3)}) rotate(${curr.rotateZ.toFixed(2)}deg) skewX(${curr.skewX.toFixed(2)}deg)`;

          const limeGhost = el.querySelector('.lime-ghost') as HTMLElement;
          if (limeGhost) {
            limeGhost.style.transform = `translate3d(${curr.limeX.toFixed(2)}px, ${curr.limeY.toFixed(2)}px, 0px)`;
            limeGhost.style.opacity = `${curr.limeOpacity.toFixed(3)}`;
          }

          const redGhost = el.querySelector('.red-ghost') as HTMLElement;
          if (redGhost) {
            redGhost.style.transform = `translate3d(${curr.redX.toFixed(2)}px, ${curr.redY.toFixed(2)}px, 0px)`;
            redGhost.style.opacity = `${curr.redOpacity.toFixed(3)}`;
          }
        }
      });

      animationFrameId = requestAnimationFrame(updatePhysics);
    };

    animationFrameId = requestAnimationFrame(updatePhysics);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <footer
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full bg-[#0b0b0b] text-[#f5f5f5] pt-20 sm:pt-28 pb-8 overflow-hidden select-none border-t border-white/10 z-30"
    >
      {/* Ambient Radial Vignette */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40 z-0"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 30%, rgba(184, 255, 0, 0.05) 0%, transparent 80%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 space-y-16 sm:space-y-24 relative z-10">
        {/* 1. TOP: Monumental Kinetic Interactive Wordmark: JOHN KURIAN */}
        <div className="w-full flex items-center justify-center text-center overflow-visible pt-4 sm:pt-6">
          <motion.div
            style={{
              y: wordmarkParallaxY,
              scale: wordmarkScale,
            }}
            initial={{ opacity: 0, y: 60, rotateX: 18 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="w-full flex items-center justify-center gap-3 sm:gap-6 md:gap-8 lg:gap-10 font-['Bebas_Neue','Hanken_Grotesk',sans-serif] font-black uppercase text-[#EAEAEA] tracking-[-0.02em] leading-[0.92] select-none text-[13vw] sm:text-[13.5vw] lg:text-[14vw] whitespace-nowrap overflow-visible drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
            aria-label="John Kurian"
          >
            {/* FIRST NAME: JOHN */}
            <div className="flex items-center overflow-visible">
              {FIRST_NAME.map((char, index) => {
                const globalIndex = index;
                const isHovered = hoveredLetter === globalIndex;
                return (
                  <span
                    key={`first-${index}`}
                    ref={(el) => {
                      letterRefs.current[globalIndex] = el;
                    }}
                    onMouseEnter={() => setHoveredLetter(globalIndex)}
                    onMouseLeave={() => setHoveredLetter(null)}
                    className="relative inline-block cursor-pointer transform-gpu transition-none will-change-transform py-2 px-0.5"
                  >
                    {/* Layer 1: Crimson Red Refraction Ghost */}
                    <span
                      aria-hidden="true"
                      className="red-ghost absolute inset-0 pointer-events-none text-[#FF1F1F] select-none opacity-0 will-change-transform"
                      style={{
                        textShadow: '0 0 24px rgba(255, 31, 31, 0.65)',
                      }}
                    >
                      {char}
                    </span>

                    {/* Layer 2: Lime-Green Displacement Ghost Layer */}
                    <span
                      aria-hidden="true"
                      className="lime-ghost absolute inset-0 pointer-events-none text-[#B8FF00] select-none opacity-0 will-change-transform"
                      style={{
                        textShadow: '0 0 32px rgba(184, 255, 0, 0.75)',
                      }}
                    >
                      {char}
                    </span>

                    {/* Main Character */}
                    <span
                      className={`relative z-10 transition-colors duration-150 ${
                        isHovered ? 'text-white' : 'text-[#EAEAEA]'
                      }`}
                    >
                      {char}
                    </span>
                  </span>
                );
              })}
            </div>

            {/* LAST NAME: KURIAN */}
            <div className="flex items-center overflow-visible">
              {LAST_NAME.map((char, index) => {
                const globalIndex = FIRST_NAME.length + index;
                const isHovered = hoveredLetter === globalIndex;
                return (
                  <span
                    key={`last-${index}`}
                    ref={(el) => {
                      letterRefs.current[globalIndex] = el;
                    }}
                    onMouseEnter={() => setHoveredLetter(globalIndex)}
                    onMouseLeave={() => setHoveredLetter(null)}
                    className="relative inline-block cursor-pointer transform-gpu transition-none will-change-transform py-2 px-0.5"
                  >
                    {/* Layer 1: Crimson Red Refraction Ghost */}
                    <span
                      aria-hidden="true"
                      className="red-ghost absolute inset-0 pointer-events-none text-[#FF1F1F] select-none opacity-0 will-change-transform"
                      style={{
                        textShadow: '0 0 24px rgba(255, 31, 31, 0.65)',
                      }}
                    >
                      {char}
                    </span>

                    {/* Layer 2: Lime-Green Displacement Ghost Layer */}
                    <span
                      aria-hidden="true"
                      className="lime-ghost absolute inset-0 pointer-events-none text-[#B8FF00] select-none opacity-0 will-change-transform"
                      style={{
                        textShadow: '0 0 32px rgba(184, 255, 0, 0.75)',
                      }}
                    >
                      {char}
                    </span>

                    {/* Main Character */}
                    <span
                      className={`relative z-10 transition-colors duration-150 ${
                        isHovered ? 'text-white' : 'text-[#EAEAEA]'
                      }`}
                    >
                      {char}
                    </span>
                  </span>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* 2. BOTTOM DETAILS: 4 Spacious Information Columns */}
        <div className="pt-8 sm:pt-12 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-10 font-mono text-xs">
          {/* COLUMN 1 — MENU */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4"
          >
            <span className="text-[#666666] tracking-widest uppercase block font-bold">
              MENU/
            </span>
            <ul className="space-y-2.5 tracking-wider text-[#aaaaaa]">
              {[
                { label: '[ PROJECTS ]', href: '#projects' },
                { label: '[ SPECIMENS ]', href: '#gallery' },
                { label: '[ INDEX & SKILLS ]', href: '#about-experience' },
                { label: '[ LEADERSHIP ]', href: '#leadership' },
                { label: '[ CONTACT ]', href: '#contact' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="hover:text-white hover:text-[#B8FF00] transition-colors inline-block"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* COLUMN 2 — BASE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            <span className="text-[#666666] tracking-widest uppercase block font-bold">
              BASE/
            </span>
            <p className="text-[#aaaaaa] leading-relaxed tracking-wider font-light">
              Kothamangalam, Kerala
              <br />
              India.
              <br />
              <span className="text-[10px] text-[#555555] mt-2 block">
                09°58&apos;N 76°17&apos;E
              </span>
            </p>
          </motion.div>

          {/* COLUMN 3 — CONTACT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-4"
          >
            <span className="text-[#666666] tracking-widest uppercase block font-bold">
              CONTACT/
            </span>
            <div className="space-y-2">
              <a
                href={`mailto:${DESIGNER_DATA.email}`}
                className="text-[#f5f5f5] hover:text-[#B8FF00] tracking-wider transition-colors block font-semibold"
              >
                {DESIGNER_DATA.email}
              </a>
              <p className="text-[#888888] leading-relaxed text-[11px] font-['SF_Pro_Text','Inter',sans-serif] pt-1">
                Available for selected
                <br />
                creative + technology projects.
              </p>
            </div>
          </motion.div>

          {/* COLUMN 4 — SOCIALS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-4"
          >
            <span className="text-[#666666] tracking-widest uppercase block font-bold">
              SOCIALS/
            </span>
            <ul className="space-y-2.5 tracking-wider text-[#aaaaaa]">
              <li>
                <a
                  href={DESIGNER_DATA.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#B8FF00] transition-colors inline-block"
                >
                  [ GITHUB ]
                </a>
              </li>
              <li>
                <a
                  href={DESIGNER_DATA.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#B8FF00] transition-colors inline-block"
                >
                  [ LINKEDIN ]
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#B8FF00] transition-colors inline-block"
                >
                  [ INSTAGRAM ]
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* 3. VERY BOTTOM: Copyright & Privacy/Support Metadata */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-[#666666] tracking-widest uppercase">
          {/* Bottom Left */}
          <div className="flex items-center gap-6">
            <a
              href="#privacy"
              className="hover:text-[#aaaaaa] transition-colors"
            >
              PRIVACY
            </a>
            <a
              href="#support"
              className="hover:text-[#aaaaaa] transition-colors"
            >
              SUPPORT
            </a>
          </div>

          {/* Bottom Right */}
          <div className="text-center sm:text-right">
            <span>© 2026 JOHN KURIAN. ALL RIGHTS RESERVED.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default ClosingEditorialSection;
