'use client';

export function AboutSwiss() {
  return (
    <section 
      id="about"
      className="w-full bg-black light:bg-white text-white light:text-black py-20 px-4 md:px-12 border-t border-b border-zinc-800 light:border-black transition-colors duration-300"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono-swiss text-[11px] font-bold text-[#b62226] tracking-widest uppercase">
            // ABOUT THE ARTIST &amp; DESIGNER
          </span>
          <div className="h-[1px] flex-1 bg-zinc-800 light:bg-zinc-300"></div>
          <span className="font-mono-swiss text-[10px] text-zinc-500 uppercase">
            SYSTEMIC METHODOLOGY
          </span>
        </div>

        {/* 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Column Left: Big Manifesto Statement */}
          <div className="lg:col-span-7">
            <h2 className="font-hanken text-3xl md:text-5xl lg:text-6xl font-extrabold uppercase leading-[1.05] tracking-tight mb-8">
              MERGING KERALA HERITAGE &amp; FOLK SYMBOLISM WITH BRUTALIST SWISS TYPOGRAPHY.
            </h2>
            <p className="font-sans text-zinc-300 light:text-zinc-700 text-base md:text-lg leading-relaxed mb-6 font-light">
              I am John Kurian, a Creative Art Director, Visual Artist, and Concept Designer based in Kerala, India. My practice bridges the visceral energy of traditional ritual art forms—such as North Kerala’s Theyyam—with modern digital product interfaces and rigid International Typographic Style (Swiss Design).
            </p>
            <p className="font-sans text-zinc-400 light:text-zinc-600 text-sm md:text-base leading-relaxed font-light">
              By imposing strict mathematical grids over organic hand-drawn digital paintings, watercolor textures, and automotive concept poster layouts, I engineer visual experiences that demand attention and evoke timeless editorial authority.
            </p>
          </div>

          {/* Column Right: Principles & Technical Stack */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {/* Core Pillars */}
            <div className="p-6 border border-zinc-800 light:border-black bg-zinc-950 light:bg-zinc-50">
              <h3 className="font-mono-swiss text-xs font-bold text-[#b62226] tracking-widest uppercase mb-4">
                CORE DESIGN PILLARS
              </h3>
              <ul className="space-y-4">
                <li className="border-b border-zinc-900 light:border-zinc-200 pb-3">
                  <span className="font-mono-swiss text-xs font-bold text-white light:text-black">01 // GRID RIGOR:</span>
                  <p className="font-sans text-xs text-zinc-400 light:text-zinc-600 mt-1">Mathematical multi-column alignment ensuring clarity and editorial hierarchy across desktop and mobile displays.</p>
                </li>
                <li className="border-b border-zinc-900 light:border-zinc-200 pb-3">
                  <span className="font-mono-swiss text-xs font-bold text-white light:text-black">02 // VISUAL IMPACT:</span>
                  <p className="font-sans text-xs text-zinc-400 light:text-zinc-600 mt-1">High-contrast black &amp; white structures punctuated by deep crimson and vibrant lime accents.</p>
                </li>
                <li>
                  <span className="font-mono-swiss text-xs font-bold text-white light:text-black">03 // CULTURAL RESONANCE:</span>
                  <p className="font-sans text-xs text-zinc-400 light:text-zinc-600 mt-1">Translating regional folk arts and Malayalam typography into modern global design systems.</p>
                </li>
              </ul>
            </div>

            {/* Technical Tooling */}
            <div>
              <h3 className="font-mono-swiss text-xs font-bold text-zinc-400 light:text-zinc-600 tracking-widest uppercase mb-3">
                CREATIVE TOOLKIT &amp; STACK
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  'Figma UI/UX',
                  'Procreate Digital Art',
                  'Adobe Photoshop',
                  'Adobe Illustrator',
                  'Concept Sketching',
                  'Brutalist Layouts',
                  'Next.js 14',
                  'React & TypeScript',
                  'Tailwind CSS',
                  'Editorial Typography'
                ].map((tool, index) => (
                  <span
                    key={index}
                    className="font-mono-swiss text-[10px] bg-zinc-900 light:bg-zinc-200 text-zinc-300 light:text-zinc-800 border border-zinc-800 light:border-zinc-300 px-3 py-1.5 uppercase"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
