'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface CodeCursorTrailProps {
  enabled?: boolean;
  items?: string[];
  maxItems?: number;
  distance?: number;
  duration?: number;
}

const DEFAULT_TRAIL_ITEMS = [
  '{ }',
  '< />',
  '[ ]',
  '( )',
  '=>',
  '//',
  '/* */',
  '#',
  '∞',
  'λ',
  'π',
  '∑',
  '∫',
  '√',
  '≈',
  '≠',
  '≤',
  '≥',
  '∈',
  '∀',
  '∃',
  '&&',
  '||',
  '!=',
  '==',
  '===',
  '!==',
  '++',
  '--',
  '**',
  '??',
  '?.',
  '->',
  '<-',
  '~',
  '^',
  '%',
  '&',
  '|',
  '01',
  '10',
  '00',
  '::',
  ';',
  ':',
  '!',
  '?',
  '$',
  '@',
  '*',
];

interface TrailElement {
  id: string;
  text: string;
  x: number;
  y: number;
  rotation: number;
  variant: 'primary' | 'muted' | 'accent' | 'boxed';
}

export function CodeCursorTrail({
  enabled = true,
  items = DEFAULT_TRAIL_ITEMS,
  maxItems = 10,
  distance = 35,
  duration = 1200,
}: CodeCursorTrailProps) {
  const [trail, setTrail] = useState<TrailElement[]>([]);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const counterRef = useRef(0);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check touch devices
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);

    // Check reduced motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleMotionChange);
    return () => mediaQuery.removeEventListener('change', handleMotionChange);
  }, []);

  const addTrailElement = useCallback(
    (clientX: number, clientY: number) => {
      counterRef.current += 1;
      const id = `trail-${counterRef.current}-${Date.now()}`;
      const randomText = items[Math.floor(Math.random() * items.length)];
      const rotation = (Math.random() - 0.5) * 10; // -5deg to +5deg

      // Random style variant:
      // ~12% accent red, ~25% muted, ~20% boxed, ~43% primary
      const randVal = Math.random();
      let variant: 'primary' | 'muted' | 'accent' | 'boxed' = 'primary';
      if (randVal < 0.12) {
        variant = 'accent';
      } else if (randVal < 0.35) {
        variant = 'muted';
      } else if (randVal < 0.55) {
        variant = 'boxed';
      }

      const newElement: TrailElement = {
        id,
        text: randomText,
        x: clientX,
        y: clientY,
        rotation,
        variant,
      };

      setTrail((prev) => {
        const next = [...prev, newElement];
        if (next.length > maxItems) {
          return next.slice(next.length - maxItems);
        }
        return next;
      });

      // Auto-remove element after duration
      setTimeout(() => {
        setTrail((prev) => prev.filter((el) => el.id !== id));
      }, duration);
    },
    [items, maxItems, duration]
  );

  useEffect(() => {
    if (!enabled || isTouchDevice || prefersReducedMotion) {
      setTrail([]);
      lastPosRef.current = null;
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      const currentX = e.clientX;
      const currentY = e.clientY;

      if (!lastPosRef.current) {
        lastPosRef.current = { x: currentX, y: currentY };
        addTrailElement(currentX, currentY);
        return;
      }

      const dx = currentX - lastPosRef.current.x;
      const dy = currentY - lastPosRef.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist >= distance) {
        lastPosRef.current = { x: currentX, y: currentY };
        addTrailElement(currentX, currentY);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [enabled, isTouchDevice, prefersReducedMotion, distance, addTrailElement]);

  if (!enabled || isTouchDevice || prefersReducedMotion) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none select-none z-20 overflow-hidden"
      aria-hidden="true"
    >
      <AnimatePresence mode="popLayout">
        {trail.map((item) => {
          let styleClass =
            'text-[var(--text-primary)] font-mono text-[11px] font-bold tracking-wider';

          if (item.variant === 'accent') {
            styleClass =
              'text-[#FF1F1F] font-mono text-[11px] font-black tracking-widest drop-shadow-[0_0_12px_rgba(255,31,31,0.6)]';
          } else if (item.variant === 'muted') {
            styleClass =
              'text-[var(--text-muted)] font-mono text-[10px] font-medium tracking-normal';
          } else if (item.variant === 'boxed') {
            styleClass =
              'text-[var(--text-primary)] font-mono text-[10px] px-1.5 py-0.5 rounded border border-[var(--border-hairline)] bg-[var(--glass-bg)] backdrop-blur-md shadow-sm';
          }

          return (
            <motion.div
              key={item.id}
              initial={{
                opacity: 0,
                scale: 0.7,
                y: 8,
                rotate: item.rotation,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                rotate: item.rotation,
              }}
              exit={{
                opacity: 0,
                scale: 0.6,
                y: -10,
                transition: { duration: 0.35, ease: 'easeOut' },
              }}
              transition={{
                duration: 0.25,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                position: 'fixed',
                left: item.x,
                top: item.y,
                transform: 'translate(-50%, -50%)',
              }}
              className={styleClass}
            >
              {item.text}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

export default CodeCursorTrail;
