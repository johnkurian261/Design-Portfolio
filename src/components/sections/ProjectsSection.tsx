'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, Filter, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '@/data/projects';
import { Project, CategoryType } from '@/types/portfolio';
import { ProjectCard } from '../UI/ProjectCard';
import { ProjectDetailModal } from '../UI/ProjectDetailModal';
import { LightboxModal } from '../UI/LightboxModal';

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedSwissProject, setSelectedSwissProject] = useState<ProjectItem | null>(null);

  const categories: CategoryType[] = [
    'All',
    'Branding',
    'Logos',
    'Posters',
    'Image Editing',
    'AI',
    'UI/UX',
    'Research',
  ];

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tags.some((t: string) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesSearch;
    });
  }, [searchQuery]);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0A0A0C] relative">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-xl">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#4F8CFF]">
              <Sparkles className="w-4 h-4" />
              <span>03 // Selected Portfolio Works</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight">
              FEATURED & <span className="text-gradient">CREATIVE PROJECTS</span>
            </h2>
            <p className="text-sm text-gray-400">
              Browse projects across brand identity, AI synthesis, UI/UX concepts, and visual research.
            </p>
          </div>

          {/* Search Input Bar */}
          <div className="w-full md:w-80 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search projects or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-10 py-3 rounded-full bg-white/5 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#4F8CFF] focus:ring-1 focus:ring-[#4F8CFF] backdrop-blur-md transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-gray-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Pill Filters Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <div className="flex items-center gap-2 glass-panel p-1.5 rounded-full border border-white/10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold rounded-full uppercase tracking-wider whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === cat
                    ? 'bg-[#4F8CFF] text-white shadow-[0_0_15px_rgba(79,140,255,0.4)]'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={{
                    id: project.id,
                    title: project.title,
                    shortDescription: project.subtitle,
                    category: 'Branding',
                    heroImage: '',
                    date: project.year,
                    challenge: project.description,
                    process: 'Iterative digital design and exploration.',
                    finalOutcome: 'High impact creative deliverable.',
                    technologies: project.tags,
                    tags: project.tags,
                    gallery: [],
                    lessonsLearned: ['Modular layout structuring', 'Typographic consistency']
                  }}
                  onOpenDetails={(p) => setSelectedProject(p)}
                  onOpenLightbox={() => setSelectedSwissProject(project)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="p-12 text-center glass-card rounded-3xl border border-white/10 space-y-3">
            <Filter className="w-8 h-8 text-gray-500 mx-auto" />
            <h3 className="text-lg font-bold text-white">No matching projects found</h3>
            <p className="text-xs text-gray-400">Try adjusting your search query or selecting a different category filter.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-2 px-4 py-2 rounded-full bg-[#4F8CFF] text-white text-xs font-medium"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Project Details Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(p) => setSelectedProject(p)}
      />

      {/* Lightbox Modal */}
      {selectedSwissProject && (
        <LightboxModal
          project={selectedSwissProject}
          onClose={() => setSelectedSwissProject(null)}
          onPrev={() => {}}
          onNext={() => {}}
        />
      )}
    </section>
  );
}
