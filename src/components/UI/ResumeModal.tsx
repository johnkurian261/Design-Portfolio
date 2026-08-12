'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer, GraduationCap, Code, Palette, Bot } from 'lucide-react';
import { DESIGNER_DATA } from '@/data/designerData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
        />

        {/* Resume Sheet Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 250 }}
          className="relative w-full max-w-4xl rounded-3xl p-6 sm:p-10 bg-[var(--surface-container)] text-[var(--text-primary)] z-10 my-8 shadow-2xl max-h-[92vh] overflow-y-auto space-y-8 border border-[var(--border-hairline)] transition-colors duration-300"
        >
          {/* Top Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[var(--border-hairline)] font-mono text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--text-primary)]" />
              <span className="font-bold text-[var(--text-primary)] uppercase tracking-wider">
                CURRICULUM VITAE // PROFILE
              </span>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="/resume.pdf"
                download="John_Kurian_Resume.pdf"
                className="swiss-button px-4 py-2 text-xs flex items-center gap-1.5 rounded-full shadow-md"
              >
                <Download className="w-3.5 h-3.5" />
                <span>DOWNLOAD PDF</span>
              </a>

              <button
                onClick={handlePrint}
                className="swiss-button-outline px-4 py-2 text-xs flex items-center gap-1.5 cursor-pointer rounded-full"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>PRINT</span>
              </button>

              <button
                onClick={onClose}
                className="p-2 rounded-full border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--surface)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Resume Header */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl sm:text-5xl font-extrabold font-['SF_Pro_Display','Inter',sans-serif] text-[var(--text-primary)] tracking-tight uppercase">
                  {DESIGNER_DATA.name}
                </h2>
                <p className="text-sm font-mono text-[var(--text-secondary)] font-bold pt-1">
                  {DESIGNER_DATA.roleTitle}
                </p>
              </div>

              <div className="font-mono text-xs text-[var(--text-muted)] space-y-1 sm:text-right">
                <p>{DESIGNER_DATA.email}</p>
                <p>{DESIGNER_DATA.location}</p>
              </div>
            </div>

            <p className="text-sm text-[var(--text-secondary)] font-['SF_Pro_Text','Inter',sans-serif] leading-relaxed pt-2 border-t border-[var(--border-hairline)]">
              {DESIGNER_DATA.about.intro}
            </p>
          </div>

          {/* Education */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-[var(--border-hairline)] font-mono text-xs text-[var(--text-primary)] font-bold uppercase">
              <GraduationCap className="w-4 h-4" />
              <span>01 // EDUCATION</span>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--surface-container-high)] border border-[var(--border-hairline)] space-y-1">
              <span className="text-[10px] font-mono text-[var(--text-muted)] block">Fourth-Year Student</span>
              <h4 className="font-bold text-[var(--text-primary)] font-['SF_Pro_Display','Inter',sans-serif] text-base">
                B.Tech in Data Science
              </h4>
              <p className="text-xs text-[var(--text-muted)] pt-1">
                Focus on technology, creativity, design, and artificial intelligence.
              </p>
            </div>
          </div>

          {/* Core Skills & Tools */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-[var(--border-hairline)] font-mono text-xs text-[var(--text-primary)] font-bold uppercase">
              <Code className="w-4 h-4" />
              <span>02 // SKILLS & TOOLS</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
              <div className="p-4 rounded-2xl bg-[var(--surface-container-high)] border border-[var(--border-hairline)] space-y-2">
                <span className="text-[10px] text-[var(--text-primary)] font-bold uppercase block">PROGRAMMING</span>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  Python, Java, HTML, CSS, C.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[var(--surface-container-high)] border border-[var(--border-hairline)] space-y-2">
                <span className="text-[10px] text-[var(--text-primary)] font-bold uppercase block">DESIGN & MEDIA</span>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  Photoshop, Illustrator, Premiere Pro, Canva, Blender, DaVinci Resolve, Framer.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[var(--surface-container-high)] border border-[var(--border-hairline)] space-y-2">
                <span className="text-[10px] text-[var(--text-primary)] font-bold uppercase block">AI & PROMPTING</span>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  ChatGPT, Claude, Antigravity, Odyssey AI, Stable Diffusion, Local Models.
                </p>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-[var(--border-hairline)] font-mono text-xs text-[var(--text-primary)] font-bold uppercase">
              <Palette className="w-4 h-4" />
              <span>03 // EXPERIENCE & ACTIVITIES</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className="p-4 rounded-2xl bg-[var(--surface-container-high)] border border-[var(--border-hairline)] space-y-1">
                <span className="text-[10px] text-[var(--text-muted)] block">College (3rd Year)</span>
                <h5 className="font-bold text-[var(--text-primary)]">Telei Design Head</h5>
                <p className="text-[var(--text-secondary)]">Joined college design team and designed the official Telei logo in Illustrator.</p>
              </div>

              <div className="p-4 rounded-2xl bg-[var(--surface-container-high)] border border-[var(--border-hairline)] space-y-1">
                <span className="text-[10px] text-[var(--text-muted)] block">School Years</span>
                <h5 className="font-bold text-[var(--text-primary)]">Creative Contributor</h5>
                <p className="text-[var(--text-secondary)]">Actively participated in video editing and poster making.</p>
              </div>
            </div>
          </div>

          {/* Footer Action */}
          <div className="pt-6 border-t border-[var(--border-hairline)] flex justify-end">
            <button
              onClick={onClose}
              className="swiss-button px-6 py-2.5 text-xs rounded-full cursor-pointer shadow-md"
            >
              CLOSE CURRICULUM VITAE [ESC]
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export default ResumeModal;
