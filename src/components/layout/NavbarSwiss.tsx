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
  trailEnabled?: boolean;
  onToggleTrail?: () => void;
}

export function NavbarSwiss({
  onOpenResume,
  variant = 'circle',
  start = 'center',
  blur = true,
  trailEnabled = true,
  onToggleTrail,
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
    { label: 'Leadership', href: '#leadership' },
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
          className="flex items-center gap-2.5 group shrink-0"
        >
          <motion.div
            animate={{ scale: isScrolled ? 0.92 : 1.0 }}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[var(--text-primary)] text-[var(--surface)] font-mono font-bold flex items-center justify-center text-xs sm:text-[13px] hover:opacity-85 transition-opacity shadow-md shrink-0"
          >
            JK
          </motion.div>

          <AnimatePresence>
            {!isScrolled && (
              <motion.div
                key="brand-full-text"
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

        {/* Right: Controls (Code Trail Toggle + Theme Toggle + Contained Resume Button) */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Top Code Cursor Trail Toggle Button */}
          {onToggleTrail && (
            <button
              type="button"
              onClick={onToggleTrail}
              aria-pressed={trailEnabled}
              aria-label="Toggle code cursor trail"
              className="hidden sm:flex items-center gap-1.5 px-3 h-8 sm:h-9 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-container)] hover:border-[var(--text-primary)] text-[10.5px] font-mono tracking-wider text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all cursor-pointer shadow-sm"
            >
              <span className="font-bold text-[10px]">TRAIL</span>
              <span
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  trailEnabled
                    ? 'bg-[#FF1F1F] shadow-[0_0_8px_rgba(255,31,31,0.85)]'
                    : 'border border-[var(--text-muted)] bg-transparent'
                }`}
              />
              <span className="font-semibold text-[10px]">{trailEnabled ? 'ON' : 'OFF'}</span>
            </button>
          )}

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

      {/* Mobile Dynamic Island Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            className="pointer-events-auto fixed top-20 left-4 right-4 max-w-sm mx-auto glass-chromatic rounded-3xl p-5 space-y-4 shadow-2xl z-50 border border-[var(--border-hairline)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3 text-xs font-semibold text-[var(--text-primary)]">
              <span>Navigation</span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10 text-[var(--text-primary)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex flex-col space-y-2 text-sm font-medium">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 border-b border-[var(--border-hairline)] text-[var(--text-primary)] hover:text-[#FF1F1F] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full swiss-button py-3 text-xs flex items-center justify-center gap-2 rounded-full cursor-pointer shadow-lg font-mono font-bold"
            >
              <FileText className="w-4 h-4" />
              <span>VIEW CURRICULUM VITAE</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default NavbarSwiss;
