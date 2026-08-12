'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X, FileText, ArrowUpRight } from 'lucide-react';
import { ThemeToggleButton, AnimationVariant, AnimationStart } from '@/components/UI/Skiper26';

interface NavbarSwissProps {
  onOpenResume: () => void;
  variant?: AnimationVariant;
  start?: AnimationStart;
  blur?: boolean;
}

export function NavbarSwiss({
  onOpenResume,
  variant = 'circle',
  start = 'center',
  blur = true,
}: NavbarSwissProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Framer Motion useScroll hook
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 25);
  });

  const navLinks = [
    { label: 'Projects', href: '#projects' },
    { label: 'Specimens', href: '#gallery' },
    { label: 'About & Skills', href: '#about-experience' },
    { label: 'Experience', href: '#leadership' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none px-3 sm:px-5 pt-[max(12px,env(safe-area-inset-top))] pb-3.5 sm:pb-5">
      {/* Prominent, Beautifully Centered Dynamic Island Capsule */}
      <motion.div
        layout
        initial={false}
        animate={{
          scale: isScrolled ? 0.94 : 1.0,
          y: isScrolled ? 3 : 0,
          paddingLeft: isScrolled ? '16px' : '26px',
          paddingRight: isScrolled ? '16px' : '26px',
          paddingTop: isScrolled ? '7px' : '11px',
          paddingBottom: isScrolled ? '7px' : '11px',
          gap: isScrolled ? '16px' : '30px',
        }}
        transition={{
          type: 'spring',
          stiffness: 360,
          damping: 28,
        }}
        className="pointer-events-auto w-auto max-w-fit mx-auto rounded-full border border-[var(--border-hairline)] bg-[var(--glass-bg)] backdrop-blur-3xl flex items-center justify-between shadow-2xl relative select-none font-['Inter'] transition-colors duration-300"
      >
        {/* Left: Brand Identity (JK Avatar + John Kurian) */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 sm:gap-3 group shrink-0"
        >
          <div className="w-8 h-8 rounded-full bg-[var(--text-primary)] text-[var(--surface)] flex items-center justify-center font-bold text-xs shadow-md transition-transform group-hover:scale-105">
            JK
          </div>
          <AnimatePresence>
            {!isScrolled && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className="hidden sm:flex flex-col overflow-hidden whitespace-nowrap"
              >
                <span className="font-bold text-[13px] sm:text-sm tracking-tight text-[var(--text-primary)] transition-colors">
                  John Kurian
                </span>
                <span className="font-mono text-[9.5px] text-[var(--text-muted)] tracking-wider uppercase">
                  Data Science & Design
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </a>

        {/* Center: Navigation Links (Larger, High-Legibility Typography) */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-7 text-[13px] sm:text-sm text-[var(--text-secondary)] font-medium shrink-0">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[var(--text-primary)] tracking-normal transition-colors whitespace-nowrap hover:opacity-100 opacity-80"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Controls (Theme Toggle + Contained Resume Button) */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Theme Toggle Button */}
          <ThemeToggleButton
            className="rounded-full h-8 sm:h-9 px-3 text-xs shrink-0"
            variant={variant}
            start={start}
            blur={blur}
          />

          {/* Cleanly Contained Resume Button */}
          <button
            onClick={onOpenResume}
            className="swiss-button font-mono font-bold px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs flex items-center gap-1.5 rounded-full cursor-pointer shrink-0 shadow-md h-8 sm:h-9"
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="inline">CV</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 md:hidden rounded-full border border-[var(--border-hairline)] bg-[var(--surface-container)] text-[var(--text-primary)] shrink-0"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </motion.div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto absolute top-20 left-4 right-4 p-5 rounded-3xl border border-[var(--border-hairline)] bg-[var(--glass-bg)] backdrop-blur-3xl md:hidden z-50 shadow-2xl flex flex-col gap-3 font-mono text-sm"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-4 rounded-xl hover:bg-[var(--surface-container)] text-[var(--text-primary)] transition-colors flex items-center justify-between"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default NavbarSwiss;
