"use client";

import { AnimatePresence, motion } from "framer-motion";
import React, { useState } from "react";
import { Maximize2, Sparkles, ExternalLink, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Skiper52Image {
  src: string;
  alt: string;
  code?: string;
  title?: string;
  category?: string;
}

const DEFAULT_IMAGES: Skiper52Image[] = [
  {
    src: "/images/artworks/art-1.jpeg",
    alt: "Theyyam Folk Expressionism Specimen 01",
    title: "Theyyam Cyber Ritual",
    category: "Digital Folk Art",
    code: "# ARCH-01",
  },
  {
    src: "/images/artworks/art-2.jpeg",
    alt: "High-contrast Brutalist Typography Specimen",
    title: "Brutalist Monolith",
    category: "Editorial Poster",
    code: "# ARCH-02",
  },
  {
    src: "/images/artworks/art-3.jpeg",
    alt: "Takshak Automobile Event Visual Identity",
    title: "Telei Automobile Grid",
    category: "Brand Direction",
    code: "# ARCH-03",
  },
  {
    src: "/images/artworks/art-4.jpeg",
    alt: "Digital Portraiture & Sacred Geometry",
    title: "Sacred Form 04",
    category: "Geometric Sketch",
    code: "# ARCH-04",
  },
  {
    src: "/images/artworks/art-5.jpeg",
    alt: "Parametric GIS & Generative Signal Map",
    title: "Signal Topography",
    category: "Generative Art",
    code: "# ARCH-05",
  },
  {
    src: "/images/artworks/art-6.jpg",
    alt: "Fluid 3D Spatial Geometry Study",
    title: "Spatial Membrane",
    category: "3D Render",
    code: "# ARCH-06",
  },
  {
    src: "/images/artworks/art-7.png",
    alt: "Architectural Swiss Form Study",
    title: "Monochrome Vault",
    category: "Spatial Grid",
    code: "# ARCH-07",
  },
  {
    src: "/images/artworks/art-8.jpg",
    alt: "Kinetic Cyber Horizon",
    title: "Signal Horizon",
    category: "Visual Code",
    code: "# ARCH-08",
  },
];

interface HoverExpandProps {
  images?: Skiper52Image[];
  className?: string;
  onSelectImage?: (image: Skiper52Image) => void;
}

export const HoverExpand_001 = ({
  images = DEFAULT_IMAGES,
  className,
  onSelectImage,
}: HoverExpandProps) => {
  const [activeImage, setActiveImage] = useState<number>(0);
  const [modalImage, setModalImage] = useState<Skiper52Image | null>(null);

  const handleCardClick = (image: Skiper52Image, index: number) => {
    if (activeImage === index) {
      setModalImage(image);
      onSelectImage?.(image);
    } else {
      setActiveImage(index);
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={cn("relative w-full max-w-7xl mx-auto px-2 sm:px-4", className)}
      >
        {/* Gallery Control Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs text-[var(--text-muted)] pb-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[var(--text-primary)] animate-pulse" />
            <span className="uppercase tracking-widest text-[var(--text-muted)]">
              Interactive Specimen Gallery ({images.length} Units)
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-[var(--text-muted)]">Hover card to expand • Click active for lightbox</span>
            <span className="px-3 py-1 glass-pill font-bold">
              [0{activeImage + 1} / 0{images.length}]
            </span>
          </div>
        </div>

        {/* Expandable Accordion Container with Rounded Corners */}
        <div className="w-full overflow-x-auto pb-4 scrollbar-none">
          <div className="flex items-center justify-center gap-3 min-w-[720px] lg:min-w-0 py-2">
            {images.map((image, index) => {
              const isActive = activeImage === index;
              return (
                <motion.div
                  key={index}
                  className="relative cursor-pointer overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-[var(--surface-container)] shadow-lg group hover:border-[var(--border-strong)] transition-all duration-300"
                  initial={{ width: "3.5rem", height: "22rem" }}
                  animate={{
                    width: isActive ? "26rem" : "4.5rem",
                    height: "26rem",
                  }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => handleCardClick(image, index)}
                  onHoverStart={() => setActiveImage(index)}
                >
                  {/* Subtle Top Indicator / Code Badge */}
                  <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between pointer-events-none">
                    <span
                      className={cn(
                        "px-2.5 py-1 text-[10px] font-mono tracking-wider rounded-full transition-all duration-300",
                        isActive
                          ? "bg-black/80 text-white backdrop-blur-md border border-white/20 shadow-md"
                          : "bg-black/60 text-white/70 backdrop-blur-sm"
                      )}
                    >
                      {image.code || `#0${index + 1}`}
                    </span>
                    {isActive && (
                      <span className="px-2.5 py-1 text-[10px] font-mono uppercase bg-[var(--text-primary)] text-[var(--surface)] tracking-widest flex items-center gap-1 rounded-full shadow-lg font-bold">
                        <Sparkles className="w-2.5 h-2.5" />
                        <span>Active</span>
                      </span>
                    )}
                  </div>

                  {/* Dark Gradient Overlay for Active Slide */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 z-10 bg-gradient-to-t from-black/95 via-black/40 to-transparent flex flex-col justify-end p-6 rounded-3xl"
                      >
                        <div className="space-y-1.5 transform transition-transform duration-300">
                          {image.category && (
                            <p className="text-[11px] font-mono uppercase tracking-widest text-[#CCCCCC] font-bold">
                              {image.category}
                            </p>
                          )}
                          <h4 className="text-xl font-bold tracking-tight text-white font-['SF_Pro_Display','Inter',sans-serif] leading-snug">
                            {image.title || image.alt}
                          </h4>
                          <p className="text-xs text-white/80 line-clamp-2 font-['Inter']">
                            {image.alt}
                          </p>

                          <div className="pt-3 flex items-center gap-3">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setModalImage(image);
                              }}
                              className="inline-flex items-center gap-1.5 px-4 py-2 bg-white text-black text-xs font-mono font-bold rounded-full hover:bg-neutral-200 transition-all shadow-md"
                            >
                              <Maximize2 className="w-3.5 h-3.5" />
                              <span>Full Specimen</span>
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Artwork Image */}
                  <img
                    src={image.src}
                    alt={image.alt}
                    className={cn(
                      "w-full h-full object-cover transition-transform duration-700 rounded-3xl",
                      isActive ? "scale-105" : "grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100"
                    )}
                    loading="lazy"
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Lightbox / High Res Modal with Rounded Corners */}
      <AnimatePresence>
        {modalImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-xl"
            onClick={() => setModalImage(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full glass-chromatic overflow-hidden shadow-2xl rounded-3xl border border-white/20"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/40 font-mono text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-red)]" />
                  <span className="font-bold uppercase tracking-wider">{modalImage.code || "SPECIMEN"}</span>
                  <span className="text-[var(--text-muted)]">— {modalImage.category || "VISUAL ARCHIVE"}</span>
                </div>
                <button
                  onClick={() => setModalImage(null)}
                  className="px-3 py-1 rounded-full bg-white/10 hover:bg-[var(--accent-red)] text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="max-h-[65vh] overflow-hidden bg-black/60 flex items-center justify-center p-4">
                <img
                  src={modalImage.src}
                  alt={modalImage.alt}
                  className="max-h-[60vh] w-auto object-contain rounded-2xl shadow-xl"
                />
              </div>

              <div className="p-6 space-y-2 bg-[var(--surface-container)] rounded-b-3xl">
                <h3 className="text-2xl font-bold font-['Hanken_Grotesk'] text-[var(--text-primary)]">
                  {modalImage.title || modalImage.alt}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] font-['Inter'] leading-relaxed">
                  {modalImage.alt}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export const Skiper52 = HoverExpand_001;
export default Skiper52;
