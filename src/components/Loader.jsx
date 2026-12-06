import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

// Full-screen splash with a progress bar, shown once when the site first loads.
export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('loading'); // loading -> leaving -> gone
  const ready = useRef(false);

  useEffect(() => {
    const started = Date.now();
    const markReady = () => { ready.current = true; };
    if (document.readyState === 'complete') markReady();
    else window.addEventListener('load', markReady, { once: true });
    const safety = setTimeout(markReady, 2500); // never block the page

    const id = setInterval(() => {
      setProgress((p) => {
        const minShown = Date.now() - started > 900;
        if (ready.current && minShown) return 100;
        return Math.min(p + (92 - p) * 0.08 + 0.4, 92); // ease toward 92% until really loaded
      });
    }, 40);
    return () => { clearInterval(id); clearTimeout(safety); window.removeEventListener('load', markReady); };
  }, []);

  useEffect(() => {
    if (progress >= 100 && phase === 'loading') {
      const a = setTimeout(() => setPhase('leaving'), 250);
      return () => clearTimeout(a);
    }
    if (phase === 'leaving') {
      const b = setTimeout(() => setPhase('gone'), 500);
      return () => clearTimeout(b);
    }
    return undefined;
  }, [progress, phase]);

  if (phase === 'gone') return null;
  return (
    <div
      role="progressbar"
      aria-label="Loading"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 bg-surface px-6 transition-opacity duration-500 ${phase === 'leaving' ? 'opacity-0' : 'opacity-100'}`}
    >
      <img src="/logo.svg" alt="SKC" className="h-16 w-auto animate-pulse dark:hidden sm:h-20" />
      <img src="/logo-dark.svg" alt="" className="hidden h-16 w-auto animate-pulse dark:block sm:h-20" />
      <div className="h-1.5 w-full max-w-[260px] overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full bg-gradient-to-r from-teal-600 to-teal-400 transition-[width] duration-100 ease-out" style={{ width: `${progress}%` }} />
      </div>
      <p className="text-xs font-semibold tracking-widest text-ink/60" dir="ltr">{Math.round(progress)}%</p>
    </div>
  );
}

// Thin bar at the very top of the viewport that runs on every page change.
export function RouteProgress() {
  const { pathname } = useLocation();
  const first = useRef(true);
  const [w, setW] = useState(0);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (first.current) { first.current = false; return undefined; }
    const timers = [];
    setShow(true); setW(0);
    timers.push(setTimeout(() => setW(70), 30));
    timers.push(setTimeout(() => setW(100), 320));
    timers.push(setTimeout(() => setShow(false), 700));
    return () => timers.forEach(clearTimeout);
  }, [pathname]);

  return (
    <div aria-hidden="true" className={`pointer-events-none fixed inset-x-0 top-0 z-[90] h-[3px] transition-opacity duration-300 ${show ? 'opacity-100' : 'opacity-0'}`}>
      <div className="h-full bg-gradient-to-r from-teal-600 via-teal-400 to-sky-100 shadow-[0_0_8px_#00A3B5] transition-[width] duration-300 ease-out rtl:float-right" style={{ width: `${w}%` }} />
    </div>
  );
}
