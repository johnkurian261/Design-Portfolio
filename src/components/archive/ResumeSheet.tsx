'use client';

import { forwardRef } from 'react';
import { DESIGNER_DATA } from '@/data/designerData';

/** The résumé as a sheet: the same facts as resume.pdf, printable, with the PDF one click away. */
export const ResumeSheet = forwardRef<HTMLDialogElement>(function ResumeSheet(_props, ref) {
  const d = DESIGNER_DATA;
  const close = () => (ref as React.RefObject<HTMLDialogElement>)?.current?.close();

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="cv-name"
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
    >
      <div className="sheet__bar">
        <p className="t-meta">Résumé</p>
        <div>
          <a className="btn btn--small" href="/resume.pdf" download="John_Kurian_Resume.pdf">Download PDF</a>
          <button type="button" className="btn btn--ghost btn--small" onClick={() => window.print()}>Print</button>
          <button type="button" className="btn btn--ghost btn--small" onClick={close} autoFocus>Close</button>
        </div>
      </div>
      <div className="sheet__body">
        <section>
          <h2 className="t-h3" id="cv-name">{d.name}</h2>
          <p className="t-small">{d.roleTitle}, {d.location}</p>
          <p className="t-small"><a className="link" href={`mailto:${d.email}`}>{d.email}</a></p>
          <p className="t-body">{d.about.intro}</p>
        </section>
        <section>
          <h3>Education</h3>
          <h4>{d.education.degree}</h4>
          <p className="t-small">Fourth year. Focus on technology, design and artificial intelligence.</p>
        </section>
        <section>
          <h3>Skills and tools</h3>
          <div className="sheet__cols">
            <div><h4>Programming</h4><p className="t-small">{d.programming.languages.join(', ')}</p></div>
            <div><h4>Design and media</h4><p className="t-small">{d.design.tools.join(', ')}</p></div>
            <div><h4>AI and prompting</h4><p className="t-small">{[...d.ai.regularTools, 'Stable Diffusion', 'local models'].join(', ')}</p></div>
          </div>
        </section>
        <section>
          <h3>Experience</h3>
          <div className="sheet__cols">
            {d.experience.map((e) => (
              <div key={e.role}>
                <p className="t-meta">{e.period}</p>
                <h4>{e.role}</h4>
                <p className="t-small">{e.description}</p>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h3>Selected projects</h3>
          <div className="sheet__cols">
            {d.creativeProjects.slice(0, 6).map((p) => (
              <div key={p.id}>
                <p className="t-meta">{p.year}</p>
                <h4>{p.title}</h4>
              </div>
            ))}
          </div>
        </section>
      </div>
    </dialog>
  );
});
