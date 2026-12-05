'use client';

import { useRef } from 'react';
import { SiteHeader } from './SiteHeader';
import { Hero } from './Hero';
import { Work } from './Work';
import { Drawings } from './Drawings';
import { Experience } from './Experience';
import { About } from './About';
import { Contact } from './Contact';
import { ResumeSheet } from './ResumeSheet';
import { Code } from './Code';

export function Site() {
  const cv = useRef<HTMLDialogElement>(null);
  const openResume = () => cv.current?.showModal();

  return (
    <>
      <a className="skip" href="#work">Skip to the work</a>
      <div id="top" />
      <SiteHeader onOpenResume={openResume} />
      <main>
        <Hero onOpenResume={openResume} />
        <Work />
        <Drawings />
        <Experience />
        <About />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="wrap site-footer__bar">
          <p className="wordmark">
            <span>John Kurian</span>
            <Code text="JK" />
          </p>
          <nav aria-label="Footer">
            <a href="#work">Work</a>
            <a href="#drawings">Drawings</a>
            <a href="#contact">Contact</a>
            <a href="https://github.com/johnkurian261" target="_blank" rel="noreferrer">GitHub<span className="sr-only"> (opens in a new tab)</span></a>
            <a href="#top">Back to top</a>
          </nav>
          <p className="t-meta">© 2026 John Kurian</p>
        </div>
      </footer>
      <ResumeSheet ref={cv} />
    </>
  );
}
