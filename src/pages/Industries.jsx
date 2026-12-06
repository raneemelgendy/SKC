import { Link } from 'react-router-dom';
import { T, useLang } from '../i18n.jsx';
import Icon from '../components/Icon.jsx';
import PageHero from '../components/PageHero.jsx';
import { Arrow, CtaBanner } from '../components/Bits.jsx';

export default function Industries() {
  const { t } = useLang();
  const I = T.industries;
  return (
    <>
      <PageHero title={I.title} subtitle={I.sub} />
      <section className="container-x py-8">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {I.items.map((s) => (
            <Link key={s.id} id={s.id} to={`/contact?service=other`} className="card group grid grid-cols-1 overflow-hidden transition hover:-translate-y-1 hover:shadow-lg min-[460px]:grid-cols-[130px_1fr] sm:grid-cols-[150px_1fr]">
              <img src={`/images/${s.img}.jpg`} alt="" loading="lazy" className="h-40 w-full object-cover min-[460px]:h-full min-[460px]:min-h-[160px]" />
              <div className="relative flex flex-col justify-center gap-1 p-4 pe-12">
                <div className="flex items-start gap-2">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-teal-500 text-teal-600"><Icon name={s.icon} className="h-5 w-5" /></span>
                  <div className="leading-tight">
                    <h3 className="text-[15px] font-bold">{t(s.t)}</h3>
                  </div>
                </div>
                <p className="mt-1 text-sm text-ink/85">{t(s.d)}</p>
                <span className="absolute bottom-4 end-4 flex h-8 w-8 items-center justify-center rounded-full bg-teal-500 text-white transition group-hover:bg-navy"><Arrow /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CtaBanner title={I.ctaTitle} text={I.ctaText} badges={I.badges} />
    </>
  );
}
