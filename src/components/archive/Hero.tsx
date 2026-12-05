'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { MORSE, decode } from '@/lib/morse';
import { Code } from './Code';

const NAME = ['John', 'Kurian'];
const DOT_MAX = 220; // a press shorter than this is a dot
const LETTER_GAP = 700; // silence that ends a letter
const WORD_GAP = 1600; // silence that ends a word
const MAX_TEXT = 22;

type Props = { onOpenResume: () => void };

export function Hero({ onOpenResume }: Props) {
  const [lit, setLit] = useState<string | null>(null);
  const [code, setCode] = useState('');
  const [text, setText] = useState('');
  const [down, setDown] = useState(false);
  const [sound, setSound] = useState(false);

  const pressedAt = useRef(0);
  const codeRef = useRef('');
  const letterTimer = useRef<number>();
  const wordTimer = useRef<number>();
  const audio = useRef<{ ctx: AudioContext; osc: OscillatorNode; gain: GainNode } | null>(null);

  // The name sends itself once on arrival: each letter lights while its code would play.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const letters = NAME.join('').toUpperCase().split('');
    const timers: number[] = [];
    let t = 900;
    letters.forEach((ch) => {
      const units = MORSE[ch].split('').reduce((n, s) => n + (s === '-' ? 3 : 1) + 1, 0);
      timers.push(window.setTimeout(() => setLit(ch), t));
      t += units * 70 + 140;
    });
    timers.push(window.setTimeout(() => setLit(null), t));
    return () => timers.forEach(clearTimeout);
  }, []);

  const tone = useCallback((on: boolean) => {
    if (!sound) return;
    if (on) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audio.current) {
        const ctx = new Ctx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = 620;
        gain.gain.value = 0;
        osc.connect(gain).connect(ctx.destination);
        osc.start();
        audio.current = { ctx, osc, gain };
      }
      const { ctx, gain } = audio.current;
      ctx.resume();
      gain.gain.setTargetAtTime(0.08, ctx.currentTime, 0.008);
    } else if (audio.current) {
      const { ctx, gain } = audio.current;
      gain.gain.setTargetAtTime(0, ctx.currentTime, 0.012);
    }
  }, [sound]);

  const commitLetter = useCallback(() => {
    const c = codeRef.current;
    if (!c) return;
    const ch = decode(c);
    codeRef.current = '';
    setCode('');
    setText((prev) => (prev + ch).slice(-MAX_TEXT));
    setLit(ch);
    window.clearTimeout(wordTimer.current);
    wordTimer.current = window.setTimeout(() => {
      setText((prev) => (prev && !prev.endsWith(' ') ? `${prev} `.slice(-MAX_TEXT) : prev));
      setLit(null);
    }, WORD_GAP - LETTER_GAP);
  }, []);

  const press = useCallback(() => {
    if (pressedAt.current) return;
    pressedAt.current = performance.now();
    window.clearTimeout(letterTimer.current);
    window.clearTimeout(wordTimer.current);
    setDown(true);
    tone(true);
  }, [tone]);

  const release = useCallback(() => {
    if (!pressedAt.current) return;
    const held = performance.now() - pressedAt.current;
    pressedAt.current = 0;
    setDown(false);
    tone(false);
    const next = (codeRef.current + (held < DOT_MAX ? '.' : '-')).slice(-6);
    codeRef.current = next;
    setCode(next);
    letterTimer.current = window.setTimeout(commitLetter, LETTER_GAP);
  }, [commitLetter, tone]);

  useEffect(() => () => {
    window.clearTimeout(letterTimer.current);
    window.clearTimeout(wordTimer.current);
    audio.current?.ctx.close();
  }, []);

  const clear = () => {
    window.clearTimeout(letterTimer.current);
    window.clearTimeout(wordTimer.current);
    codeRef.current = '';
    setCode('');
    setText('');
    setLit(null);
  };

  return (
    <section className="hero wrap" aria-labelledby="hero-name">
      <h1 className="name" id="hero-name" aria-label="John Kurian">
        {NAME.map((word) => (
          <span className="name__word" key={word} aria-hidden="true">
            {word.split('').map((ch, i) => (
              <span className="name__glyph" key={i} data-lit={lit === ch.toUpperCase()}>
                <span>{ch}</span>
                <Code text={ch} />
              </span>
            ))}
          </span>
        ))}
      </h1>

      <div className="hero__top grid">
        <div className="hero__intro">
          <p className="t-lede">
            Fourth-year data science student in Kerala. I design logos and posters, and when an idea lands, I build it.
          </p>
          <div className="hero__actions">
            <a className="btn" href="#work">See the work</a>
            <button type="button" className="btn btn--ghost" onClick={onOpenResume}>Résumé</button>
          </div>
        </div>

        <div className="hero__key">
          <div className="key">
            <button
              type="button"
              className="key__button"
              data-down={down}
              aria-describedby="key-hint"
              onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); press(); }}
              onPointerUp={release}
              onPointerCancel={release}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) press(); }
              }}
              onKeyUp={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); release(); } }}
              onContextMenu={(e) => e.preventDefault()}
            >
              Key
            </button>
            <div className="key__readout">
              <p className="key__text" data-empty={!text} aria-live="polite">
                {text || 'Send me a letter'}
              </p>
              <p className="key__code" aria-label={code ? `Current code ${code.replace(/\./g, 'dot ').replace(/-/g, 'dash ')}` : undefined}>
                {code.replace(/\./g, '·').replace(/-/g, '–')}
              </p>
            </div>
            <p className="key__hint t-small" id="key-hint">
              Tap for a dot, hold for a dash, pause to end the letter. It is the code{' '}
              <a className="link" href="#blinkly">Blinkly</a> reads from blinks.
            </p>
            <div className="key__tools">
              <button type="button" className="btn btn--ghost btn--small" onClick={clear} disabled={!text && !code}>Clear</button>
              <button type="button" className="btn btn--ghost btn--small" aria-pressed={sound} onClick={() => setSound((s) => !s)}>
                {sound ? 'Sound on' : 'Sound off'}
              </button>
            </div>
            <details className="chart">
              <summary>The alphabet</summary>
              <ol>
                {Object.keys(MORSE).slice(0, 26).map((ch) => (
                  <li key={ch}>
                    <b>{ch}</b>
                    <Code text={ch} />
                  </li>
                ))}
              </ol>
            </details>
          </div>
        </div>
      </div>

    </section>
  );
}
