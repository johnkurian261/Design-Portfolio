'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { DESIGNER_DATA, DesignerProject } from '@/data/designerData';
import { CaseStudyModal } from '../UI/CaseStudyModal';

export function ProjectsShowcase() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<DesignerProject | null>(null);

  const categories = [
    { key: 'all', label: 'All Projects' },
    { key: 'branding', label: 'Branding & UI' },
    { key: 'iot', label: 'Hardware & IoT' },
    { key: 'creative-code', label: 'Creative Engineering' },
    { key: 'ui-ux', label: 'Full Stack Apps' },
  ];

  const filteredProjects = activeCategory === 'all'
    ? DESIGNER_DATA.projects
    : DESIGNER_DATA.projects.filter(p => p.category === activeCategory);

  return (
    <section id="work" className="py-28 px-4 sm:px-6 lg:px-8 bg-[var(--bg-canvas)] relative font-['Plus_Jakarta_Sans']">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-3 text-center max-w-2xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] font-bold">
            Featured Work
          </span>
          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight apple-headline-gradient">
            Crafted with precision.
          </h2>
          <p className="text-base text-[var(--text-apple-sub)] font-normal">
            Explore brand identities, hardware telemetry setups, and interactive tools.
          </p>
        </div>

        {/* Category Pill Filters */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <div className="flex items-center gap-2 apple-glass-pill p-1.5 rounded-full border border-[var(--border-bento)]">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-5 py-2 text-xs font-semibold rounded-full tracking-tight transition-all duration-300 ${
                  activeCategory === cat.key
                    ? 'bg-[var(--accent-primary)] text-white shadow-md'
                    : 'text-[var(--text-apple-sub)] hover:text-[var(--text-apple-main)]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Apple Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group relative bento-card p-8 flex flex-col justify-between h-full space-y-6"
              >
                {/* Visual Canvas Artwork Container */}
                <div className="relative w-full h-56 rounded-2xl bg-[var(--inner-bento)] border border-[var(--border-bento)] flex flex-col justify-between p-6 overflow-hidden">
                  <div className="absolute inset-0 bg-grid-canvas pointer-events-none" />
                  
                  {/* Top Meta */}
                  <div className="relative z-10 flex items-center justify-between pointer-events-none">
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider font-semibold bg-[var(--card-bento)] text-[var(--accent-primary)] border border-[var(--border-bento)]">
                      {project.categoryLabel}
                    </span>
                    <span className="text-xs font-mono text-[var(--text-apple-sub)]">
                      {project.year}
                    </span>
                  </div>

                  {/* Centered Graphic Emblem */}
                  <div className="relative z-10 text-center space-y-2 group-hover:scale-105 transition-transform duration-500">
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-[var(--accent-muted)] border border-[var(--accent-primary)]/40 flex items-center justify-center text-[var(--accent-primary)] font-mono font-bold text-xl shadow-lg">
                      {project.title.substring(0, 2).toUpperCase()}
                    </div>
                    <h3 className="text-lg font-bold text-[var(--text-apple-main)] leading-tight">
                      {project.title}
                    </h3>
                  </div>

                  {/* Color Ramp Swatches */}
                  <div className="relative z-10 flex items-center justify-between pt-2 border-t border-[var(--border-bento)]">
                    <div className="flex items-center gap-1.5">
                      {project.colorPalette?.map((c, i) => (
                        <span
                          key={i}
                          className="w-3 h-3 rounded-full border border-black/20 inline-block"
                          style={{ backgroundColor: c.hex }}
                          title={c.name}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] font-mono text-[var(--text-apple-sub)] uppercase">
                      {project.metrics?.[0]?.value || 'SPEC'}
                    </span>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="space-y-4 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <h4
                      onClick={() => setSelectedProject(project)}
                      className="text-xl font-bold text-[var(--text-apple-main)] group-hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
                    >
                      {project.subtitle}
                    </h4>
                    <p className="text-xs text-[var(--text-apple-sub)] font-normal line-clamp-2 leading-relaxed">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Learn More Action Button */}
                  <div className="pt-4 border-t border-[var(--border-bento)] flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {project.tags.slice(0, 2).map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-[var(--inner-bento)] text-[var(--text-apple-sub)]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] group-hover:translate-x-1 transition-transform"
                    >
                      <span>Learn more</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Case Study Detailed Modal */}
      {selectedProject && (
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
