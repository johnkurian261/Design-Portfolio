'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, ArrowRight } from 'lucide-react';
import { DesignerProject } from '@/data/designerData';

interface CaseStudyModalProps {
  project: DesignerProject | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'design-system' | 'process'>('overview');

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto font-['Plus_Jakarta_Sans']">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-3xl cursor-pointer"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bento-card p-6 sm:p-10 bg-[var(--card-bento)] border border-[var(--border-bento-strong)] text-[var(--text-apple-main)] z-10 my-8 shadow-2xl max-h-[90vh] overflow-y-auto"
        >
          {/* Top Bar / Close Button */}
          <div className="sticky top-0 z-20 flex items-center justify-between pb-6 mb-6 border-b border-[var(--border-bento)] bg-[var(--card-bento)] backdrop-blur-md">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-[var(--accent-muted)] text-[var(--accent-primary)] font-semibold border border-[var(--border-bento)]">
                {project.categoryLabel}
              </span>
              <span className="text-xs font-mono text-[var(--text-apple-sub)]">
                YEAR: {project.year}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-[var(--inner-bento)] hover:bg-[var(--border-bento)] text-[var(--text-apple-main)] transition-all"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Title & Tagline */}
          <div className="space-y-3 mb-8">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-apple-main)] tracking-tight">
              {project.title}
            </h2>
            <p className="text-base text-[var(--text-apple-sub)] font-light leading-relaxed max-w-2xl">
              {project.summary}
            </p>
          </div>

          {/* Tab Navigation Controls */}
          <div className="flex items-center gap-2 border-b border-[var(--border-bento)] pb-4 mb-8 overflow-x-auto">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all ${
                activeTab === 'overview'
                  ? 'bg-[var(--accent-primary)] text-white font-bold shadow-md'
                  : 'text-[var(--text-apple-sub)] hover:text-[var(--text-apple-main)] bg-[var(--inner-bento)]'
              }`}
            >
              01 // Overview &amp; Impact
            </button>

            <button
              onClick={() => setActiveTab('design-system')}
              className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all ${
                activeTab === 'design-system'
                  ? 'bg-[var(--accent-primary)] text-white font-bold shadow-md'
                  : 'text-[var(--text-apple-sub)] hover:text-[var(--text-apple-main)] bg-[var(--inner-bento)]'
              }`}
            >
              02 // Design Tokens &amp; Color Ramp
            </button>

            <button
              onClick={() => setActiveTab('process')}
              className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all ${
                activeTab === 'process'
                  ? 'bg-[var(--accent-primary)] text-white font-bold shadow-md'
                  : 'text-[var(--text-apple-sub)] hover:text-[var(--text-apple-main)] bg-[var(--inner-bento)]'
              }`}
            >
              03 // Research &amp; Execution
            </button>
          </div>

          {/* Tab 1: Overview */}
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-fadeIn">
              {/* Feature Graphics Banner */}
              <div className="relative h-64 rounded-2xl bg-[var(--inner-bento)] border border-[var(--border-bento)] p-8 flex flex-col justify-between overflow-hidden">
                <div className="absolute inset-0 bg-grid-canvas pointer-events-none" />
                <div className="relative z-10 flex justify-between items-start">
                  <span className="text-xs font-mono text-[var(--text-apple-sub)]">PROJECT ID: #{project.id}</span>
                  <div className="flex gap-2">
                    {project.tags.map((t, i) => (
                      <span key={i} className="text-[10px] font-mono px-2.5 py-1 rounded bg-[var(--card-bento)] text-[var(--text-apple-main)] border border-[var(--border-bento)]">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 space-y-2">
                  <div className="w-12 h-12 rounded-xl bg-[var(--accent-muted)] border border-[var(--accent-primary)]/40 flex items-center justify-center text-[var(--accent-primary)] font-mono font-bold text-xl">
                    {project.title.substring(0, 2).toUpperCase()}
                  </div>
                  <h3 className="text-xl font-bold text-[var(--text-apple-main)]">{project.title}</h3>
                  <p className="text-xs font-mono text-[var(--text-apple-sub)]">{project.tagline}</p>
                </div>
              </div>

              {/* Metrics Grid */}
              {project.metrics && project.metrics.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {project.metrics.map((m, idx) => (
                    <div key={idx} className="p-5 rounded-2xl bg-[var(--inner-bento)] border border-[var(--border-bento)] text-center space-y-1">
                      <span className="text-2xl font-bold text-[var(--accent-primary)] block">
                        {m.value}
                      </span>
                      <span className="text-xs font-mono text-[var(--text-apple-sub)] uppercase tracking-wider block">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Problem & Outcome */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-[var(--inner-bento)] border border-[var(--border-bento)] space-y-3">
                  <h4 className="text-sm font-bold text-[var(--text-apple-main)] flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    The Challenge
                  </h4>
                  <p className="text-xs text-[var(--text-apple-sub)] leading-relaxed font-light">
                    {project.challenge}
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[var(--inner-bento)] border border-[var(--border-bento)] space-y-3">
                  <h4 className="text-sm font-bold text-[var(--text-apple-main)] flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#30D158]" />
                    Final Outcome
                  </h4>
                  <p className="text-xs text-[var(--text-apple-sub)] leading-relaxed font-light">
                    {project.outcome}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Design Tokens */}
          {activeTab === 'design-system' && (
            <div className="space-y-8 animate-fadeIn">
              {project.colorPalette && project.colorPalette.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold font-mono text-[var(--accent-primary)] uppercase tracking-wider">
                    Color Ramp Palette Tokens
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {project.colorPalette.map((c, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-[var(--inner-bento)] border border-[var(--border-bento)] space-y-3">
                        <div
                          className="h-16 rounded-xl border border-black/20"
                          style={{ backgroundColor: c.hex }}
                        />
                        <div>
                          <span className="text-xs font-bold text-[var(--text-apple-main)] block">{c.name}</span>
                          <span className="text-[10px] font-mono text-[var(--text-apple-sub)] block">{c.hex}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {project.typeSystem && project.typeSystem.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold font-mono text-[var(--accent-primary)] uppercase tracking-wider">
                    Type System Hierarchy
                  </h3>
                  <div className="space-y-3">
                    {project.typeSystem.map((t, idx) => (
                      <div key={idx} className="p-5 rounded-2xl bg-[var(--inner-bento)] border border-[var(--border-bento)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                        <div>
                          <span className="text-xs font-mono text-[var(--accent-primary)] uppercase tracking-widest block font-bold">
                            {t.role} — {t.font}
                          </span>
                          <span className="text-lg font-bold text-[var(--text-apple-main)] mt-1 block">
                            {t.sample}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tab 3: Process & Execution */}
          {activeTab === 'process' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-6 rounded-2xl bg-[var(--inner-bento)] border border-[var(--border-bento)] space-y-4">
                <h3 className="text-base font-bold text-[var(--text-apple-main)]">
                  Design &amp; Development Process
                </h3>
                <p className="text-sm text-[var(--text-apple-sub)] leading-relaxed font-light">
                  {project.process}
                </p>
              </div>

              {project.githubUrl && (
                <div className="pt-4 flex items-center justify-between font-mono">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-[var(--accent-primary)] text-white font-mono text-xs font-semibold shadow-md hover:opacity-90 transition-opacity"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository on GitHub</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
