'use client';

import { Github, Linkedin, Instagram, Mail, ArrowUp } from 'lucide-react';
import { aboutData } from '@/data/about';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#0A0A0C] border-t border-white/10 pt-16 pb-12 overflow-hidden text-gray-400">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-[#4F8CFF]/5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/5">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2 font-display text-xl font-bold text-white">
              <span className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#4F8CFF] to-blue-400 flex items-center justify-center text-white text-xs font-black">
                AV
              </span>
              <span>{aboutData.name}</span>
            </div>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              Award-winning visual design & creative engineering. Crafting digital products that combine spatial aesthetics, high performance, and human emotion.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-full bg-white/5 hover:bg-[#4F8CFF]/20 text-gray-300 hover:text-[#4F8CFF] border border-white/10 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-full bg-white/5 hover:bg-[#4F8CFF]/20 text-gray-300 hover:text-[#4F8CFF] border border-white/10 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="p-2.5 rounded-full bg-white/5 hover:bg-[#4F8CFF]/20 text-gray-300 hover:text-[#4F8CFF] border border-white/10 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="mailto:contact@alexvance.design"
                aria-label="Email Contact"
                className="p-2.5 rounded-full bg-white/5 hover:bg-[#4F8CFF]/20 text-gray-300 hover:text-[#4F8CFF] border border-white/10 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#hero" className="hover:text-[#4F8CFF] transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-[#4F8CFF] transition-colors">About & Bio</a></li>
              <li><a href="#skills" className="hover:text-[#4F8CFF] transition-colors">Skills & Stack</a></li>
              <li><a href="#projects" className="hover:text-[#4F8CFF] transition-colors">Featured Projects</a></li>
              <li><a href="#gallery" className="hover:text-[#4F8CFF] transition-colors">Pinterest Gallery</a></li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white">Get in Touch</h4>
            <p className="text-sm text-gray-400">Open for internships, freelance projects, & full-time roles worldwide.</p>
            <a
              href="mailto:contact@alexvance.design"
              className="inline-block text-sm font-medium text-[#4F8CFF] hover:underline"
            >
              alex.vance@design.io
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Alex Vance. All Rights Reserved. Crafted with Next.js & Framer Motion.</p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10 transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#4F8CFF]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
