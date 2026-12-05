// International Morse code, the alphabet Blinkly decodes from blinks.
export const MORSE: Record<string, string> = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....',
  I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.',
  Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-',
  Y: '-.--', Z: '--..',
  '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-',
  '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.',
};

const REVERSE: Record<string, string> = Object.fromEntries(
  Object.entries(MORSE).map(([k, v]) => [v, k]),
);

export const encodeChar = (c: string) => MORSE[c.toUpperCase()] ?? '';
export const decode = (code: string) => REVERSE[code] ?? '?';

/** "01" -> ".---- .----": catalogue numbers are filed in code. */
export const encodeWord = (w: string) =>
  w.split('').map(encodeChar).filter(Boolean).join(' ');
