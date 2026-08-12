'use client';

import { useState } from 'react';
import { textToMorse, morseToText } from '@/data/johnKurianData';

export function MorseWidget() {
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [inputVal, setInputVal] = useState('');

  const outputVal = inputVal
    ? mode === 'encode'
      ? textToMorse(inputVal)
      : morseToText(inputVal)
    : '';

  return (
    <div className="mt-4.5 border border-[#2A2E24] bg-[#1D2118] rounded-md p-4 text-[#F0EDE4]">
      <div className="flex items-center justify-between gap-3 mb-2.5 flex-wrap">
        <label className="font-mono text-[0.72rem] text-[#5E5B4D] uppercase tracking-[0.08em]">
          Live demo
        </label>
        <div className="flex border border-[#2A2E24] rounded-md overflow-hidden font-mono text-[0.72rem]">
          <button
            type="button"
            onClick={() => setMode('encode')}
            className={`px-2.5 py-1.5 transition-colors ${
              mode === 'encode'
                ? 'bg-[#E8B33D] text-[#10120F] font-semibold'
                : 'bg-transparent text-[#95917E] hover:text-[#F0EDE4]'
            }`}
          >
            Text → Morse
          </button>
          <button
            type="button"
            onClick={() => setMode('decode')}
            className={`px-2.5 py-1.5 transition-colors ${
              mode === 'decode'
                ? 'bg-[#E8B33D] text-[#10120F] font-semibold'
                : 'bg-transparent text-[#95917E] hover:text-[#F0EDE4]'
            }`}
          >
            Morse → Text
          </button>
        </div>
      </div>

      <input
        type="text"
        value={inputVal}
        onChange={(e) => setInputVal(e.target.value)}
        placeholder={
          mode === 'encode' ? 'Type something…' : 'Type morse, e.g. .... .. ..-'
        }
        autoComplete="off"
        className="w-full bg-[#10120F] border border-[#2A2E24] rounded-md text-[#F0EDE4] font-mono text-sm px-3 py-2.5 focus:outline-none focus:border-[#E8B33D] transition-colors"
      />

      <div className="mt-2.5 font-mono text-sm text-[#6FCF97] min-h-[1.4em] break-all tracking-[0.05em]">
        {outputVal || '\u00A0'}
      </div>
    </div>
  );
}
