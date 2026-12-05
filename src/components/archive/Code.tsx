import { encodeChar } from '@/lib/morse';

/** A word drawn as Morse marks: a dot is one unit, a dash three. Decorative, so hidden from screen readers. */
export function Code({ text, className }: { text: string; className?: string }) {
  const letters = text.replace(/\s+/g, '').split('');
  return (
    <span className={`code${className ? ` ${className}` : ''}`} aria-hidden="true">
      {letters.map((ch, i) => (
        <span className="code-letter" key={i}>
          {encodeChar(ch).split('').map((s, j) => (
            <i key={j} className={s === '-' ? 'dash' : undefined} />
          ))}
        </span>
      ))}
    </span>
  );
}
