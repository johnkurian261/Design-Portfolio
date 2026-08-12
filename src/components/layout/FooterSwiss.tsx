'use client';

import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { DESIGNER_DATA } from '@/data/designerData';

export function FooterSwiss() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--surface-container)] font-mono text-xs text-[var(--text-muted)] py-14 px-4 sm:px-6 lg:px-8 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Top Colophon Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--border-hairline)]">
          <div>
            <span className="font-bold text-[var(--text-primary)] tracking-widest text-sm">
              JOHN KURIAN // SWISS ARCHIVE
            </span>
            <p className="text-[10px] text-[var(--text-muted)] mt-0.5">
              VERSION 2.6.0 • PRODUCTION BUILD
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={DESIGNER_DATA.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 border border-[var(--border-hairline)] bg-[var(--surface)] hover:bg-[var(--text-primary)] hover:text-[var(--surface)] transition-colors rounded-full text-[var(--text-primary)] shadow-sm"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              className="p-2 border border-[var(--border-hairline)] bg-[var(--surface)] hover:bg-[var(--text-primary)] hover:text-[var(--surface)] transition-colors rounded-full cursor-pointer text-[var(--text-primary)] shadow-sm"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4-Column Index Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-2">
            <span className="text-[var(--text-primary)] font-bold uppercase tracking-wider block">
              01 // FOCUS & RIGOR
            </span>
            <p className="text-xs text-[var(--text-secondary)] font-['SF_Pro_Text','Inter',sans-serif] leading-relaxed">
              Combining technology, creativity, design, and artificial intelligence through practical side projects.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-[var(--text-primary)] font-bold uppercase tracking-wider block">
              02 // EXPERIMENTS & STACK
            </span>
            <ul className="space-y-1 text-[var(--text-secondary)]">
              <li>• Python, Java, HTML, CSS, C</li>
              <li>• Illustrator, Photoshop, Framer</li>
              <li>• Stable Diffusion & AI Tools</li>
              <li>• Antigravity Side Projects</li>
            </ul>
          </div>

          <div className="space-y-2">
            <span className="text-[var(--text-primary)] font-bold uppercase tracking-wider block">
              03 // DIRECT COORDINATES
            </span>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              {DESIGNER_DATA.email}
              <br />
              {DESIGNER_DATA.location}
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-[var(--text-primary)] font-bold uppercase tracking-wider block">
              04 // COLOPHON
            </span>
            <p className="text-xs text-[var(--text-secondary)] font-['SF_Pro_Text','Inter',sans-serif] leading-relaxed">
              Crafted with Next.js 14, React, Tailwind CSS, and Framer Motion.
            </p>
          </div>
        </div>

        {/* Bottom Rights Line */}
        <div className="pt-8 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px]">
          <span>© 2026 JOHN KURIAN. ALL RIGHTS RESERVED.</span>
          <span className="flex items-center gap-1">
            <span>ARCHITECTED WITH SWISS RIGOR</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-primary)]" />
          </span>
        </div>
      </div>
    </footer>
  );
}

export default FooterSwiss;
