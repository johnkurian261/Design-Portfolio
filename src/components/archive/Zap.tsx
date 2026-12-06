'use client';

import { useCallback, useRef, useState } from 'react';
import { Code } from './Code';
import { Facts, No, Tools } from './parts';
import { useProgress } from './useProgress';

/* One real frame from the S21, saved at each pass of Zap.'s still pipeline (research/focus_validation in the app's repo).
   On this frame passes 4 and 5 changed nothing, so they share the file of pass 3. */
const STAGES = [
  { name: 'Sensor', src: 1, text: 'The frame as CameraX hands it over, before the app touches it.' },
  { name: 'Colour', src: 2, text: 'Tone and colour from the camera’s own LUT, one of 55.' },
  { name: 'Lens', src: 3, text: 'A vintage lens: sharpness rolls off toward the edges of the frame.' },
  { name: 'Noise', src: 3, text: 'Noise reduction that keeps the texture. This frame was already clean.' },
  { name: 'Resolution', src: 3, text: 'Down to the resolution of the camera being copied, where it needs it.' },
  { name: 'Export', src: 6, text: 'The finished photo, written to the gallery with its date stamp.' },
];

const GROUPS: [string, number][] = [
  ['Analog film', 11],
  ['CCD digicam', 5],
  ['Disposable', 4],
  ['Instant', 2],
  ['Camcorder', 3],
];

export function Zap() {
  const run = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const onProgress = useCallback((p: number) => {
    setStage(Math.min(STAGES.length - 1, Math.floor(p * STAGES.length)));
  }, []);
  useProgress(run, 'through', onProgress);

  const files = [1, 2, 3, 6];
  const shown = STAGES[stage].src;

  return (
    <article className="entry e-zap" id="zap" aria-labelledby="t-zap">
      <div className="zap">
        <div className="zap__head grid">
          <No n="01" />
          <div className="zap__intro">
            <div className="zap__title">
              <img className="zap__icon" src="/images/work/zap-icon.webp" width={56} height={56} alt="" />
              <div className="entry__title">
                <p className="caption">2026, Android camera app</p>
                <h3 className="t-h3" id="t-zap">Zap., a film camera that lives in a phone</h3>
              </div>
            </div>
            <p className="t-lede">
              A native Android camera with 25 film, digicam, disposable, instant and camcorder looks. Every photo develops on the phone itself, and the app has no permission to reach the network.
            </p>
          </div>
        </div>

        <div className="zap__run" ref={run}>
          <div className="zap__stick">
            <figure className="zap__print">
              <div className="zap__frame">
                {files.map((f) => (
                  <img
                    key={f}
                    src={`/images/work/zap-stage-${f}.webp`}
                    width={768}
                    height={1024}
                    alt={f === 6 ? 'A bedroom corner shot on a Galaxy S21 at night: a switchboard with two cables, a bed, a notebook on a glass desk, and a yellow date stamp reading 2026/11/25 23:36:12' : ''}
                    data-on={f === shown}
                    loading={f === 1 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                ))}
              </div>
              <span className="sfx" aria-hidden="true" data-on={stage === 0 || stage === STAGES.length - 1}>
                {stage === STAGES.length - 1 ? 'Zap.' : 'Click'}
              </span>
              <figcaption className="zap__count" aria-hidden="true">
                <span className="t-num">{String(stage + 1).padStart(2, '0')}</span>
                <span className="zap__of">of 06, {STAGES[stage].name.toLowerCase()}</span>
                <Code text={String(stage + 1)} />
              </figcaption>
            </figure>

            <div className="zap__side">
              <p className="t-meta">One frame from my desk, 25 November 2026 at 23:36, through the six passes that develop it. Keep scrolling to run it.</p>
              <ol className="zap__steps">
                {STAGES.map((s, i) => (
                  <li key={s.name} data-on={i === stage} data-past={i < stage} aria-current={i === stage ? 'step' : undefined}>
                    <span className="t-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="zap__step-name">{s.name}</span>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ol>
              <div className="zap__tape" aria-hidden="true"><span /></div>
            </div>
          </div>
        </div>

        <div className="zap__foot grid">
          <div className="zap__groups">
            <p className="t-meta">The 25 cameras, by kind</p>
            <div className="zap__bar" role="img" aria-label="11 analog film, 5 CCD digicam, 4 disposable, 2 instant and 3 camcorder presets">
              {GROUPS.map(([k, n]) => (
                <div key={k} style={{ flexGrow: n }}>
                  <span className="t-num">{n}</span>
                  <span>{k}</span>
                </div>
              ))}
            </div>
          </div>
          <Facts items={[
            ['The cameras', 'Each preset brings its own grain, halation, vignette, lens, flash and border, on top of 55 colour LUTs. Skin tones are protected when the colour moves.'],
            ['How it is built', 'Jetpack Compose and CameraX, a live viewfinder in OpenGL ES 3.0, a CPU pipeline that develops the still, and on-device AI depth for 3D wigglegrams: seven viewpoints at 20 frames a second.'],
            ['Where it is', 'Version 2.5.0, a pre-release for Android 8.0 and newer, tested mostly on a Galaxy S21. A photo develops there in about 3 to 4 seconds, down from 8 to 9.'],
          ]} />
          <Tools list={['Kotlin', 'Jetpack Compose', 'CameraX', 'OpenGL ES 3.0', 'On-device depth model']} />
        </div>
      </div>
    </article>
  );
}
