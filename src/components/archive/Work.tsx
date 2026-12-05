import { DESIGNER_DATA } from '@/data/designerData';
import { Code } from './Code';
import { Film } from './Film';
import { LineStudy } from './LineStudy';
import { SectionHead } from './SectionHead';

const byId = (id: string) => {
  const p = DESIGNER_DATA.creativeProjects.find((x) => x.id === id);
  if (!p) throw new Error(`missing project ${id}`);
  return p;
};

function No({ n }: { n: string }) {
  return (
    <p className="entry__no t-num" aria-hidden="true">
      {n}
      <Code text={n} />
    </p>
  );
}

function Facts({ items }: { items: [string, string][] }) {
  return (
    <dl className="entry__facts">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Tools({ list }: { list: string[] }) {
  return (
    <ul className="tools" aria-label="Tools">
      {list.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
}

function Title({ title, year, sub, id }: { title: string; year: string; sub: string; id?: string }) {
  return (
    <div className="entry__title">
      <h3 className="t-h3" id={id}>{title}</h3>
      <p className="t-meta">{year}, {sub}</p>
    </div>
  );
}

export function Work() {
  const blinkly = byId('blink-translator');
  const lokha = byId('lokha-animation');
  const telei = byId('telei-branding');
  const web = byId('antigravity-experiments');
  const framer = byId('framer-portfolio-specimens');
  const ksrtc = byId('ksrtc-sree-suraksha-logo');
  const water = byId('water-dispenser-design');

  return (
    <section className="section" aria-labelledby="work-title" id="work">
      <span id="projects" aria-hidden="true" />
      <div className="wrap">
        <SectionHead id="work-title" title="Work, filed" code="WORK">
          Seven pieces from 2024 and 2025: a tool, two marks, an animation, a mechanism and two sets of studies.
        </SectionHead>

        {/* 01 · Blinkly */}
        <article className="entry e-blinkly grid" id="blinkly" aria-labelledby="t-blinkly">
          <No n="01" />
          <div className="entry__body">
            <div className="entry__title">
              <h3 className="t-h3" id="t-blinkly">Blinkly turns eye blinks into text</h3>
              <p className="t-meta">{blinkly.year}, computer vision and web</p>
            </div>
            <figure>
              <div className="plate shot">
                <img src="/images/work/blinkly.webp" width={1024} height={443} alt="Blinkly's screen: the camera view on the left, and panels for the current Morse sequence, word predictions and translated text on the right" loading="lazy" decoding="async" />
                <Code text="BLINK" className="shot__code" />
              </div>
            </figure>
            <p className="t-lede">
              A web app for talking without hands. The camera watches your eyes, tells a deliberate blink from a natural one, turns the blinks into Morse, the Morse into text, and suggests the next word.
            </p>
            <Facts items={[
              ['The problem', 'Someone with limited mobility needs to write without touching anything, so a deliberate Morse blink has to be told apart from an involuntary one.'],
              ['How it works', 'Facial landmarks and the eye aspect ratio, measured live; a Morse state machine with its own timing thresholds; word suggestions on top.'],
              ['Where it is', 'Live on Vercel. It runs in the browser, with nothing to install.'],
            ]} />
            <Tools list={['Next.js', 'TypeScript', 'Computer vision', 'Vercel']} />
            <div className="entry__links">
              {blinkly.liveUrl && <a className="btn" href={blinkly.liveUrl} target="_blank" rel="noreferrer">Try Blinkly<span className="sr-only"> (opens in a new tab)</span></a>}
              {blinkly.githubUrl && <a className="btn btn--ghost" href={blinkly.githubUrl} target="_blank" rel="noreferrer">Source on GitHub<span className="sr-only"> (opens in a new tab)</span></a>}
            </div>
          </div>
        </article>

        {/* 02 · KSRTC */}
        <article className="entry e-ksrtc grid" aria-labelledby="t-ksrtc">
          <No n="02" />
          <div className="entry__text">
            <Title id="t-ksrtc" title="Sree Suraksha seal for KSRTC" year={ksrtc.year} sub="logo and identity" />
            <p className="t-body">
              A seal for the Kerala State Road Transport Corporation&apos;s Sree Suraksha bus initiative for women&apos;s safety. A woman&apos;s profile, the road drawn as contour lines, the hills, and the colours of the flag, held in a circle of lettering.
            </p>
            <Facts items={[
              ['The brief', 'One mark that reads as public transport and as women’s safety at once.'],
              ['The work', 'Built the emblem geometry, drew the silhouettes as vectors, set the circular lettering, and balanced the colours for bus decals and screens.'],
              ['Delivered', 'A vector emblem that holds from a bus wrap down to a letterhead.'],
            ]} />
            <Tools list={ksrtc.tools.slice(0, 2)} />
          </div>
          <figure className="seals">
            <div className="seal"><img src="/images/work/ksrtc-seal.webp" width={1400} height={1400} alt="The Sree Suraksha seal: a woman's profile beside contour lines, saffron above and green below, ringed by the words Kerala State Road Transport Corporation" loading="lazy" decoding="async" /></div>
            <div className="seal"><img src="/images/work/ksrtc-priyadharshini.webp" width={1400} height={1400} alt="A second seal: a bus front marked KSRTC whose side forms a woman's profile, ringed by K.S.R.T.C and Priyadharshini" loading="lazy" decoding="async" /></div>
            <figcaption className="t-meta" style={{ gridColumn: '1 / -1' }}>The Sree Suraksha seal, and a second seal on the same idea, built around a bus front.</figcaption>
          </figure>
        </article>

        {/* 03 · Telei */}
        <article className="entry e-telei grid" aria-labelledby="t-telei">
          <div className="telei-band">
            <figure className="telei-band__mark">
              <img src="/images/work/telei-mark.webp" width={1024} height={682} alt="The Telei logo in copper on black: a ring around a sharp letter e, with three blade-like strokes trailing to the right" loading="lazy" decoding="async" />
            </figure>
            <figure className="telei-band__posters">
              <img src="/images/work/telei-posters.webp" width={739} height={1600} alt="The telei_25 Instagram grid: posters with race cars, bold type and the number 25" loading="lazy" decoding="async" />
              <figcaption className="t-meta">Telei 25 posters, as they ran on the event&apos;s Instagram.</figcaption>
            </figure>
            <div className="telei-band__text">
              <No n="03" />
              <Title id="t-telei" title="Telei, the college event’s mark" year={telei.year} sub="logo and identity" />
              <p className="t-body">
                In my third year I became Telei Design Head. I drew the event&apos;s official logo in Illustrator and made the graphics for its print and digital material.
              </p>
              <Tools list={telei.tools} />
            </div>
          </div>
        </article>

        {/* 04 · Lokha */}
        <article className="entry e-lokha grid" aria-labelledby="t-lokha">
          <No n="04" />
          <div className="entry__text">
            <Title id="t-lokha" title="An animation after Lokha" year={lokha.year} sub="AI animation" />
            <p className="t-body">
              An animation made with AI, after the visual mood of the film Lokha. A test of Stable Diffusion workflows, prompt structure and video generation as a way to tell a story.
            </p>
            <Tools list={lokha.tools} />
          </div>
          <Film src="/videos/fire.mp4" poster="/images/work/lokha-poster.webp" label="The Lokha-inspired AI animation: fire" />
        </article>

        {/* 05 · Water dispenser */}
        <article className="entry e-water grid" aria-labelledby="t-water">
          <No n="05" />
          <div className="entry__text">
            <Title id="t-water" title="A water can that does not spill" year={water.year} sub="CAD and mechanical design" />
            <p className="t-body">
              A gravity dispenser for standard 20-litre cans. A valve inside the can seals it while it is turned over and set down, so nothing spills on the way in, and it still fits the dispensers people already own.
            </p>
            <Tools list={['Autodesk Fusion 360', 'Assembly design', 'Sectional analysis', 'Engineering drawings']} />
          </div>
          <figure className="drawing">
            <LineStudy />
            <figcaption className="t-meta">A line study of the mechanism. Point at or touch the dispenser: the can comes down, and the probe opens its valve.</figcaption>
            <div className="plate"><img src="/images/work/water-dispenser.webp" width={1024} height={337} alt="Fusion 360 render: the clear 20-litre can beside the sealing cap with its internal valve" loading="lazy" decoding="async" /></div>
          </figure>
          <Facts items={[
            ['The problem', 'Water spills when a 20-litre can is turned over and seated, and a fix has to fit the dispensers already in use.'],
            ['The work', 'Designed the sealing valve, modelled the full assembly, ran sectional and fit analyses, and drew the parts for manufacture.'],
            ['Where it is', 'A complete CAD assembly with sections and drawings, ready for a physical prototype.'],
          ]} />
        </article>

        {/* 06 · Web and AI experiments */}
        <article className="entry e-web grid" aria-labelledby="t-web">
          <No n="06" />
          <div className="entry__text">
            <Title id="t-web" title="Side projects: an idea, then a build" year={web.year} sub="web and AI experiments" />
            <p className="t-body">{DESIGNER_DATA.sideProjects.summary}</p>
            <ul className="t-small">
              {DESIGNER_DATA.sideProjects.domains.map((d) => <li key={d}>{d}</li>)}
            </ul>
            <Tools list={web.tools} />
          </div>
          <figure className="tall">
            <div className="plate"><img src="/images/work/web-experiment.webp" width={1000} height={1500} alt="A side-project interface: an Indian Railways ticket booking page with search fields, service tiles and a footer" loading="lazy" decoding="async" /></div>
          </figure>
        </article>

        {/* 07 · Framer */}
        <article className="entry e-framer grid" aria-labelledby="t-framer">
          <No n="07" />
          <div className="entry__text">
            <Title id="t-framer" title="Layout studies in Framer" year={framer.year} sub="web design" />
            <p className="t-body">Portfolio concepts and layout experiments in Framer, working out balance, responsive structure and type.</p>
            <Tools list={framer.tools} />
          </div>
        </article>
      </div>
    </section>
  );
}
