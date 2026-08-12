'use client';

import { motion } from 'framer-motion';
import { useCustomCursor } from '@/hooks/useCustomCursor';
import { useEffect, useState } from 'react';

export function CustomCursor() {
  const { position, isHovered, isClicking } = useCustomCursor();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden hidden md:block">
      {/* Outer ambient glow ring */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 rounded-full border border-[#4F8CFF]/40 bg-[#4F8CFF]/10 backdrop-blur-[2px]"
        animate={{
          x: position.x - 20,
          y: position.y - 20,
          scale: isHovered ? 1.8 : isClicking ? 0.8 : 1,
          borderColor: isHovered ? 'rgba(79, 140, 255, 0.9)' : 'rgba(79, 140, 255, 0.4)',
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 250, mass: 0.5 }}
      />
      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#4F8CFF] shadow-[0_0_12px_#4F8CFF]"
        animate={{
          x: position.x - 4,
          y: position.y - 4,
          scale: isHovered ? 0 : isClicking ? 1.5 : 1,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 400 }}
      />
    </div>
  );
}
