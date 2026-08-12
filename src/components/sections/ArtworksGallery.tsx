'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';
import { DESIGNER_DATA, ArtworkItem } from '@/data/designerData';

export function ArtworksGallery() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedArtwork, setSelectedArtwork] = useState<ArtworkItem | null>(null);

  const categories = [
    { key: 'all', label: 'All Artworks' },
    { key: 'digital-art', label: 'Digital Folk Art' },
    { key: 'posters', label: 'Brutalist Posters' },
    { key: 'sketches', label: 'Line Art Sketches' },
    { key: 'generative', label: 'Parametric GIS' },
  ];

  const filteredArtworks = activeCategory === 'all'
    ? DESIGNER_DATA.artworks
    : DESIGNER_DATA.artworks.filter(a => a.category === activeCategory);

  return (
    <section id="gallery" className="py-28 px-4 sm:px-6 lg:px-8 bg-[var(--bg-canvas)] relative font-['Plus_Jakarta_Sans']">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-3 text-center max-w-2xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] font-bold">
            Artworks Gallery
          </span>
          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight apple-headline-gradient">
            Visual Expression.
          </h2>
          <p className="text-base text-[var(--text-apple-sub)] font-normal">
            Theyyam digital folk art, brutalist poster specimens, and parametric GIS data maps.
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

        {/* Bento Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArtworks.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedArtwork(item)}
              className="relative bento-card p-6 space-y-4 cursor-pointer hover:border-[var(--border-bento-strong)] transition-all duration-300"
            >
              {/* Graphic Canvas Vector Frame */}
              <div
                className="w-full h-56 rounded-2xl border border-[var(--border-bento)] flex flex-col justify-between p-5 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500 bg-[var(--inner-bento)]"
              >
                <div className="absolute inset-0 bg-grid-canvas pointer-events-none" />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-[var(--card-bento)] text-[var(--text-apple-main)] border border-[var(--border-bento)]">
                    {item.categoryLabel}
                  </span>
                  <span className="text-[10px] font-mono text-[var(--text-apple-sub)]">
                    {item.year}
                  </span>
                </div>

                <div className="relative z-10 text-center py-2 space-y-1">
                  <div
                    className="w-14 h-14 mx-auto rounded-2xl border flex items-center justify-center font-mono font-bold text-xl shadow-lg"
                    style={{
                      backgroundColor: `${item.colorPrimary}20`,
                      borderColor: item.colorPrimary,
                      color: item.colorPrimary,
                    }}
                  >
                    {item.title.substring(0, 2).toUpperCase()}
                  </div>
                </div>

                <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[var(--text-apple-sub)] pt-2 border-t border-[var(--border-bento)]">
                  <span className="truncate max-w-[70%]">{item.technique}</span>
                  <div className="flex items-center gap-1 text-[var(--accent-primary)] font-bold">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Expand</span>
                  </div>
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[var(--text-apple-main)]">
                  {item.title}
                </h3>
                <p className="text-xs text-[var(--text-apple-sub)] leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedArtwork && (
        <AnimatePresence>
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArtwork(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-3xl cursor-pointer"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl bento-card p-8 bg-[var(--card-bento)] border border-[var(--border-bento-strong)] text-[var(--text-apple-main)] z-10 my-8 shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[var(--border-bento)]">
                <span className="text-xs font-mono text-[var(--accent-primary)] uppercase tracking-widest font-bold">
                  {selectedArtwork.categoryLabel} — {selectedArtwork.year}
                </span>
                <button
                  onClick={() => setSelectedArtwork(null)}
                  className="p-2 rounded-full bg-[var(--inner-bento)] hover:bg-[var(--border-bento)] text-[var(--text-apple-main)] transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Graphic Display */}
              <div
                className="w-full h-72 sm:h-80 rounded-2xl border border-[var(--border-bento)] flex flex-col justify-between p-8 relative overflow-hidden bg-[var(--inner-bento)]"
              >
                <div className="absolute inset-0 bg-grid-canvas pointer-events-none" />

                <div className="relative z-10 flex justify-between items-start">
                  <span className="text-xs font-mono text-[var(--text-apple-sub)]">ARTWORK ID: #{selectedArtwork.id}</span>
                  <span className="text-xs font-mono text-[var(--text-apple-main)] px-3 py-1 rounded-full bg-[var(--card-bento)] border border-[var(--border-bento)]">
                    {selectedArtwork.aspect.toUpperCase()} SPECS
                  </span>
                </div>

                <div className="relative z-10 text-center space-y-3">
                  <div
                    className="w-20 h-20 mx-auto rounded-3xl border flex items-center justify-center font-mono font-bold text-3xl shadow-2xl"
                    style={{
                      backgroundColor: `${selectedArtwork.colorPrimary}25`,
                      borderColor: selectedArtwork.colorPrimary,
                      color: selectedArtwork.colorPrimary,
                    }}
                  >
                    {selectedArtwork.title.substring(0, 2).toUpperCase()}
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--text-apple-main)]">
                    {selectedArtwork.title}
                  </h3>
                </div>

                <div className="relative z-10 text-center font-mono text-xs text-[var(--text-apple-sub)]">
                  <span>TECHNIQUE: {selectedArtwork.technique}</span>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold font-mono text-[var(--text-apple-sub)] uppercase tracking-wider">ARTWORK SPECIFICATION &amp; CONCEPT</h4>
                <p className="text-sm text-[var(--text-apple-main)] font-light leading-relaxed">
                  {selectedArtwork.description}
                </p>
              </div>
            </motion.div>
          </div>
        </AnimatePresence>
      )}
    </section>
  );
}
