'use client';

import { useState } from 'react';
import { Sliders, Sparkles, Check, Grid, Sun, Shield } from 'lucide-react';

interface DesignCustomizerProps {
  currentTheme: string;
  onSelectTheme: (theme: string) => void;
}

export function DesignCustomizer({ currentTheme, onSelectTheme }: DesignCustomizerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [gridEnabled, setGridEnabled] = useState(true);

  const themeOptions = [
    { id: 'theme-cyan', label: 'Electric Cyan', hex: '#38BDF8', desc: 'Modern Cyber UI' },
    { id: 'theme-violet', label: 'Royal Violet', hex: '#C084FC', desc: 'Creative Deep Gradient' },
    { id: 'theme-amber', label: 'Kinetic Amber', hex: '#F59E0B', desc: 'High Contrast Tactical' },
    { id: 'theme-emerald', label: 'Bio Emerald', hex: '#10B981', desc: 'Minimalist Signal Green' },
  ];

  const handleToggleGrid = () => {
    setGridEnabled(!gridEnabled);
    if (gridEnabled) {
      document.body.classList.remove('bg-grid-canvas');
    } else {
      document.body.classList.add('bg-grid-canvas');
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Floating Toggle Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-4 py-3 rounded-full glass-panel border border-[var(--accent-primary)] text-white font-mono text-xs shadow-[0_0_20px_var(--accent-glow)] hover:scale-105 transition-transform"
        title="Customize Design System Theme"
      >
        <Sliders className="w-4 h-4 text-[var(--accent-primary)]" />
        <span className="hidden sm:inline font-semibold">Live System Tweaks</span>
      </button>

      {/* Floating Control Panel Drawer */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-80 sm:w-96 rounded-3xl glass-card p-6 bg-[#090A0E]/95 backdrop-blur-2xl border border-white/15 shadow-2xl space-y-6 animate-fadeIn">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[var(--accent-primary)]" />
              <h3 className="font-bold text-sm text-white font-['Space_Grotesk'] uppercase tracking-wider">
                DESIGN SYSTEM ENGINE
              </h3>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-xs font-mono text-gray-400 hover:text-white"
            >
              [ ✕ ]
            </button>
          </div>

          {/* Color Palette Accents Picker */}
          <div className="space-y-3">
            <label className="text-xs font-mono text-gray-400 block uppercase tracking-wider">
              1. ACCENT COLOR TOKENS
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {themeOptions.map((t) => (
                <button
                  key={t.id}
                  onClick={() => onSelectTheme(t.id)}
                  className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                    currentTheme === t.id
                      ? 'border-[var(--accent-primary)] bg-white/10 shadow-[0_0_15px_var(--accent-glow)]'
                      : 'border-white/10 bg-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="w-3.5 h-3.5 rounded-full inline-block"
                      style={{ backgroundColor: t.hex }}
                    />
                    {currentTheme === t.id && <Check className="w-3.5 h-3.5 text-white" />}
                  </div>
                  <div className="mt-2">
                    <span className="text-xs font-bold text-white block">{t.label}</span>
                    <span className="text-[9px] font-mono text-gray-400 block">{t.desc}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Grid Canvas Overlay Toggle */}
          <div className="space-y-3 pt-2 border-t border-white/10">
            <label className="text-xs font-mono text-gray-400 block uppercase tracking-wider">
              2. VIEWPORT CANVAS GRID
            </label>
            <button
              onClick={handleToggleGrid}
              className="w-full p-3 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 flex items-center justify-between text-xs text-white"
            >
              <div className="flex items-center gap-2">
                <Grid className="w-4 h-4 text-[var(--accent-primary)]" />
                <span>Background Alignment Grid</span>
              </div>
              <span className="font-mono text-[10px] uppercase font-bold text-[var(--accent-primary)]">
                {gridEnabled ? 'ON' : 'OFF'}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
