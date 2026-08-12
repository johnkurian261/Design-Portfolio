'use client';

import { useState } from 'react';
import { NavbarSwiss } from '@/components/layout/NavbarSwiss';
import { HeroSwiss } from '@/components/sections/HeroSwiss';
import { ProjectsSwiss } from '@/components/sections/ProjectsSwiss';
import { GallerySwiss } from '@/components/sections/GallerySwiss';
import { LeadershipCrowd } from '@/components/sections/LeadershipCrowd';
import { PortfolioAccordion } from '@/components/sections/PortfolioAccordion';
import { ContactSwiss } from '@/components/sections/ContactSwiss';
import { InteractiveChimeCurtain } from '@/components/sections/InteractiveChimeCurtain';
import { ResumeModal } from '@/components/UI/ResumeModal';
import { PortfolioPreloader } from '@/components/UI/PortfolioPreloader';
import { PortfolioScrollProgress } from '@/components/UI/PortfolioScrollProgress';
import { AppleBlueGlassBackground } from '@/components/UI/AppleBlueGlassBackground';
import { ScrollRevealSection } from '@/components/UI/ScrollRevealSection';

export default function Home() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <>
      {/* 1. Words Preloader */}
      <PortfolioPreloader brandName="JOHN KURIAN" />

      {/* 2. Fixed Vertical Scroll Progress Indicator */}
      <PortfolioScrollProgress />

      {/* 3. Apple-Grade Luminous Blue Glass Background with Scroll-Reactive Glow */}
      <AppleBlueGlassBackground />

      <div className="min-h-screen bg-transparent text-[var(--text-primary)] transition-colors duration-400 font-['Inter'] relative selection:bg-[#FF1F1F] selection:text-white">
        {/* Header Navbar */}
        <NavbarSwiss
          onOpenResume={() => setIsResumeOpen(true)}
        />

        <main>
          {/* Monumental Brutalist Hero Section with Uncapped Typography & Parallax */}
          <HeroSwiss onOpenResume={() => setIsResumeOpen(true)} />

          {/* 3D Coverflow Case Studies with Scroll Reveal Transition */}
          <ScrollRevealSection id="projects" delay={0.05}>
            <ProjectsSwiss />
          </ScrollRevealSection>

          {/* Expandable Visual Specimens with Scroll Reveal Transition */}
          <ScrollRevealSection id="gallery" delay={0.05}>
            <GallerySwiss />
          </ScrollRevealSection>

          {/* School & College Experience Direction */}
          <ScrollRevealSection id="leadership" delay={0.05}>
            <LeadershipCrowd />
          </ScrollRevealSection>

          {/* Spring Editorial Accordion Architecture */}
          <ScrollRevealSection id="about-experience" delay={0.05}>
            <PortfolioAccordion />
          </ScrollRevealSection>

          {/* Modern Transmission Form */}
          <ScrollRevealSection id="contact" delay={0.05}>
            <ContactSwiss />
          </ScrollRevealSection>

          {/* 風鈴 (Fūrin) Interactive Chime Curtain: Japanese Pagoda Character Roof with Verlet Physics */}
          <InteractiveChimeCurtain />
        </main>
      </div>

      {/* 5. Minimalist Curriculum Vitae Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </>
  );
}
