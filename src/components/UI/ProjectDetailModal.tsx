'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ArrowLeft, Calendar, User, Tag, CheckCircle, Lightbulb, ExternalLink } from 'lucide-react';
import { Project } from '@/types/portfolio';
import { PROJECTS, ProjectItem } from '@/data/projects';
import { useState } from 'react';
import { LightboxModal } from './LightboxModal';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (p: Project) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onSelectProject,
}: ProjectDetailModalProps) {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  if (!project) return null;

  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const safeIndex = currentIndex >= 0 ? currentIndex : 0;
  const nextProject = PROJECTS[(safeIndex + 1) % PROJECTS.length];
  const prevProject = PROJECTS[(safeIndex - 1 + PROJECTS.length) % PROJECTS.length];

  const toProject = (item: ProjectItem): Project => ({
    id: item.id,
    title: item.title,
    shortDescription: item.subtitle,
    category: 'Branding',
    heroImage: '',
    date: item.year,
    challenge: item.description,
    process: 'Iterative digital design and exploration.',
    finalOutcome: 'High impact creative deliverable.',
    technologies: item.tags,
    tags: item.tags,
    gallery: [],
    lessonsLearned: ['Modular layout structuring', 'Typographic consistency']
  });

  return (
    <>
      <AnimatePresence>
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-xl cursor-pointer"
          />

          {/* Main Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="relative w-full max-w-5xl glass-card rounded-3xl p-6 sm:p-10 bg-[#0A0A0C]/95 border border-white/10 text-white z-10 my-8 shadow-2xl max-h-[92vh] overflow-y-auto scrollbar-thin"
          >
            {/* Top Bar / Close Button */}
            <div className="sticky top-0 z-20 flex items-center justify-between pb-6 mb-6 border-b border-white/10 bg-[#0A0A0C]/90 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-[#4F8CFF]/20 text-[#4F8CFF] border border-[#4F8CFF]/30">
                  {project.category}
                </span>
                <span className="text-xs text-gray-400 font-mono flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {project.date}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2.5 rounded-full bg-white/10 hover:bg-[#4F8CFF] text-white transition-all shadow-lg"
                aria-label="Close details modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Title & Headline */}
            <div className="space-y-4 mb-8">
              <h1 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-white">
                {project.title}
              </h1>
              <p className="text-lg text-gray-300 max-w-3xl leading-relaxed">
                {project.shortDescription}
              </p>
            </div>

            {/* Hero Visual Canvas Banner */}
            <div className="relative w-full h-[220px] sm:h-[300px] rounded-2xl overflow-hidden mb-10 border border-white/10 bg-gradient-to-br from-indigo-950/60 via-slate-900 to-zinc-950 flex flex-col items-center justify-center p-6 text-center">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#4F8CFF20_0%,transparent_70%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
              
              <div className="relative z-10 space-y-3">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-[#4F8CFF]/10 border border-[#4F8CFF]/30 flex items-center justify-center text-[#4F8CFF] font-mono font-bold text-2xl shadow-[0_0_30px_rgba(79,140,255,0.3)]">
                  {project.title.substring(0, 2).toUpperCase()}
                </div>
                <h3 className="text-xl font-bold font-display text-white tracking-wide">{project.title}</h3>
                <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#4F8CFF] px-3 py-1 rounded-full bg-[#4F8CFF]/10 border border-[#4F8CFF]/20">
                  {project.category} SPECIFICATION
                </span>
              </div>
            </div>

            {/* Key Project Metadata Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-white/5 border border-white/5 mb-10 text-xs">
              <div>
                <span className="text-gray-400 block mb-1 uppercase tracking-wider">Client</span>
                <span className="font-semibold text-white">{project.client || "Design Concept"}</span>
              </div>
              <div>
                <span className="text-gray-400 block mb-1 uppercase tracking-wider">Role</span>
                <span className="font-semibold text-white">{project.role || "Lead Visual Designer"}</span>
              </div>
              <div>
                <span className="text-gray-400 block mb-1 uppercase tracking-wider">Category</span>
                <span className="font-semibold text-[#4F8CFF]">{project.category}</span>
              </div>
              <div>
                <span className="text-gray-400 block mb-1 uppercase tracking-wider">Year</span>
                <span className="font-semibold text-white">{project.date}</span>
              </div>
            </div>

            {/* Case Study Deep Dive */}
            <div className="space-y-12 mb-12">
              {/* Challenge */}
              <div className="space-y-3">
                <h2 className="text-xl font-bold font-display text-[#4F8CFF] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#4F8CFF]" />
                  The Challenge
                </h2>
                <p className="text-gray-300 leading-relaxed text-base bg-white/5 p-6 rounded-2xl border border-white/5">
                  {project.challenge}
                </p>
              </div>

              {/* Process */}
              <div className="space-y-3">
                <h2 className="text-xl font-bold font-display text-emerald-400 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Design & Research Process
                </h2>
                <p className="text-gray-300 leading-relaxed text-base bg-white/5 p-6 rounded-2xl border border-white/5">
                  {project.process}
                </p>
              </div>

              {/* Final Outcome */}
              <div className="space-y-3">
                <h2 className="text-xl font-bold font-display text-amber-400 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  Final Outcome & Impact
                </h2>
                <p className="text-gray-300 leading-relaxed text-base bg-white/5 p-6 rounded-2xl border border-white/5">
                  {project.finalOutcome}
                </p>
              </div>

              {/* Modular Design System & Spec Cards */}
              <div className="space-y-4">
                <h2 className="text-xl font-bold font-display text-white">Visual Design Modules</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {['Color System & Contrast', 'Grid & Typography Hierarchy', 'Interactive Component Tokens'].map((specName, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl border border-white/10 bg-white/5 space-y-2 hover:border-[#4F8CFF]/40 transition-colors"
                    >
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#4F8CFF]">
                        MODULE 0{idx + 1}
                      </span>
                      <h4 className="text-sm font-bold text-white">{specName}</h4>
                      <p className="text-xs text-gray-400">Pure vector design specification and component guidelines.</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stack & Lessons Learned Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Technologies used */}
                <div className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-4">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 flex items-center gap-2">
                    <Tag className="w-4 h-4 text-[#4F8CFF]" /> Technologies & Tools
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-mono px-3 py-1.5 rounded-lg bg-[#4F8CFF]/10 text-[#4F8CFF] border border-[#4F8CFF]/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Lessons Learned */}
                <div className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-4">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-400" /> Key Insights & Takeaways
                  </h3>
                  <ul className="space-y-2">
                    {project.lessonsLearned.map((lesson, idx) => (
                      <li key={idx} className="text-xs text-gray-300 flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{lesson}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Next / Prev Project Navigation */}
            <div className="pt-8 border-t border-white/10 flex items-center justify-between gap-4">
              <button
                onClick={() => onSelectProject(toProject(prevProject))}
                className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all text-left group max-w-[45%]"
              >
                <ArrowLeft className="w-5 h-5 text-[#4F8CFF] group-hover:-translate-x-1 transition-transform shrink-0" />
                <div className="overflow-hidden hidden sm:block">
                  <span className="text-[10px] uppercase tracking-wider text-gray-400 block">Previous</span>
                  <span className="text-xs font-semibold text-white truncate block">{prevProject.title}</span>
                </div>
              </button>

              <button
                onClick={() => onSelectProject(toProject(nextProject))}
                className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 hover:bg-[#4F8CFF]/20 border border-white/5 hover:border-[#4F8CFF]/40 transition-all text-right group max-w-[45%]"
              >
                <div className="overflow-hidden hidden sm:block">
                  <span className="text-[10px] uppercase tracking-wider text-[#4F8CFF] block">Next Project</span>
                  <span className="text-xs font-semibold text-white truncate block">{nextProject.title}</span>
                </div>
                <ArrowRight className="w-5 h-5 text-[#4F8CFF] group-hover:translate-x-1 transition-transform shrink-0" />
              </button>
            </div>
          </motion.div>
        </div>
      </AnimatePresence>

      {/* Lightbox for gallery/hero expand */}
      {lightboxImage && (
        <LightboxModal
          project={PROJECTS[safeIndex]}
          onClose={() => setLightboxImage(null)}
          onPrev={() => onSelectProject(toProject(prevProject))}
          onNext={() => onSelectProject(toProject(nextProject))}
        />
      )}
    </>
  );
}
