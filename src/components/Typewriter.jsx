import { useEffect, useMemo, useState } from 'react';

const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Types `text` one character at a time like a code editor. The cursor stays solid while
// typing, then stops at the end of the sentence and blinks.
// The not-yet-typed remainder is rendered invisibly so line breaks never jump while typing.
export default function Typewriter({ text, speed = 55, delay = 350, onDone }) {
  const chars = useMemo(() => Array.from(text), [text]);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (reduced()) { setN(chars.length); onDone?.(); return undefined; }
    let cancelled = false;
    let timer;
    let i = 0;
    setN(0);
    const tick = () => {
      if (cancelled) return;
      i += 1;
      setN(i);
      if (i < chars.length) {
        const ch = chars[i - 1];
        const pause = ch === ' ' ? 30 : 0; // tiny rhythm so it feels hand-typed
        timer = setTimeout(tick, speed + pause + Math.random() * 35);
      } else {
        onDone?.();
      }
    };
    timer = setTimeout(tick, delay);
    return () => { cancelled = true; clearTimeout(timer); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  const typing = n < chars.length;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {chars.slice(0, n).join('')}
        <span className={`tw-cursor ${typing && n > 0 ? '' : 'blink'}`} />
        <span className="invisible">{chars.slice(n).join('')}</span>
      </span>
    </>
  );
}
