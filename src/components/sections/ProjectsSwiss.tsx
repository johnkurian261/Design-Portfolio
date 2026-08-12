'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ChevronRight, X, Palette, Type, ExternalLink } from 'lucide-react';
import { Carousel_001, CoverflowProject } from '@/components/UI/Skiper47';
import { DESIGNER_DATA, DesignerProject } from '@/data/designerData';

export function ProjectsSwiss() {
  const [selectedProject, setSelectedProject] = useState<DesignerProject | null>(null);

  const handleSelectCoverflow = (item: CoverflowProject) => {
    const fullProject = DESIGNER_DATA.projects.find((p) => p.id === item.id);
    if (fullProject) {
      setSelectedProject(fullProject);
    } else {
      setSelectedProject({
        id: item.id,
        title: item.title,
        subtitle: item.subtitle,
        category: 'ui-ux',
        categoryLabel: item.category,
        year: item.year,
        tagline: item.tagline,
        summary: item.tagline,
        challenge: 'Modernizing legacy interfaces while retaining essential functional cues.',
        process: 'Executed iterative typography studies, vector heraldry grid alignments, and responsive CSS token systems.',
        outcome: 'Achieved high clarity, accessible contrast ratios, and seamless multi-platform delivery.',
        tags: item.tags || ['Design System', 'Editorial', 'UI/UX'],
        colorPalette: [
          { name: 'Swiss Black', hex: '#1a1c1c' },
          { name: 'Signal Red', hex: '#ff375f' },
          { name: 'Canvas White', hex: '#f9f9f9' },
        ],
        typeSystem: [
          { role: 'Headlines', font: 'Hanken Grotesk', sample: 'Typography Specimen' },
          { role: 'Labels & Code', font: 'Space Mono', sample: '01. INDEX ARCHIVE' },
        ],
        metrics: item.metrics || [{ label: 'Performance', value: '100%' }],
      });
    }
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 border-b border-[var(--border-hairline)] relative">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--border-hairline)] pb-6">
          <div className="space-y-2 max-w-2xl">
            <span className="px-3.5 py-1 glass-pill font-bold">
              CREATIVE & SIDE PROJECTS
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase font-['SF_Pro_Display','Inter',sans-serif] tracking-tight text-[var(--text-primary)]">
              PROJECTS & EXPERIMENTS.
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] font-['SF_Pro_Text','Inter',sans-serif] font-light">
              AI animations, logo designs, video edits, Framer layouts, and interactive side projects.
            </p>
          </div>

          <div className="font-mono text-xs text-[var(--text-muted)] space-y-1">
            <p className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--text-primary)]" />
              <span>3D COVERFLOW INTERACTION</span>
            </p>
            <p>DRAG OR SWIPE SLIDES TO BROWSE</p>
          </div>
        </div>

        {/* Skiper47 3D Coverflow Interactive Carousel */}
        <Carousel_001
          onSelectProject={handleSelectCoverflow}
          showNavigation={true}
          showPagination={true}
          autoplay={false}
        />
      </div>

      {/* Case Study Detail Drawer / Modal with Rounded Geometry */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[90vh] glass-chromatic rounded-3xl overflow-y-auto shadow-2xl p-6 sm:p-10 space-y-8 border border-white/20"
            >
              {/* Header Bar */}
              <div className="flex items-start justify-between border-b border-white/10 pb-6">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-red)] font-bold uppercase">
                    <span className="w-2 h-2 rounded-full bg-[var(--accent-red)]" />
                    <span>{selectedProject.categoryLabel}</span>
                    <span className="text-[var(--text-muted)]">— {selectedProject.year}</span>
                  </div>
                  <h3 className="text-2xl sm:text-4xl font-bold font-['Hanken_Grotesk'] text-[var(--text-primary)]">
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm font-mono text-[var(--text-muted)]">
                    {selectedProject.subtitle}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-full border border-white/15 bg-white/5 hover:bg-[var(--accent-red)] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tagline Box */}
              <div className="p-4 rounded-2xl bg-white/5 border-l-4 border-[var(--accent-red)] font-mono text-sm text-[var(--text-primary)]">
                "{selectedProject.tagline}"
              </div>

              {/* Challenge & Process & Outcome */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-['Inter']">
                <div className="space-y-2 p-5 rounded-2xl glass-chromatic">
                  <span className="text-[10px] font-mono font-bold text-[var(--accent-red)] uppercase">01 // THE CHALLENGE</span>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {selectedProject.challenge}
                  </p>
                </div>
                <div className="space-y-2 p-5 rounded-2xl glass-chromatic">
                  <span className="text-[10px] font-mono font-bold text-[var(--accent-red)] uppercase">02 // THE PROCESS</span>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {selectedProject.process}
                  </p>
                </div>
                <div className="space-y-2 p-5 rounded-2xl glass-chromatic">
                  <span className="text-[10px] font-mono font-bold text-[var(--accent-red)] uppercase">03 // THE OUTCOME</span>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {selectedProject.outcome}
                  </p>
                </div>
              </div>

              {/* Metrics Grid */}
              {selectedProject.metrics && (
                <div className="grid grid-cols-3 gap-4 font-mono">
                  {selectedProject.metrics.map((m, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center">
                      <span className="text-[10px] text-[var(--text-muted)] uppercase block">{m.label}</span>
                      <span className="text-xl sm:text-2xl font-bold text-[var(--accent-red)]">{m.value}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Dismiss Button */}
              <div className="flex justify-end pt-4 border-t border-white/10">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="swiss-button px-6 py-2.5 text-xs rounded-full cursor-pointer"
                >
                  DISMISS [ESC]
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
