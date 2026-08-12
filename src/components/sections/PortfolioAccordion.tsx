'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Plus, User, Code, Palette, Bot, Sparkles, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AccordionItemData {
  id: string;
  number: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  icon: React.ElementType;
  highlights: { label: string; value: string }[];
  tags: string[];
  imageSrc?: string;
  imageAlt?: string;
}

const ACCORDION_ITEMS: AccordionItemData[] = [
  {
    id: 'about',
    number: '01',
    category: 'INTRODUCTION & PHILOSOPHY',
    title: 'ABOUT ME',
    tagline: 'Fourth-year Data Science student combining technology, creativity, design, and AI.',
    description:
      'I am a fourth-year Data Science student who enjoys combining technology, creativity, design, and artificial intelligence. I enjoy creative thinking and coming up with new and innovative ideas. Whenever I get an idea, I usually build it as a side project. I enjoy experimenting with new technologies and I am always learning by building projects.',
    icon: User,
    highlights: [
      { label: 'Status', value: 'Fourth-Year Data Science Student' },
      { label: 'Approach', value: 'Learning by Building Projects' },
      { label: 'Interests', value: 'Tech • Creativity • Design • AI' },
    ],
    tags: ['Creative Thinking', 'Side Projects', 'Experimentation', 'Emerging Tech'],
    imageSrc: '/images/artworks/art-1.jpeg',
    imageAlt: 'Creative Design Specimen',
  },
  {
    id: 'programming',
    number: '02',
    category: 'CODE & LANGUAGES',
    title: 'PROGRAMMING',
    tagline: 'Familiar with core languages used across coursework and side projects.',
    description:
      'I am familiar with Python, Java, HTML, CSS, and C. I have worked with these technologies during my academic studies and personal side projects to explore ideas, write scripts, build prototypes, and experiment with data. I enjoy learning and expanding my skillset as I build new projects.',
    icon: Code,
    highlights: [
      { label: 'Languages', value: 'Python, Java, C' },
      { label: 'Web Basics', value: 'HTML, CSS' },
      { label: 'Mindset', value: 'I enjoy learning by doing' },
    ],
    tags: ['Python', 'Java', 'HTML', 'CSS', 'C'],
    imageSrc: '/images/artworks/art-5.jpeg',
    imageAlt: 'Programming and Code Architecture',
  },
  {
    id: 'design',
    number: '03',
    category: 'CREATIVE & VISUAL',
    title: 'DESIGN & MEDIA',
    tagline: 'Creating visually appealing logos, video edits, and web layouts.',
    description:
      'I enjoy design and creative work. I have designed vector logos in Illustrator (including the official Telei logo), edited video projects using Premiere Pro and DaVinci Resolve, and built portfolio layouts using Framer. I enjoy creating clean, visually appealing designs across graphic and digital media.',
    icon: Palette,
    highlights: [
      { label: 'Vector & UI', value: 'Illustrator, Photoshop, Framer, Canva' },
      { label: 'Video & 3D', value: 'Premiere Pro, DaVinci Resolve, Blender' },
      { label: 'Practice', value: 'Logo Design, Video Cuts, UI Layouts' },
    ],
    tags: ['Illustrator', 'Photoshop', 'Premiere Pro', 'DaVinci Resolve', 'Framer', 'Blender', 'Canva'],
    imageSrc: '/images/projects/telei-logo.jpg',
    imageAlt: 'Telei Official Metallic Logo and Visual Design Work',
  },
  {
    id: 'ai-tools',
    number: '04',
    category: 'ARTIFICIAL INTELLIGENCE',
    title: 'AI & PROMPT ENGINEERING',
    tagline: 'Exploring AI tools, prompt crafting, and creative workflows.',
    description:
      'AI is one of my biggest interests. I regularly use tools like ChatGPT, Claude, Antigravity, and Odyssey AI, and I experiment with Stable Diffusion, local AI models, image generation, and video generation models. I enjoy writing prompts for AI models to build websites, animations, images, and creative applications, using them to enhance workflow and creativity.',
    icon: Bot,
    highlights: [
      { label: 'Regular Tools', value: 'ChatGPT, Claude, Antigravity, Odyssey AI' },
      { label: 'Generative AI', value: 'Stable Diffusion, Local AI Models' },
      { label: 'Creative Work', value: 'Prompt Engineering & AI Animations' },
    ],
    tags: ['ChatGPT', 'Claude', 'Antigravity', 'Odyssey AI', 'Stable Diffusion', 'Prompt Engineering'],
    imageSrc: '/videos/fire.mp4',
    imageAlt: 'AI Animation Specimen inspired by Lokha',
  },
  {
    id: 'side-projects',
    number: '05',
    category: 'EXPERIMENTATION & BUILDING',
    title: 'SIDE PROJECTS & APPS',
    tagline: 'Turning new ideas into functional AI apps like Blinkly — hands-free Morse code translator.',
    description:
      'Whenever I get a new idea, I build it using AI and modern web tools. A key project is Blinkly (Morse Code Translator), an AI-assisted web application that translates eye blinks into Morse code and live text with AI word predictions. I enjoy experimenting with computer vision, automation, interactive interfaces, and creative coding.',
    icon: Sparkles,
    highlights: [
      { label: 'Featured Project', value: 'Blinkly Morse Code AI' },
      { label: 'Focus Areas', value: 'Computer Vision, AI, Web' },
      { label: 'Deployment', value: 'Live on Vercel' },
    ],
    tags: ['Blinkly', 'Computer Vision', 'Morse Code', 'Next.js', 'Vercel'],
    imageSrc: '/images/projects/blinkly.png',
    imageAlt: 'Blinkly AI-Powered Hands-Free Morse Code Communication App',
  },
  {
    id: 'hobbies',
    number: '06',
    category: 'PERSONAL INTERESTS',
    title: 'HOBBIES',
    tagline: 'Creative pursuits and culinary experiments outside of coursework.',
    description:
      'Outside of my academic studies and project building, I enjoy cooking and designing. Both give me a creative outlet to experiment, refine techniques, and craft enjoyable experiences.',
    icon: Heart,
    highlights: [
      { label: 'Interests', value: 'Cooking & Designing' },
      { label: 'Mindset', value: 'Creative Expression & Craft' },
    ],
    tags: ['Cooking', 'Designing', 'Creative Exploration'],
    imageSrc: '/images/artworks/art-2.jpeg',
    imageAlt: 'Personal Creative Pursuits',
  },
];

export function PortfolioAccordion() {
  const [activeId, setActiveId] = useState<string | null>('about');
  const shouldReduceMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setActiveId((current) => (current === id ? null : id));
  };

  return (
    <section id="about-experience" className="py-20 px-4 sm:px-6 lg:px-8 border-b border-[var(--border-hairline)] relative">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--border-hairline)] pb-8">
          <div className="space-y-2 max-w-2xl">
            <span className="px-3.5 py-1 glass-pill font-bold">
              ABOUT • SKILLS • EXPERIENCE
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase font-['SF_Pro_Display','Inter',sans-serif] tracking-tight text-[var(--text-primary)]">
              OVERVIEW & DETAILS.
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] font-['SF_Pro_Text','Inter',sans-serif] font-light">
              A clear look at my background in Data Science, design tools, AI experiments, and side projects.
            </p>
          </div>

          <div className="font-mono text-xs text-[var(--text-muted)] space-y-1">
            <p className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--text-primary)]" />
              <span>INTERACTIVE ACCORDION</span>
            </p>
            <p>CLICK PANELS TO EXPAND</p>
          </div>
        </div>

        {/* Accordion Panels */}
        <div className="space-y-4">
          {ACCORDION_ITEMS.map((item) => {
            const isOpen = activeId === item.id;
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className={cn(
                  'rounded-3xl border transition-all duration-300 overflow-hidden bg-[var(--surface-container)] backdrop-blur-xl',
                  isOpen
                    ? 'border-[var(--text-primary)] shadow-2xl ring-1 ring-[var(--text-primary)]/20'
                    : 'border-[var(--border-hairline)] hover:border-[var(--text-primary)]/40'
                )}
              >
                {/* Header Button */}
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-6 sm:p-8 flex items-center justify-between gap-4 cursor-pointer select-none"
                >
                  <div className="flex items-center gap-4 sm:gap-6 flex-1 min-w-0">
                    <span className="font-mono text-sm sm:text-base font-bold text-[var(--text-muted)]">
                      {item.number}
                    </span>

                    <div className="w-10 h-10 rounded-2xl bg-[var(--surface-container-high)] flex items-center justify-center text-[var(--text-primary)] shrink-0 shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="space-y-1 truncate">
                      <span className="font-mono text-[10px] sm:text-xs text-[var(--text-muted)] tracking-wider uppercase block">
                        {item.category}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold font-['SF_Pro_Display','Inter',sans-serif] tracking-tight text-[var(--text-primary)] truncate">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="hidden md:inline font-mono text-xs text-[var(--text-secondary)]">
                      {item.tagline}
                    </span>
                    <div
                      className={cn(
                        'w-8 h-8 rounded-full border border-[var(--border-hairline)] flex items-center justify-center transition-transform duration-300 bg-[var(--glass-bg)]',
                        isOpen && 'rotate-45 bg-[var(--text-primary)] text-[var(--surface)] border-transparent'
                      )}
                    >
                      <Plus className="w-4 h-4" />
                    </div>
                  </div>
                </button>

                {/* Expanded Content Drawer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: shouldReduceMotion ? 0.1 : 0.35,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <div className="px-6 sm:px-8 pb-8 pt-2 border-t border-[var(--border-hairline)] space-y-6">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                          {/* Left Text & Key Points */}
                          <div className="lg:col-span-7 space-y-5">
                            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-['Inter']">
                              {item.description}
                            </p>

                            {/* Highlights Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                              {item.highlights.map((hl, hIdx) => (
                                <div
                                  key={hIdx}
                                  className="p-3.5 rounded-2xl bg-[var(--surface-container-high)] border border-[var(--border-hairline)] space-y-1"
                                >
                                  <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase block">
                                    {hl.label}
                                  </span>
                                  <span className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] font-['Inter'] block">
                                    {hl.value}
                                  </span>
                                </div>
                              ))}
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 pt-2">
                              {item.tags.map((tag, tIdx) => (
                                <span
                                  key={tIdx}
                                  className="px-3 py-1 text-xs font-mono rounded-full border border-[var(--border-hairline)] bg-[var(--surface-container-high)] text-[var(--text-secondary)]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Right Media Specimen (Image or Looping Video) */}
                          {item.imageSrc && (
                            <div className="lg:col-span-5 h-48 sm:h-56 w-full rounded-2xl overflow-hidden border border-[var(--border-hairline)] bg-black relative shadow-lg">
                              {item.imageSrc.endsWith('.mp4') || item.imageSrc.endsWith('.webm') ? (
                                <video
                                  src={item.imageSrc}
                                  autoPlay
                                  loop
                                  muted
                                  playsInline
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <img
                                  src={item.imageSrc}
                                  alt={item.imageAlt || item.title}
                                  className="w-full h-full object-cover"
                                  loading="lazy"
                                />
                              )}
                              <div className="absolute bottom-2 left-2 right-2 px-3 py-1.5 rounded-xl bg-black/75 backdrop-blur-md text-[10px] font-mono text-white/80 border border-white/10 flex items-center justify-between">
                                <span>{item.title} SPECIMEN</span>
                                <span className="text-[#FF2E2E]">0{item.number}</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default PortfolioAccordion;
