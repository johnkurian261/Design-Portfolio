'use client';

import { motion } from 'framer-motion';
import { Eye, ArrowUpRight, Sparkles } from 'lucide-react';
import { Project } from '@/types/portfolio';

interface ProjectCardProps {
  project: Project;
  onOpenDetails: (p: Project) => void;
  onOpenLightbox: (src: string, title: string, category: string) => void;
}

export function ProjectCard({ project, onOpenDetails, onOpenLightbox }: ProjectCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      className="group relative rounded-3xl glass-card overflow-hidden border border-white/10 flex flex-col h-full bg-[#121216]/60 backdrop-blur-md hover:border-[#4F8CFF]/50 transition-all duration-500"
    >
      {/* Visual Canvas Container */}
      <div className="relative w-full h-56 sm:h-64 overflow-hidden bg-gradient-to-br from-indigo-950/80 via-slate-900 to-zinc-950 flex items-center justify-center border-b border-white/10">
        {/* Abstract Decorative Vector Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#4F8CFF22_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
        
        {/* Centered Graphic Emblem */}
        <div className="relative z-10 flex flex-col items-center justify-center p-6 text-center group-hover:scale-105 transition-transform duration-500">
          <div className="w-16 h-16 rounded-2xl bg-[#4F8CFF]/10 border border-[#4F8CFF]/30 flex items-center justify-center text-[#4F8CFF] font-mono font-bold text-xl mb-3 shadow-[0_0_20px_rgba(79,140,255,0.2)]">
            {project.title.substring(0, 2).toUpperCase()}
          </div>
          <span className="text-xs font-mono tracking-widest text-gray-400 uppercase font-semibold">
            {project.category}
          </span>
        </div>

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-black/20 opacity-80 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
          <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider font-semibold bg-black/60 text-[#4F8CFF] border border-[#4F8CFF]/30 backdrop-blur-md">
            {project.category}
          </span>
          {project.featured && (
            <span className="flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-semibold bg-[#4F8CFF] text-white shadow-[0_0_15px_rgba(79,140,255,0.6)]">
              <Sparkles className="w-3 h-3" /> Featured
            </span>
          )}
        </div>

        {/* Hover Quick Action Buttons */}
        <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/40 backdrop-blur-[2px]">
          <button
            onClick={() => onOpenLightbox(project.heroImage, project.title, project.category)}
            className="p-3 rounded-full bg-white/10 hover:bg-[#4F8CFF] text-white border border-white/20 backdrop-blur-md transition-transform duration-300 hover:scale-110"
            title="Preview Lightbox"
          >
            <Eye className="w-5 h-5" />
          </button>
          <button
            onClick={() => onOpenDetails(project)}
            className="flex items-center gap-2 px-5 py-3 rounded-full bg-[#4F8CFF] hover:bg-[#3B72E6] text-white font-medium shadow-[0_0_20px_rgba(79,140,255,0.5)] transition-transform duration-300 hover:scale-105"
          >
            <span>View Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
        <div className="space-y-2">
          <h3
            onClick={() => onOpenDetails(project)}
            className="text-xl font-bold font-display text-white group-hover:text-[#4F8CFF] transition-colors cursor-pointer"
          >
            {project.title}
          </h3>
          <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
            {project.shortDescription}
          </p>
        </div>

        {/* Tags */}
        <div className="pt-2 border-t border-white/5 flex flex-wrap gap-1.5">
          {project.tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-[10px] font-mono px-2.5 py-0.5 rounded-md bg-white/5 text-gray-400 border border-white/5"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
