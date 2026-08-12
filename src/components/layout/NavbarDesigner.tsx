'use client';

import { useState, useEffect } from 'react';
import { Palette, Menu, X, ArrowUpRight, FileText, Sun, Moon } from 'lucide-react';
import { DESIGNER_DATA } from '@/data/designerData';

interface NavbarDesignerProps {
  currentTheme: string;
  onSelectTheme: (theme: string) => void;
  onOpenResume?: () => void;
  mode: 'dark' | 'light';
  onToggleMode: () => void;
}

export function NavbarDesigner({
  currentTheme,
  onSelectTheme,
  onOpenResume,
  mode,
  onToggleMode,
}: NavbarDesignerProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const themes = [
    { id: 'theme-cyan', label: 'Titanium Blue', color: mode === 'dark' ? '#2997FF' : '#0066CC' },
    { id: 'theme-violet', label: 'Purple', color: mode === 'dark' ? '#BF5AF2' : '#8E24AA' },
    { id: 'theme-amber', label: 'Amber', color: mode === 'dark' ? '#FF9F0A' : '#D97706' },
    { id: 'theme-emerald', label: 'Emerald Green', color: mode === 'dark' ? '#30D158' : '#059669' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3.5 bg-[var(--bg-canvas)]/85 backdrop-blur-3xl border-b border-[var(--border-bento)] shadow-xl'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between font-['Plus_Jakarta_Sans']">
        {/* Brand Logo & Identifier */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-full bg-[var(--card-bento)] border border-[var(--border-bento)] flex items-center justify-center text-[var(--text-apple-main)] font-mono font-bold text-xs group-hover:border-[var(--accent-primary)] transition-all shadow-sm">
            {DESIGNER_DATA.handle}
          </div>
          <div>
            <span className="font-semibold text-sm text-[var(--text-apple-main)] tracking-tight block">
              {DESIGNER_DATA.name}
            </span>
            <span className="text-[10px] font-mono text-[var(--text-apple-sub)] block tracking-widest uppercase">
              Designer &amp; Engineer
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-8 font-['Plus_Jakarta_Sans'] text-xs font-medium text-[var(--text-apple-sub)]">
          <a href="#work" className="hover:text-[var(--text-apple-main)] transition-colors">
            Projects
          </a>
          <a href="#gallery" className="hover:text-[var(--text-apple-main)] transition-colors">
            Artworks
          </a>
          <a href="#skills" className="hover:text-[var(--text-apple-main)] transition-colors">
            Toolkit
          </a>
          <a href="#playground" className="hover:text-[var(--text-apple-main)] transition-colors">
            Playground
          </a>
          <a href="#contact" className="hover:text-[var(--text-apple-main)] transition-colors">
            Contact
          </a>
        </nav>

        {/* Theme Mode Toggle, Accent Selector & Resume CTA */}
        <div className="hidden sm:flex items-center gap-3 text-xs">
          {/* Light / Dark Mode Toggle */}
          <button
            onClick={onToggleMode}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full apple-glass-pill text-xs font-semibold text-[var(--text-apple-main)] hover:border-[var(--border-bento-strong)] transition-all"
            title={`Switch to ${mode === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {mode === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[#FF9F0A]" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#5E5CE6]" />
                <span>Dark</span>
              </>
            )}
          </button>

          {onOpenResume && (
            <button
              onClick={onOpenResume}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full apple-glass-pill text-xs font-semibold text-[var(--text-apple-main)] hover:border-[var(--border-bento-strong)] transition-all"
            >
              <FileText className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              <span>Resume</span>
            </button>
          )}

          <div className="flex items-center gap-1.5 p-1 rounded-full apple-glass-pill">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => onSelectTheme(t.id)}
                className={`w-4 h-4 rounded-full transition-transform ${
                  currentTheme === t.id ? 'scale-125 ring-2 ring-[var(--text-apple-main)]' : 'opacity-60 hover:opacity-100'
                }`}
                style={{ backgroundColor: t.color }}
                title={`Accent: ${t.label}`}
              />
            ))}
          </div>

          <a
            href="mailto:johnkurian0823@gmail.com"
            className="flex items-center gap-1.5 px-4.5 py-2 rounded-full text-xs font-semibold bg-[var(--accent-primary)] text-white hover:opacity-90 transition-all shadow-sm"
          >
            <span>Contact</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-full bg-[var(--card-bento)] border border-[var(--border-bento)] text-[var(--text-apple-main)]"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[var(--bg-canvas)]/95 backdrop-blur-3xl border-b border-[var(--border-bento)] px-6 py-6 space-y-4 font-['Plus_Jakarta_Sans'] text-sm">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--border-bento)]">
            <button
              onClick={onToggleMode}
              className="flex items-center gap-2 px-4 py-2 rounded-full apple-glass-pill text-xs font-semibold text-[var(--text-apple-main)]"
            >
              {mode === 'dark' ? <Sun className="w-4 h-4 text-[#FF9F0A]" /> : <Moon className="w-4 h-4 text-[#5E5CE6]" />}
              <span>Switch to {mode === 'dark' ? 'Light' : 'Dark'} Mode</span>
            </button>
          </div>

          <a
            href="#work"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-[var(--text-apple-sub)] hover:text-[var(--text-apple-main)]"
          >
            Projects
          </a>
          <a
            href="#gallery"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-[var(--text-apple-sub)] hover:text-[var(--text-apple-main)]"
          >
            Artworks
          </a>
          <a
            href="#skills"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-[var(--text-apple-sub)] hover:text-[var(--text-apple-main)]"
          >
            Toolkit
          </a>
          <a
            href="#playground"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-[var(--text-apple-sub)] hover:text-[var(--text-apple-main)]"
          >
            Playground
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-[var(--text-apple-sub)] hover:text-[var(--text-apple-main)]"
          >
            Contact
          </a>
        </div>
      )}
    </header>
  );
}
