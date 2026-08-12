'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Maximize2 } from 'lucide-react';
import { galleryData } from '@/data/gallery';
import { LightboxModal } from '../UI/LightboxModal';
import { GalleryItem } from '@/types/portfolio';

export function GallerySection() {
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0A0A0C] relative">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-4 max-w-xl">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#4F8CFF]">
            <Sparkles className="w-4 h-4" />
            <span>04 // Visual Playground</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight">
            PINTEREST-STYLE <span className="text-gradient">CREATIVE GALLERY</span>
          </h2>
          <p className="text-sm text-gray-400">
            A curated stream of line art sketches, topographic visual data, and graphic experiments.
          </p>
        </div>

        {/* Pinterest Masonry Wall */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryData.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -6 }}
              onClick={() => setLightboxItem(item)}
              className="break-inside-avoid relative rounded-3xl glass-card overflow-hidden border border-white/10 group cursor-pointer bg-[#121216]/60 backdrop-blur-md p-6 space-y-4 hover:border-[#4F8CFF]/50 transition-all duration-300"
            >
              {/* Graphic Canvas Container */}
              <div className="w-full h-48 rounded-2xl bg-gradient-to-br from-blue-950/40 via-purple-950/20 to-black border border-white/5 flex flex-col justify-between p-4 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#4F8CFF15_0%,transparent_80%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:1.25rem_1.25rem]" />
                
                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#4F8CFF]/20 text-[#4F8CFF] border border-[#4F8CFF]/30">
                    {item.category}
                  </span>
                  <span className="text-[10px] font-mono text-gray-500">
                    ID: #{item.id}
                  </span>
                </div>

                <div className="relative z-10 text-center py-2">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#4F8CFF] font-mono font-bold text-lg mb-2 shadow-inner">
                    {item.title.substring(0, 2).toUpperCase()}
                  </div>
                </div>

                <div className="relative z-10 flex items-center justify-between text-[11px] text-gray-400 font-mono">
                  <span>{item.aspectRatio.toUpperCase()} ASPECT</span>
                  <div className="flex items-center gap-1 text-[#4F8CFF] font-semibold group-hover:translate-x-0.5 transition-transform">
                    <Maximize2 className="w-3 h-3" />
                    <span>Expand</span>
                  </div>
                </div>
              </div>

              {/* Title & Caption */}
              <div className="space-y-1">
                <h3 className="text-base font-bold text-white font-display group-hover:text-[#4F8CFF] transition-colors">{item.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{item.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <LightboxModal
          project={{
            id: lightboxItem.id,
            title: lightboxItem.title,
            subtitle: lightboxItem.caption,
            category: 'digital-art',
            categoryLabel: lightboxItem.category.toUpperCase(),
            imageUrl: '',
            colSpan: 'col-span-1',
            year: '2025',
            description: lightboxItem.caption,
            tags: [lightboxItem.category]
          }}
          onClose={() => setLightboxItem(null)}
          onPrev={() => {}}
          onNext={() => {}}
        />
      )}
    </section>
  );
}
