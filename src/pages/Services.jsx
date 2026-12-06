import { Link } from 'react-router-dom';
import { T, useLang } from '../i18n.jsx';
import Icon from '../components/Icon.jsx';
import PageHero from '../components/PageHero.jsx';
import { Arrow, CtaBanner } from '../components/Bits.jsx';

export default function Services() {
  const { t } = useLang();
  const S = T.services;
  return (
    <>
      <PageHero title={S.title} subtitle={S.sub} />
      <section className="container-x py-8">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {S.items.map((s) => (
            <article key={s.id} id={s.id} className="card grid grid-cols-1 gap-4 p-3 min-[460px]:grid-cols-[130px_1fr] sm:grid-cols-[140px_1fr]">
              <img src={`/images/${s.img}.jpg`} alt="" loading="lazy" className="h-44 w-full rounded-xl object-cover min-[460px]:h-full min-[460px]:min-h-[170px]" />
              <div className="flex flex-col py-1">
                <div className="flex items-start gap-2">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-teal-500 text-teal-600"><Icon name={s.icon} className="h-5 w-5" /></span>
                  <div className="leading-tight">
                    <h3 className="text-[15px] font-bold">{t(s.t)}</h3>
                  </div>
                </div>
                <p className="mt-2 flex-1 text-sm text-ink/85">{t(s.d)}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link to={`/contact?service=${s.id}`} className="btn-navy px-4 py-1.5 text-xs">{t(T.common.more)} <Arrow /></Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner title={S.ctaTitle} text={S.ctaText} badges={S.badges} />
    </>
  );
}
