import { useState } from 'react';
import { useLang } from '../i18n.jsx';
import Typewriter from './Typewriter.jsx';

// Centered skyline hero used on every page. `title` is an [EN, AR] pair: the headline in the
// active language is typed out with a cursor, the other language fades in underneath.
export default function PageHero({ title, subtitle, text, children, size = 'md' }) {
  const { lang, t } = useLang();
  const primary = lang === 'ar' ? title[1] : title[0];
  const [done, setDone] = useState(false);

  return (
    <section className={`relative isolate flex items-center justify-center overflow-hidden bg-gradient-to-b from-[rgb(var(--sky-top))] to-surface ${size === 'lg' ? 'min-h-[460px] md:min-h-[520px] lg:min-h-[560px]' : 'min-h-[340px] md:min-h-[380px]'}`}>
      <img
        src="/images/skyline.jpg"
        alt=""
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-[68%_bottom] dark:opacity-40"
      />
      <div className="hero-glow absolute inset-0 -z-10" />

      <div className={`container-x relative text-center ${size === 'lg' ? 'py-14 sm:py-16 lg:py-20' : 'py-10 sm:py-12'}`}>
        <div className="mx-auto max-w-3xl">
          <h1
            key={`${lang}-${primary}`}
            className="text-[2rem] font-extrabold leading-[1.15] text-ink sm:text-5xl lg:text-[3.5rem]"
          >
            <Typewriter text={primary} onDone={() => setDone(true)} />
          </h1>

          <div className={`transition-opacity duration-700 ${done ? 'opacity-100' : 'opacity-0'}`}>
            {(subtitle || text) && <span className="mx-auto mt-5 block h-1 w-16 rounded-full bg-teal-500" />}
            {subtitle && <p className="mx-auto mt-4 max-w-2xl text-base font-semibold text-ink sm:text-xl">{t(subtitle)}</p>}
            {text && <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-ink/90 sm:text-base">{t(text)}</p>}
            {children && <div className="mt-7 flex flex-wrap justify-center gap-3">{children}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}
