'use client';

import { useState, useEffect } from 'react';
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
import { CodeCursorTrail } from '@/components/UI/CodeCursorTrail';
import { ScrollRevealSection } from '@/components/UI/ScrollRevealSection';

export default function Home() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [trailEnabled, setTrailEnabled] = useState(true);

  // Initialize and persist user preference via localStorage
  useEffect(() => {
    try {
      const savedPreference = localStorage.getItem('codeCursorTrail');
      if (savedPreference !== null) {
        setTrailEnabled(savedPreference === 'on');
      }
    } catch {
      // fallback to default true
    }
  }, []);

  const handleToggleTrail = () => {
    setTrailEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('codeCursorTrail', next ? 'on' : 'off');
      } catch {
        // ignore
      }
      return next;
    });
  };

  return (
    <>
      {/* 1. Words Preloader */}
      <PortfolioPreloader brandName="JOHN KURIAN" />

      {/* 2. Fixed Vertical Scroll Progress Indicator */}
      <PortfolioScrollProgress />

      {/* 3. Apple-Grade Luminous Blue Glass Background with Scroll-Reactive Glow */}
      <AppleBlueGlassBackground />

      {/* 4. Interactive Code Cursor Trail (Skiper 18 Inspiration) */}
      <CodeCursorTrail
        enabled={trailEnabled}
        maxItems={10}
        distance={35}
        duration={1200}
      />

      <div className="min-h-screen bg-transparent text-[var(--text-primary)] transition-colors duration-400 font-['Inter'] relative selection:bg-[#FF1F1F] selection:text-white">
        {/* Header Navbar with Top Code Trail Toggle */}
        <NavbarSwiss
          onOpenResume={() => setIsResumeOpen(true)}
          trailEnabled={trailEnabled}
          onToggleTrail={handleToggleTrail}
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

          {/* Takshak '25 Event Direction with Scroll Reveal Transition */}
          <ScrollRevealSection id="leadership" delay={0.05}>
            <LeadershipCrowd />
          </ScrollRevealSection>

          {/* Spring Editorial Accordion: About / Education / Experience / Skills / Tech */}
          <ScrollRevealSection id="about-experience" delay={0.05}>
            <PortfolioAccordion />
          </ScrollRevealSection>

          {/* Direct Transmission & Commission Form with Scroll Reveal Transition */}
          <ScrollRevealSection id="contact" delay={0.05}>
            <ContactSwiss />
          </ScrollRevealSection>
        </main>

        {/* Curriculum Vitae Modal */}
        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />

        {/* Original Interactive Chime Curtain Final Section */}
        <InteractiveChimeCurtain />
      </div>
    </>
  );
}
