'use client';

import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { textToMorse, morseToText } from '@/data/johnKurianData';

export function MorsePlayground() {
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [inputVal, setInputVal] = useState('JOHN KURIAN DESIGN');

  const outputVal = inputVal
    ? mode === 'encode'
      ? textToMorse(inputVal)
      : morseToText(inputVal)
    : '';

  return (
    <section id="playground" className="py-28 px-4 sm:px-6 lg:px-8 bg-[var(--bg-canvas)] relative font-['Plus_Jakarta_Sans']">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-3 text-center max-w-2xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] font-bold">
            Interactive Playground
          </span>
          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight apple-headline-gradient">
            Morse Code Engine.
          </h2>
          <p className="text-base text-[var(--text-apple-sub)] font-normal">
            Real-time telegraphic signal translator algorithm powered by Python hash maps.
          </p>
        </div>

        {/* Bento Terminal Card */}
        <div className="bento-card border border-[var(--border-bento-strong)] bg-[var(--card-bento)] p-6 sm:p-10 shadow-2xl max-w-3xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[var(--border-bento)]">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
              <span className="text-xs font-mono text-[var(--text-apple-sub)] ml-2">blink_translator.py</span>
            </div>

            {/* Mode Switcher */}
            <div className="flex items-center gap-1 p-1 rounded-full apple-glass-pill font-mono text-xs">
              <button
                type="button"
                onClick={() => setMode('encode')}
                className={`px-3.5 py-1 rounded-full transition-colors ${
                  mode === 'encode'
                    ? 'bg-[var(--accent-primary)] text-white font-bold'
                    : 'text-[var(--text-apple-sub)] hover:text-[var(--text-apple-main)]'
                }`}
              >
                Text → Morse
              </button>
              <button
                type="button"
                onClick={() => setMode('decode')}
                className={`px-3.5 py-1 rounded-full transition-colors ${
                  mode === 'decode'
                    ? 'bg-[var(--accent-primary)] text-white font-bold'
                    : 'text-[var(--text-apple-sub)] hover:text-[var(--text-apple-main)]'
                }`}
              >
                Morse → Text
              </button>
            </div>
          </div>

          {/* Input Command */}
          <div className="space-y-2 font-mono text-xs">
            <label className="text-[var(--text-apple-sub)] uppercase tracking-widest block text-[10px]">
              Input Stream:
            </label>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={
                mode === 'encode' ? 'Type something…' : 'Type morse code, e.g. .... ..'
              }
              className="w-full bg-[var(--inner-bento)] border border-[var(--border-bento)] rounded-2xl px-4 py-3.5 text-[var(--text-apple-main)] font-mono text-sm focus:outline-none focus:border-[var(--accent-primary)] transition-all"
            />
          </div>

          {/* Real-Time Output */}
          <div className="space-y-2 font-mono text-xs pt-2">
            <label className="text-[var(--accent-primary)] uppercase tracking-widest block text-[10px] font-bold">
              Output Signal Result:
            </label>
            <div className="p-4 rounded-2xl bg-[var(--inner-bento)] border border-[var(--accent-primary)]/30 text-[var(--accent-primary)] font-mono text-base sm:text-lg min-h-[3rem] flex items-center break-all shadow-sm">
              {outputVal || <span className="text-gray-500 text-sm">Waiting for input signal…</span>}
            </div>
          </div>

          {/* Footer GitHub Link */}
          <div className="pt-4 border-t border-[var(--border-bento)] flex justify-between items-center text-xs font-mono text-[var(--text-apple-sub)]">
            <span>ENGINE: PYTHON HASHMAP LOOKUP</span>
            <a
              href="https://github.com/johnkurian261/blink-translator"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent-primary)] hover:underline flex items-center gap-1 font-semibold"
            >
              <span>GitHub Repo</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
