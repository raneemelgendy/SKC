import { T, useLang } from '../i18n.jsx';
import PageHero from '../components/PageHero.jsx';
import { CtaBanner, ProfileButton } from '../components/Bits.jsx';

export default function HowWeWork() {
  const { t } = useLang();
  const H = T.how;
  return (
    <>
      <PageHero title={H.title} subtitle={H.sub}><ProfileButton className="btn-navy" /></PageHero>
      <section className="container-x py-10">
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {H.steps.map((s, i) => (
            <li key={i} className="card relative p-5 pt-8">
              <span className="absolute -top-5 start-5 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-teal-600 to-teal-400 text-lg font-extrabold text-white shadow-soft">{i + 1}</span>
              <p className="text-xs font-semibold uppercase tracking-wide text-teal-600">{t(H.stepWord)} {i + 1}</p>
              <h3 className="mt-1 text-lg font-bold leading-tight">{t(s.t)}</h3>
              <p className="mt-2 text-sm text-ink/85">{t(s.d)}</p>
            </li>
          ))}
        </ol>
      </section>
      <CtaBanner title={T.services.ctaTitle} text={T.services.ctaText} badges={T.services.badges} />
    </>
  );
}
