'use client';

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { cn } from '@/lib/utils';

export interface CoverflowProject {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  src: string;
  alt: string;
  tagline: string;
  tags?: string[];
  metrics?: { label: string; value: string }[];
}

const DEFAULT_COVERFLOW_ITEMS: CoverflowProject[] = [
  {
    id: 'ksrtc-rebrand',
    title: 'KSRTC Brand System',
    subtitle: 'State Transit Identity Re-architecture',
    category: 'Brand & Visual Identity',
    year: '2024',
    src: '/images/projects/ksrtc-logo.png',
    alt: 'KSRTC Emblem Identity & Bus Livery Redesign',
    tagline: "Modernizing Kerala's public transit heritage through aerodynamic heraldry.",
    tags: ['Branding', 'Typography', 'Vector System', 'Transit UX'],
    metrics: [
      { label: 'Livery Scalability', value: '100%' },
      { label: 'Iconography Set', value: '24 Units' },
    ],
  },
  {
    id: 'takshak-25',
    title: "TAKSHAK '25 Telei",
    subtitle: 'Flagship Automobile Showcase',
    category: 'Design Direction',
    year: '2025',
    src: '/images/artworks/art-3.jpeg',
    alt: 'Takshak 25 Event Direction & Digital Assets',
    tagline: 'Kinetic visual direction and digital portals for premier auto expo.',
    tags: ['Event UI', 'Brand System', 'Poster Series', 'Media Pipeline'],
    metrics: [
      { label: 'Footfall Reach', value: '15K+' },
      { label: 'Assets Delivered', value: '80+' },
    ],
  },
  {
    id: 'morse-signal',
    title: 'ESP32 Signal Suite',
    subtitle: 'Hardware Telemetry & Morse Playground',
    category: 'Creative Technology',
    year: '2024',
    src: '/images/artworks/art-5.jpeg',
    alt: 'ESP32 Morse & Telemetry Dashboard',
    tagline: 'Bridging embedded C firmware with real-time web audio signal rendering.',
    tags: ['IoT', 'Web Audio', 'ESP32', 'Signal Processing'],
    metrics: [
      { label: 'Audio Synthesis', value: '700Hz WPM' },
      { label: 'Latency', value: '<15ms' },
    ],
  },
  {
    id: 'theyyam-monolith',
    title: 'Theyyam Monolith',
    subtitle: 'Digital Folk Art Series',
    category: 'Digital Illustration',
    year: '2024',
    src: '/images/artworks/art-1.jpeg',
    alt: 'Theyyam Folk Art Ritual Specimen',
    tagline: 'Parametric geometry applied to centuries-old ritual performance art.',
    tags: ['Digital Art', 'Vector Mesh', 'Ritual Iconography'],
    metrics: [
      { label: 'Specimens', value: '6 Editions' },
      { label: 'Print Res', value: '8K 600DPI' },
    ],
  },
  {
    id: 'monochrome-vault',
    title: 'Monochrome Vault',
    subtitle: 'Brutalist Web Layout Specimen',
    category: 'UI/UX Engineering',
    year: '2024',
    src: '/images/artworks/art-7.png',
    alt: 'Brutalist Web Layout Architecture',
    tagline: 'Pure 0px border-box geometry and International Typographic hierarchy.',
    tags: ['Swiss Design', 'CSS Architecture', 'Design Tokens'],
    metrics: [
      { label: 'Contrast Ratio', value: '21:1' },
      { label: 'Grid Columns', value: '12 Asym' },
    ],
  },
  {
    id: 'spatial-crime',
    title: 'Spatial Crime Visualizer',
    subtitle: 'K-Means Analytics Dashboard',
    category: 'ML Analytics & GIS',
    year: '2024',
    src: '/images/artworks/art-6.jpg',
    alt: 'Crime Cluster Hotspot Analysis',
    tagline: 'Surfacing spatio-temporal crime patterns with machine learning.',
    tags: ['Python', 'K-Means', 'Data Viz', 'GIS'],
    metrics: [
      { label: 'Dataset Rows', value: '10K+' },
      { label: 'Speed', value: '<200ms' },
    ],
  },
];

interface Carousel001Props {
  items?: CoverflowProject[];
  className?: string;
  showPagination?: boolean;
  showNavigation?: boolean;
  loop?: boolean;
  autoplay?: boolean;
  spaceBetween?: number;
  onSelectProject?: (item: CoverflowProject) => void;
}

export const Carousel_001 = ({
  items = DEFAULT_COVERFLOW_ITEMS,
  className,
  showPagination = true,
  showNavigation = true,
  loop = true,
  autoplay = false,
  spaceBetween = 24,
  onSelectProject,
}: Carousel001Props) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [swiperInstance, setSwiperInstance] = useState<any>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className={cn('w-full max-w-6xl mx-auto relative py-6 select-none overflow-hidden', className)}>
      <style>{`
        .Carousal_001 {
          width: 100% !important;
          padding-top: 20px !important;
          padding-bottom: 50px !important;
        }
        .Carousal_001 .swiper-wrapper {
          align-items: center;
        }
        .Carousal_001 .swiper-slide {
          transition: transform 0.4s ease, opacity 0.4s ease !important;
          display: flex;
          justify-content: center;
        }
        .Carousal_001 .swiper-pagination {
          bottom: 4px !important;
        }
        .Carousal_001 .swiper-pagination-bullet {
          background: var(--text-muted) !important;
          opacity: 0.3;
          width: 8px;
          height: 8px;
          border-radius: 9999px !important;
          transition: all 0.3s ease;
        }
        .Carousal_001 .swiper-pagination-bullet-active {
          background: var(--text-primary) !important;
          opacity: 1;
          width: 24px;
          border-radius: 9999px !important;
        }
      `}</style>

      {/* Client-mounted Swiper 3D Coverflow */}
      {isClient ? (
        <Swiper
          onSwiper={setSwiperInstance}
          observer={true}
          observeParents={true}
          watchSlidesProgress={true}
          spaceBetween={spaceBetween}
          autoplay={
            autoplay
              ? {
                  delay: 3500,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }
              : false
          }
          effect="coverflow"
          grabCursor={true}
          centeredSlides={true}
          loop={loop}
          slidesPerView={1.2}
          breakpoints={{
            640: { slidesPerView: 1.6, spaceBetween: 24 },
            1024: { slidesPerView: 2.2, spaceBetween: 30 },
            1280: { slidesPerView: 2.4, spaceBetween: 36 },
          }}
          coverflowEffect={{
            rotate: 0,
            slideShadows: false,
            stretch: 0,
            depth: 100,
            modifier: 2.2,
          }}
          pagination={
            showPagination
              ? {
                  clickable: true,
                }
              : false
          }
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          className="Carousal_001"
          modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
        >
          {items.map((item, index) => {
            const isCurrent = activeIndex === index;
            return (
              <SwiperSlide
                key={item.id || index}
                className="select-none p-2 !h-auto"
              >
                <div
                  onClick={() => onSelectProject?.(item)}
                  className={cn(
                    'w-full max-w-[420px] rounded-3xl border transition-all duration-400 overflow-hidden flex flex-col justify-between cursor-pointer bg-[var(--surface-container)] backdrop-blur-2xl shadow-xl',
                    isCurrent
                      ? 'border-[var(--text-primary)] shadow-2xl ring-1 ring-[var(--text-primary)]/30 scale-100'
                      : 'border-[var(--border-hairline)] opacity-75 scale-95 hover:opacity-95'
                  )}
                >
                  {/* Image Frame */}
                  <div className="relative h-52 sm:h-60 w-full overflow-hidden rounded-t-3xl bg-black">
                    <img
                      className={cn(
                        'h-full w-full object-cover transition-transform duration-700',
                        isCurrent ? 'scale-105' : 'scale-100 grayscale brightness-90'
                      )}
                      src={item.src}
                      alt={item.alt}
                      loading="eager"
                    />
                    {/* Top Badge */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                      <span className="px-3 py-1 text-[10px] font-mono tracking-widest uppercase rounded-full bg-black/80 text-white backdrop-blur-md border border-white/20">
                        {item.category}
                      </span>
                      <span className="px-2.5 py-0.5 text-[10px] font-mono bg-[var(--text-primary)] text-[var(--surface)] font-bold rounded-full shadow-md">
                        {item.year}
                      </span>
                    </div>
                  </div>

                  {/* Content Box */}
                  <div className="p-5 sm:p-6 space-y-3 rounded-b-3xl">
                    <div className="space-y-1">
                      <h3 className="text-xl font-bold font-['SF_Pro_Display','Inter',sans-serif] tracking-tight text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      <p className="text-xs font-mono text-[var(--text-muted)]">
                        {item.subtitle}
                      </p>
                    </div>

                    <p className="text-xs font-['SF_Pro_Text','Inter',sans-serif] text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                      {item.tagline}
                    </p>

                    {/* Tags */}
                    {item.tags && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.tags.slice(0, 3).map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-0.5 text-[10px] font-mono rounded-full border border-[var(--border-hairline)] text-[var(--text-muted)] bg-[var(--surface-container-high)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Action Link */}
                    <div className="pt-3 flex items-center justify-between text-xs font-mono border-t border-[var(--border-hairline)]">
                      <span className="text-[10px] text-[var(--text-muted)] uppercase">
                        SPECIMEN #{index + 1 < 10 ? `0${index + 1}` : index + 1}
                      </span>
                      <span className="flex items-center gap-1 font-bold text-[var(--text-primary)] hover:underline">
                        <span>INSPECT CASE STUDY</span>
                        <ExternalLink className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      ) : (
        /* SSR Initial Loading Placeholders */
        <div className="w-full flex items-center justify-center gap-4 overflow-hidden py-10">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="w-[360px] h-[440px] rounded-3xl bg-[var(--surface-container)] border border-[var(--border-hairline)] animate-pulse shrink-0"
            />
          ))}
        </div>
      )}

      {/* Centered Navigation Controls */}
      {showNavigation && (
        <div className="flex items-center justify-center gap-4 mt-2">
          <button
            type="button"
            onClick={() => swiperInstance?.slidePrev()}
            aria-label="Previous Slide"
            className="w-10 h-10 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-container)] hover:bg-[var(--text-primary)] hover:text-[var(--surface)] flex items-center justify-center transition-all cursor-pointer shadow-md text-[var(--text-primary)]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="px-4 py-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-container)] text-xs font-mono text-[var(--text-muted)]">
            3D COVERFLOW • <span className="text-[var(--text-primary)] font-bold">SLIDE {activeIndex + 1}/{items.length}</span>
          </div>
          <button
            type="button"
            onClick={() => swiperInstance?.slideNext()}
            aria-label="Next Slide"
            className="w-10 h-10 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-container)] hover:bg-[var(--text-primary)] hover:text-[var(--surface)] flex items-center justify-center transition-all cursor-pointer shadow-md text-[var(--text-primary)]"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};

export const Skiper47 = Carousel_001;
export default Skiper47;
