'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ScrollRevealSectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  delay?: number;
  enableParallax?: boolean;
}

export function ScrollRevealSection({
  children,
  id,
  className = '',
  delay = 0,
  enableParallax = true,
}: ScrollRevealSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 0.5, 1], [30, 0, -30]);
  const subtleScale = useTransform(scrollYProgress, [0, 0.4, 0.7, 1], [0.97, 1, 1, 0.98]);

  return (
    <motion.section
      ref={sectionRef}
      id={id}
      style={{
        y: enableParallax ? parallaxY : 0,
        scale: enableParallax ? subtleScale : 1,
        transformPerspective: 1200,
      }}
      initial={{ opacity: 0, y: 45, rotateX: 2.5 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.12, margin: '-30px 0px -30px 0px' }}
      transition={{
        duration: 0.85,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`relative will-change-transform transform-gpu ${className}`}
    >
      {children}
    </motion.section>
  );
}

export default ScrollRevealSection;
