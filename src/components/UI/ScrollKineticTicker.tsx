'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useVelocity, useAnimationFrame, useMotionValue, wrap } from 'framer-motion';

interface ScrollKineticTickerProps {
  items?: string[];
  baseVelocity?: number;
  direction?: 1 | -1;
  className?: string;
}

const DEFAULT_ITEMS = [
  'SYSTEMIC UI/UX ARCHITECTURE',
  '•',
  'TAKSHAK \'25 DESIGN HEAD',
  '•',
  'CREATIVE TECHNOLOGIST',
  '•',
  'SWISS EDITORIAL SYSTEMS',
  '•',
  'DATA × DESIGN × CODE',
  '•',
  'ESP32 EMBEDDED TELEMETRY',
  '•',
  'THEYYAM VECTOR MONOLITH',
  '•',
];

export function ScrollKineticTicker({
  items = DEFAULT_ITEMS,
  baseVelocity = 1.2,
  direction = 1,
  className = '',
}: ScrollKineticTickerProps) {
  const baseX = useMotionValue(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], {
    clamp: false,
  });

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    let moveBy = direction * baseVelocity * (delta / 1000) * 15;

    const currentVelocity = velocityFactor.get();
    if (currentVelocity) {
      moveBy += direction * moveBy * Math.abs(currentVelocity);
    }

    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div
      ref={containerRef}
      className={`w-full overflow-hidden border-y border-[var(--border-hairline)] bg-[var(--surface-container)]/40 backdrop-blur-md py-4 select-none ${className}`}
    >
      <motion.div
        style={{ x }}
        className="flex whitespace-nowrap gap-8 font-mono text-xs sm:text-sm font-bold tracking-[0.25em] text-[var(--text-secondary)] uppercase"
      >
        {/* Repeating segments for seamless infinite scroll */}
        {[...items, ...items, ...items, ...items].map((text, idx) => (
          <span
            key={idx}
            className={
              text === '•'
                ? 'text-[var(--text-muted)] opacity-40 font-normal px-2'
                : 'hover:text-[var(--text-primary)] transition-colors'
            }
          >
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default ScrollKineticTicker;
