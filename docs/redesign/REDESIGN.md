# Portfolio redesign: the archive filed in Morse

Branch `redesign/studio-reinvention`. The site as it was is kept on `backup/antigravity-original` (that branch also commits the work in progress that was uncommitted on `main`: the KSRTC and water dispenser entries and `generate_resume_pdf.js`).

## Before and after

- `compare-desktop-fold.png`: the first screen at 1440px
- `compare-desktop-full.png`: the whole page at 1440px
- `compare-mobile-full.png`: the whole page on a phone
- `after-fold-1440.png`, `after-fold-390.png`, `after-dark-fold-1440.png`: the new first screen, light, phone and dark

## Five directions, and the one chosen

| Direction | What it would have been | Why it lost or won |
| --- | --- | --- |
| Experimental editorial magazine | Issues, big serif heads, pull quotes | The work is mostly marks and tools, not essays. A magazine needs words John has not written yet |
| Interactive art exhibition | Rooms, wall labels, a gallery walk | Fits the drawings, but turns Blinkly and the CAD into wall pieces and hides what they do |
| Cinematic creative developer | Dark, video-led, full-screen scenes | Only one moving asset (an 8-second clip). It would be thin and slow |
| Generative playground | Toys and generative sketches | Fun, but the actual work would become decoration around the toys |
| **Modernist design archive** | Catalogue numbers, wide grotesk, hairline rules, each piece filed | **Chosen.** A student's varied body of work (logos, seals, posters, an app, a CAD part, AI images) reads honestly as a catalogue, and the seals and marks are at home in a Swiss-style archive |

The archive has one rule that makes it John's and no one else's: every piece is filed under its name in Morse code, the code Blinkly reads from eye blinks. Dots and dashes are the only ornament on the site, and red is the colour of a signal being sent.

## The signature interaction: the signal key

In the first screen, next to the name, is a round red key. Tap it for a dot, hold it for a dash, and pause to end the letter. The letters decode live into the readout. It works with a mouse, a finger, or Space and Enter on the keyboard, with an optional tone (off by default). A collapsible chart gives the alphabet.

The name above it is set letter by letter, each letter standing on its own Morse code. On arrival the name sends itself once, each letter's code lighting red in turn, then stops; hovering a letter lights its code. With reduced motion the name stays still.

It is the same idea as Blinkly, felt with a finger in two seconds, and it links to the Blinkly entry.

A second interaction belongs to the water dispenser entry: a Hairline line drawing of the can and dispenser. Bring the pointer to the dispenser (or touch it) and the can lowers onto the probe, which opens its valve. Move away and it lifts and seals. It explains the mechanism without a word.

## Design system

- **Type.** Archivo for everything, using its width axis as the hierarchy: the name at width 125, heads at 108 to 118, body at 100, meta at 82, catalogue numbers at 62. One family, one voice. JetBrains Mono appears only in the Morse readout. Both are self-hosted through `next/font`, so there is no Google Fonts request and no layout jump.
- **Colour.** Paper `#ecece7`, ink `#121212`, two greys for secondary and muted text, hairline rules at 14% ink. One signal colour, vermilion `#ef4d2e`, used only for Morse marks, the key and hover. Two fixed dark grounds: the Telei band (black, because the copper mark is photographed on black) and the contact band. A full dark theme swaps the same tokens.
- **Composition.** A 12-column grid capped at 1360px. Entries hang off a two-column margin that holds the catalogue number and its code. Each project has its own composition: Blinkly wide, the KSRTC seals paired on paper, Telei as a black band, Lokha as a strip of film, the dispenser as drawing and render, the side projects as a tall plate, Framer as a text note.
- **Details.** Radii of 4 to 6px, no shadows, no glass, no pills. Buttons are 48px tall, tools 40px.
- **Motion.** One easing curve. The name sends itself once; the KSRTC seals turn a few degrees as they scroll past (pure CSS, Chrome only, off with reduced motion); the film plays muted in view with a pause button; the dispenser drawing answers the pointer. Nothing loops by itself, nothing hijacks scrolling.

## Content

Every fact comes from `src/data/designerData.ts`, the README or the old components. Copy was rewritten to plain, first-person sentences. What changed in meaning:

- Removed "Response time < 24 hours" (a promise nobody verified) and Blinkly's "high recognition accuracy" (nothing measured it). Blinkly is described as live on Vercel, nothing to install.
- The water dispenser outcome says "ready for a physical prototype" instead of "validated ... ready for production".
- The fake contact form, which showed "Transmission received" and sent nothing, now writes a real email in the visitor's mail app (`mailto:` with subject and body). It says so on the page.

## Things to check with John

1. **KSRTC image.** The KSRTC entry pointed at `ksrtc-sree-suraksha.png`, which is actually a screenshot of an old card showing a marker drawing. The entry now shows the real seals, `ksrtc-2.png` (Sree Suraksha) and `ksrtc-logo.png` (a second seal reading "Priyadharshini"). Please confirm both are yours and how to label the second. The Sree Suraksha seal spells "COPERATION"; worth fixing in the artwork if it is still in use.
2. **"Official" KSRTC work.** The old copy called it the official emblem with KSRTC as the client. The new copy says it is a seal for the initiative and keeps the facts, but please confirm whether KSRTC adopted it.
3. **Drawings section.** Removed: John confirmed the three drawings are not his work. Their images are deleted from the repo.
4. **LinkedIn.** The data file has `linkedin.com/in/johnkurian261`, and older components have `linkedin.com/in/john-kurian-4475903a0`. Neither was on the live page, so neither is shown. Tell me the right one to add it.
5. **Phone.** `+91 94000 00000` in the data file looks like a placeholder. It is not shown.
6. **The camera app** is now entry 01, Zap. (see Round 2). The drawing app (Valkyrie) is left out: its only screenshots are test scribbles.
7. **Résumé PDF.** `public/resume.pdf` is unchanged. The on-page résumé sheet uses the same facts.

## Removed from the page (files kept)

The preloader, Lenis smooth scroll, the scroll progress bar, the glass background and the chime curtain at the bottom were unmounted: they delayed the page, took over scrolling or decorated without saying anything. Their component files are still in `src/components` (unused), so any of them can be restored. Deleting the unused components is a follow-up for John to approve.

## Files

- Changed: `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `src/app/not-found.tsx`, `src/data/designerData.ts` (KSRTC image path)
- New: `src/components/archive/*` (About, Code, Contact, Experience, Film, Hero, LineStudy, ResumeSheet, SectionHead, Site, SiteHeader, Work), `src/lib/morse.ts`, `src/app/icon.svg`, `public/og.png`, `public/images/work/*.webp` (optimised copies, 6 to 140 KB each), `public/hairline/seal.html`, `hairline/seal.js` (the figure's source), `docs/redesign/*`

## Skills and tools actually used

- **Unslop**: the audit list and the pass order (spacing, colour, icons, copy, type, layout, details, visuals, motion).
- **Hallmark**: custom direction, the floor rules, `sloplint` with the render tier before and after, `--kept` to check nothing was lost. Before: 76 floor failures and 11 reflexes. After: 0 failures, 0 open reflexes, 2 waived on the record (the 120px key, and one entry gap).
- **Hairline Create**: the water can figure, built on the package's kernel and checked with its `look.mjs` (read-out, frame, flicker and answer checks pass).
- **Hairline Adopt**: not used. No existing SVG in the project suited it; the logos are raster images.
- **21st.dev**: not available in this session, not used.
- **Higgsfield**: only the read-only connector is installed, which cannot generate images. Not used, and the site does not need generated imagery: the real work carries it.
- Headless Chrome through Puppeteer for screenshots at 360, 390, 768, 1024, 1440 and 1920, interaction tests and Lighthouse; `sharp` for image optimisation.

## Test results

- `next build`: passes, type check included. The home page is static, 102 KB first-load JS.
- No horizontal overflow at 360, 390, 768, 1024, 1440 or 1920. No console errors.
- Interaction tests: the key decodes "HI" by mouse and "K" by keyboard; the résumé sheet opens and closes on Escape; the theme toggle switches; the contact form shows both errors and focuses the first. Every in-page anchor resolves; Blinkly live, its GitHub repo and the GitHub profile return 200.
- Lighthouse on the production build (local): mobile 96 performance, 100 accessibility, 100 best practices, 100 SEO (LCP 2.7s, CLS 0.01); desktop 98, 100, 100, 100 (LCP 0.6s, CLS 0.09).

## Known limits

- The Hairline figure is its own small page in an iframe, so its plate keeps the package's controls (slider, theme, play) and a white or black ground rather than the site's paper.
- The scroll-linked turn of the KSRTC seals uses CSS scroll timelines, which Safari and Firefox do not support yet; there the seals simply sit still.
- Sound on the key needs a tap first on iOS (browser rule).
- Lighthouse scores were measured on localhost; Vercel's numbers will differ a little.


## Round 2 (6 December 2026)

Asked for: remove the three drawings (not John's), add the camera app, add interactive scroll animation in the spirit of deckerj.com and slsh.studio, push the whole site further.

What the references taught, without copying either: deckerj inks a paragraph word by word as it is read and pins a section while its stages change; slsh lets work cards and a closing object carry the page, with a live Kerala clock. Here those become parts of the Morse archive rather than borrowed looks.

- **Zap. (entry 01).** The Android camera app, from its own repo (README, release notes, focus-validation report). The signature is a darkroom: one real frame from John's desk on the Galaxy S21 (25 Nov 2026, 23:36), pinned while the page scrolls through the six passes of Zap.'s still pipeline (sensor, colour, lens, noise, resolution, export), using the six images the app saved at each pass. Passes 4 and 5 left this frame unchanged, and the page says so. Facts: 25 presets in five groups (drawn as a proportional strip), 55 LUTs, Compose, CameraX, OpenGL ES 3.0, on-device depth, no network permission, v2.5.0 pre-release, 3 to 4 s develop time. No link: the Zapcam repo is private, so its APK link would 404. Not used: the app's bundled sample photos (they may be third-party), personal selfies, anything from the Dazz research folders.
- **Statement.** A paragraph under the hero that inks word by word as it comes up the screen, linking to Zap., Blinkly and the dispenser.
- **Scroll line.** The header's bottom edge fills with a red line as the page is read.
- **One reveal.** Pictures rise and settle as they enter (CSS view timeline; Chrome and Edge, off with reduced motion, visible everywhere else).
- **The close.** The name in Morse alone, set across the page; its letters light in order and finish exactly at the bottom of the page. Kerala time in the footer.
- Nothing pins the page or takes over the wheel: the darkroom is a tall section with a sticky child, scrolled normally.

Checks: build passes (104 KB first load). Lighthouse mobile 97 / 100 / 100 / 100 (LCP 2.5 s, CLS 0.013), desktop 98 / 97 / 100 / 100 before the contrast fix (the dimmed statement words now stay at 3:1 or better). Sloplint with render: 0 FAIL, 0 REFLEX. No horizontal overflow and no console errors at 360, 390, 768, 1024, 1440 and 1920. Key, résumé sheet, Escape and theme toggle still work.

## Round 3: comic style (6 December 2026)

Asked for: "scroll driven comic style". Built on top of the archive rather than replacing it.

- **Opening strip.** Under the hero, a three-panel strip holds still while the page scrolls, and each panel is drawn in turn: the KSRTC seal ("I study data science in Kerala, and I design."), the Telei posters ("I draw logos and posters."), and a photo Zap. developed ("And when an idea will not leave me alone, I build it.") with a "Snap" sound effect. It replaces the paragraph that inked word by word.
- **Projects as comic pages.** Every picture and every fact box is a panel: an ink frame and a hard drop shadow (vermilion on the dark bands). Panels pop in, in reading order, as each page scrolls in (IntersectionObserver; skipped with reduced motion; everything is drawn without script).
- **Lettering.** The year and kind of each piece sit in a yellow caption box over its title; fact labels are captions tucked into their panel's corner.
- **Speech bubble.** The signal key's read-out is a bubble that points at the key.
- **Sound effects.** The Zap. darkroom shows "Click" on the first pass and "Zap." on the finished print.
- **Halftone.** Printed dots behind the opening strip and inside the darkroom.

Checks: build passes (105 KB first load). Sloplint with render: 0 FAIL, 0 REFLEX. Lighthouse mobile 93 / 100 / 100 / 100, desktop 98 / 100 / 100 / 100. No overflow or console errors at 360 to 1920. Key, résumé and theme still work.
