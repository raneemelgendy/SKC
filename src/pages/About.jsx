import { Link } from 'react-router-dom';
import { T, useLang } from '../i18n.jsx';
import Icon from '../components/Icon.jsx';
import PageHero from '../components/PageHero.jsx';
import { Arrow, Check, ProfileButton } from '../components/Bits.jsx';

export default function About() {
  const { t } = useLang();
  const A = T.about;
  return (
    <>
      <PageHero title={A.title} subtitle={A.sub} text={A.intro}><ProfileButton className="btn-navy" /></PageHero>

      <section className="container-x grid items-center gap-8 py-10 md:grid-cols-2 xl:grid-cols-[1fr_1.5fr_2fr]">
        <img src="/images/building-about.jpg" alt="SKC office building" loading="lazy" className="h-60 w-full rounded-2xl object-cover shadow-card" />
        <div>
          <h2 className="text-3xl font-bold rtl:text-center">{t(A.aboutTitle)}</h2>
          <span className="mt-1 block h-1 w-14 rounded bg-teal-500 rtl:mx-auto" />
          <p className="mt-4 text-[15px] leading-8 rtl:text-center">{t(A.aboutText)}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-3 md:col-span-2 xl:col-span-1">
          <div className="text-center sm:border-s sm:border-ink/15 sm:ps-4">
            <Icon name="eye" className="mx-auto h-12 w-12 text-teal-600" stroke={1.5} />
            <h3 className="mt-2 text-lg font-bold">{t(A.vision)}</h3>
            <p className="mt-1 text-sm">{t(A.visionText)}</p>
          </div>
          <div className="text-center sm:border-s sm:border-ink/15 sm:ps-4">
            <Icon name="target" className="mx-auto h-12 w-12 text-teal-600" stroke={1.5} />
            <h3 className="mt-2 text-lg font-bold">{t(A.mission)}</h3>
            <p className="mt-1 text-sm">{t(A.missionText)}</p>
          </div>
          <div className="sm:border-s sm:border-ink/15 sm:ps-4">
            <Icon name="diamond" className="mx-auto h-12 w-12 text-teal-600" stroke={1.5} />
            <h3 className="mt-2 text-center text-lg font-bold">{t(A.values)}</h3>
            <ul className="mt-2 space-y-1 text-sm rtl:mx-auto rtl:w-fit">
              {A.valueItems.map((v, i) => <Check key={i}>{t(v)}</Check>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="container-x pb-10">
        <div className="grid overflow-hidden rounded-2xl bg-soft shadow-card lg:grid-cols-[1fr_1.4fr]">
          <div className="p-6 lg:border-e lg:border-ink/20 lg:p-8">
            <h2 className="text-3xl font-bold rtl:text-center">{t(A.whyTitle)}</h2>
            <p className="mt-1 text-lg font-semibold text-teal-600 rtl:text-center">{t(A.whyTag)}</p>
            <p className="mt-3 text-sm leading-relaxed rtl:text-center">{t(A.whyText)}</p>
            <div className="mt-5 flex flex-wrap gap-3 rtl:justify-center"><Link to="/contact" className="btn-teal">{t(A.touch)} <Arrow /></Link><ProfileButton /></div>
          </div>
          <div className="grid lg:grid-cols-[1fr_1fr]">
            <div className="p-6 lg:p-8">
              <div className="rtl:text-center"><h2 className="text-3xl font-bold">{t(A.teamTitle)}</h2>
              <p className="mt-3 text-sm leading-relaxed">{t(A.teamText)}</p>
              <Link to="/contact" className="btn-navy mt-5">{t(A.meet)} <Arrow /></Link></div>
            </div>
            <img src="/images/team.jpg" alt="" loading="lazy" className="h-48 w-full object-cover lg:h-full" />
          </div>
        </div>
      </section>
    </>
  );
}
