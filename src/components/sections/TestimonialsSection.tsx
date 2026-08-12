'use client';

import { motion } from 'framer-motion';
import { Sparkles, Star, Quote } from 'lucide-react';
import { testimonialsData } from '@/data/testimonials';

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0A0A0C] relative">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-4 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#4F8CFF]">
            <Sparkles className="w-4 h-4" />
            <span>05 // Client Endorsements</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight">
            WHAT CREATIVE LEADERS <span className="text-gradient">SAY</span>
          </h2>
          <p className="text-sm text-gray-400">
            Feedback from agency partners, product heads, and brand directors.
          </p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsData.map((t) => (
            <motion.div
              key={t.id}
              whileHover={{ y: -6, borderColor: 'rgba(79, 140, 255, 0.4)' }}
              className="p-8 rounded-3xl glass-card bg-white/5 border border-white/10 space-y-6 flex flex-col justify-between relative group"
            >
              <Quote className="w-10 h-10 text-[#4F8CFF]/20 absolute top-6 right-6" />

              <div className="space-y-4 relative z-10">
                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-gray-300 leading-relaxed italic">
                  "{t.content}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#4F8CFF] to-purple-600 flex items-center justify-center font-bold text-white text-sm shadow-[0_0_15px_rgba(79,140,255,0.4)] border border-white/20 shrink-0">
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-base font-bold font-display text-white">{t.name}</h3>
                  <p className="text-xs text-[#4F8CFF] font-mono">{t.role} • {t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
