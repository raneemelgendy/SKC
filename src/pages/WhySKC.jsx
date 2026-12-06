import { Link } from 'react-router-dom';
import { T, useLang } from '../i18n.jsx';
import Icon from '../components/Icon.jsx';
import PageHero from '../components/PageHero.jsx';
import { Arrow, ProfileButton } from '../components/Bits.jsx';

export default function WhySKC() {
  const { t } = useLang();
  const W = T.why;
  return (
    <>
      <PageHero title={W.title} subtitle={W.heading} text={W.sub}>
        <ProfileButton className="btn-navy" />
      </PageHero>

      <section className="container-x py-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {W.cards.map((c, i) => (
            <div key={i} className="card flex flex-col items-center gap-2 p-4 text-center">
              <Icon name={c.icon} className="h-12 w-12 text-teal-600" stroke={1.4} />
              <h3 className="font-bold leading-tight">{t(c.t)}</h3>
              <p className="text-xs text-ink/85">{t(c.d)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-navy via-navy-700 to-soft">
        <div className="container-x grid items-center gap-6 py-8 lg:grid-cols-[1fr_2.6fr]">
          <div className="text-white">
            <h2 className="text-3xl font-bold text-white">{t(W.valuesTitle)}</h2>
            <p className="mt-2 text-sm text-white/90">{t(W.valuesSub)}</p>
            <span className="mt-3 block h-1 w-16 rounded bg-teal-500" />
          </div>
          <ul className="grid grid-cols-2 gap-4 rounded-2xl bg-surface/90 p-4 shadow-card sm:grid-cols-5">
            {W.values.map((v, i) => (
              <li key={i} className={`flex flex-col items-center gap-2 text-center text-sm ${i > 0 ? 'sm:border-s sm:border-ink/15' : ''}`}>
                <Icon name={v.icon} className="h-10 w-10 text-ink" stroke={1.5} />
                <span className="font-semibold leading-tight">{t(v.t)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-soft">
        <div className="container-x grid items-center gap-5 py-6 lg:grid-cols-[1fr_auto]">
          <div>
            <h2 className="text-2xl font-bold">{t(W.ctaTitle)}</h2>
            <p className="text-sm">{t(W.ctaText)}</p>
          </div>
          <Link to="/contact" className="btn-teal px-8 py-3 text-base">{t(T.common.contact)} <Arrow /></Link>
        </div>
      </section>
    </>
  );
}
