'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Code2, Palette, Wand2, Box, Cpu, FileCode, Terminal, GitBranch, PenTool, LayoutGrid, Image } from 'lucide-react';
import { skillsData } from '@/data/skills';
import { Skill } from '@/types/portfolio';

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Design', 'AI', 'Code', '3D & Tools'];

  const filteredSkills = activeCategory === 'All'
    ? skillsData
    : skillsData.filter((s) => s.category === activeCategory);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Adobe Photoshop': return <Image className="w-6 h-6 text-[#4F8CFF]" />;
      case 'Illustrator': return <PenTool className="w-6 h-6 text-[#4F8CFF]" />;
      case 'Figma': return <LayoutGrid className="w-6 h-6 text-[#4F8CFF]" />;
      case 'Canva': return <Palette className="w-6 h-6 text-[#4F8CFF]" />;
      case 'Blender': return <Box className="w-6 h-6 text-[#4F8CFF]" />;
      case 'ChatGPT': return <Sparkles className="w-6 h-6 text-[#4F8CFF]" />;
      case 'Midjourney': return <Wand2 className="w-6 h-6 text-[#4F8CFF]" />;
      case 'Stable Diffusion': return <Cpu className="w-6 h-6 text-[#4F8CFF]" />;
      case 'HTML': return <Code2 className="w-6 h-6 text-[#4F8CFF]" />;
      case 'CSS': return <Palette className="w-6 h-6 text-[#4F8CFF]" />;
      case 'JavaScript': return <FileCode className="w-6 h-6 text-[#4F8CFF]" />;
      case 'Python': return <Terminal className="w-6 h-6 text-[#4F8CFF]" />;
      case 'Git': return <GitBranch className="w-6 h-6 text-[#4F8CFF]" />;
      default: return <Sparkles className="w-6 h-6 text-[#4F8CFF]" />;
    }
  };

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0A0A0C] relative">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header & Tabs */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#4F8CFF]">
              <Sparkles className="w-4 h-4" />
              <span>02 // Core Competencies</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight">
              TECHNICAL & <span className="text-gradient">CREATIVE SKILLS</span>
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 glass-panel p-1.5 rounded-2xl border border-white/10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold rounded-xl uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-[#4F8CFF] text-white shadow-[0_0_15px_rgba(79,140,255,0.4)]'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Animated Cards Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredSkills.map((skill: Skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -6, borderColor: 'rgba(79, 140, 255, 0.5)' }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="p-6 rounded-3xl glass-card bg-white/5 border border-white/10 space-y-4 flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-2xl bg-[#4F8CFF]/10 border border-[#4F8CFF]/20 group-hover:scale-110 transition-transform">
                      {getIcon(skill.name)}
                    </div>
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-white/5 text-gray-400 border border-white/5">
                      {skill.experience}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold font-display text-white group-hover:text-[#4F8CFF] transition-colors">
                      {skill.name}
                    </h3>
                    <p className="text-xs text-gray-400 line-clamp-2 mt-1 leading-relaxed">
                      {skill.description}
                    </p>
                  </div>
                </div>

                {/* Level Progress Bar */}
                <div className="space-y-1.5 pt-2 border-t border-white/5">
                  <div className="flex justify-between text-[11px] font-mono text-gray-400">
                    <span>Proficiency</span>
                    <span className="text-[#4F8CFF] font-semibold">{skill.level}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-[#4F8CFF] to-blue-400"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
