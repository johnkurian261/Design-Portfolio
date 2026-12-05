import { DESIGNER_DATA } from '@/data/designerData';
import { SectionHead } from './SectionHead';

const DETAILS: Record<string, string[]> = {
  'Telei Design Head': ['Designed the official Telei logo in Illustrator.', 'Made visual designs and graphic assets for the event team.'],
  'Creative Contributor': ['Made posters and graphics for school events.', 'Edited school videos and presentation cuts.'],
};

export function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <span id="leadership" aria-hidden="true" />
      <div className="wrap">
        <SectionHead id="experience-title" title="Where I learned it" code="EXP">
          Design work for my college and my school, before and alongside the degree.
        </SectionHead>
        <ol className="rows">
          {DESIGNER_DATA.experience.map((e) => (
            <li className="row grid" key={e.role}>
              <p className="row__when t-meta">{e.period}</p>
              <div className="row__what">
                <h3>{e.role}</h3>
                <p className="t-small">{e.organization}</p>
              </div>
              <div className="row__desc">
                <ul className="t-body">
                  {(DETAILS[e.role] ?? [e.description]).map((d) => <li key={d}>{d}</li>)}
                </ul>
                <ul className="tools" aria-label="Skills">
                  {e.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
