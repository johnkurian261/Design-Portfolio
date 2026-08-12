'use client';

import { DESIGNER_DATA } from '@/data/designerData';

export function FooterDesigner() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-bento)] py-10 bg-[var(--bg-canvas)] font-['Plus_Jakarta_Sans']">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[var(--text-apple-sub)]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-[var(--card-bento)] border border-[var(--border-bento)] flex items-center justify-center text-[var(--accent-primary)] font-bold">
            {DESIGNER_DATA.handle}
          </div>
          <span>Designed &amp; Engineered by {DESIGNER_DATA.name}</span>
        </div>

        <div className="flex items-center gap-6 text-[11px]">
          <span className="flex items-center gap-1.5 text-[#30D158]">
            <span className="w-2 h-2 rounded-full bg-[#30D158] animate-ping" />
            {DESIGNER_DATA.status}
          </span>
          <span>© {currentYear} ALL RIGHTS RESERVED</span>
        </div>
      </div>
    </footer>
  );
}
