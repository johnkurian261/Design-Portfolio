'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface CursorTrailToggleProps {
  enabled: boolean;
  onToggle: () => void;
}

export function CursorTrailToggle({ enabled, onToggle }: CursorTrailToggleProps) {
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  if (isTouchDevice) {
    return null;
  }

  return (
    <div className="fixed bottom-6 left-6 z-[100] select-none pointer-events-auto hidden md:block">
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={enabled}
        aria-label="Toggle code cursor trail"
        className="group relative flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--glass-bg)] hover:border-[var(--text-primary)] backdrop-blur-xl shadow-lg transition-all duration-300 font-mono text-[10px] tracking-wider uppercase text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer focus:outline-none focus:ring-1 focus:ring-[var(--text-primary)]"
      >
        <span className="font-bold text-[var(--text-primary)]">CODE TRAIL</span>

        {/* State Indicator */}
        <div className="flex items-center gap-1.5">
          <span
            className={`w-2 h-2 rounded-full transition-colors duration-300 ${
              enabled
                ? 'bg-[#FF1F1F] shadow-[0_0_8px_rgba(255,31,31,0.8)]'
                : 'border border-[var(--text-muted)] bg-transparent'
            }`}
          />
          <span
            className={`font-bold transition-colors duration-300 ${
              enabled ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'
            }`}
          >
            {enabled ? 'ON' : 'OFF'}
          </span>
        </div>
      </button>
    </div>
  );
}

export default CursorTrailToggle;
