import { DESIGNER_DATA } from '@/data/designerData';
import { SectionHead } from './SectionHead';

export function About() {
  const d = DESIGNER_DATA;
  const shelves: { title: string; items: string[] }[] = [
    { title: 'Code', items: d.programming.languages },
    { title: 'Design and media', items: d.design.tools },
    { title: 'AI, every day', items: d.ai.regularTools },
    { title: 'AI, experimenting', items: [...d.ai.experimentation, 'Prompt writing for sites, animation and images'] },
  ];

  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <span id="about-experience" aria-hidden="true" />
      <div className="wrap">
        <SectionHead id="about-title" title="About" code="JK" />
        <div className="grid" style={{ rowGap: 32 }}>
          <p className="about__statement">
            I study data science and spend the rest of my time designing. When I get an idea, I usually build it as a side project to see if it works. Not all of them do. Each one teaches me a new tool.
          </p>
          <div className="about__aside">
            <p className="t-meta">Studying</p>
            <p className="t-small">{d.education.degree}, fourth year</p>
            <p className="t-meta">Based in</p>
            <p className="t-small">{d.location}</p>
            <p className="t-meta">Away from the screen</p>
            <p className="t-small">Cooking, and more designing</p>
          </div>
        </div>
        <div className="shelf grid">
          {shelves.map((s) => (
            <div className="shelf__col" key={s.title}>
              <h3>{s.title}</h3>
              <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
