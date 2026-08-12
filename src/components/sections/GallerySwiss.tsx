'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HoverExpand_001, Skiper52Image } from '@/components/UI/Skiper52';

export function GallerySwiss() {
  return (
    <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8 border-b border-[var(--border-hairline)] relative">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--border-hairline)] pb-6">
          <div className="space-y-2 max-w-2xl">
            <span className="px-3.5 py-1 glass-pill font-bold">
              VISUAL SPECIMENS & DESIGN
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase font-['SF_Pro_Display','Inter',sans-serif] tracking-tight text-[var(--text-primary)]">
              CREATIVE SPECIMENS.
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] font-['SF_Pro_Text','Inter',sans-serif] font-light">
              Logo designs in Illustrator, AI animations with Stable Diffusion, video edits, and Framer layouts.
            </p>
          </div>

          <div className="font-mono text-xs text-[var(--text-muted)] space-y-1">
            <p className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--text-primary)]" />
              <span>EXPANDABLE ACCORDION INTERACTION</span>
            </p>
            <p>HOVER CARD TO EXPAND • CLICK FOR FULL SPECIMEN</p>
          </div>
        </div>

        {/* Skiper52 Expandable Accordion Component */}
        <HoverExpand_001 className="my-4" />
      </div>
    </section>
  );
}
