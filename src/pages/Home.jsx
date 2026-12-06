import { Link } from 'react-router-dom';
import { T, useLang } from '../i18n.jsx';
import Icon from '../components/Icon.jsx';
import PageHero from '../components/PageHero.jsx';
import { Arrow, GetInTouchBar, PackageCard, ProfileButton, SectionTitle } from '../components/Bits.jsx';

const pillarIcons = ['shield', 'target', 'handshake', 'chart'];

export default function Home() {
  const { t } = useLang();
  const P = T.packages;
  return (
    <>
      <PageHero title={T.home.heroTitle} text={T.home.heroText} size="lg">
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/services" className="btn-navy">{t(T.home.explore)} <Arrow /></Link>
          <Link to="/contact" className="btn-outline">{t(T.common.contact)} <Arrow /></Link>
        </div>
      </PageHero>

      {/* Core services */}
      <section className="container-x py-10">
        <SectionTitle title={T.home.coreTitle} sub={T.home.coreSub} />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {T.services.items.map((s) => (
            <Link key={s.id} to={`/services#${s.id}`} className="card flex flex-col items-center gap-2 p-4 text-center ">
              <Icon name={s.icon} className="h-10 w-10 text-ink" stroke={1.5} />
              <span className="text-sm font-semibold leading-tight">{t(s.t)}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Packages teaser */}
      <section className="bg-gradient-to-r from-soft to-surface py-10">
        <div className="container-x grid items-center gap-8 lg:grid-cols-[0.8fr_3fr]">
          <div>
            <h2 className="text-3xl font-bold">{t(T.home.packagesTitle)}</h2>
            <p className="mt-3 text-lg leading-snug">{t(T.home.packagesSub)}</p>
            <Link to="/packages" className="btn-navy mt-5">{t(T.home.compare)} <Arrow /></Link>
          </div>
          <div className="grid gap-5 pt-3 md:grid-cols-3 [&>*]:min-w-0">
            <PackageCard compact icon="building" name={P.essential.name} tag={['Reliable Accounting Support', 'دعم محاسبي موثوق']} items={P.essential.items.slice(0, 3)} ctaLabel={P.quote} />
            <PackageCard compact popular accent icon="chart" name={P.growth.name} tag={['More Control. Better Visibility', 'تحكم أكبر. رؤية أوضح']} lead={P.growth.lead} items={P.growth.items.slice(0, 2)} ctaLabel={P.quote} />
            <PackageCard compact icon="handshake" name={P.partner.name} tag={['Integrated Financial Support', 'دعم مالي متكامل']} lead={P.partner.lead} items={P.partner.items.slice(0, 3)} ctaLabel={P.discuss} waKind="discuss" />
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="overflow-hidden bg-surface">
        <div className="container-x grid items-center gap-8 py-10 lg:grid-cols-[1fr_1.6fr_0.9fr]">
          <div>
            <h2 className="text-3xl font-bold">{t(T.home.whyTitle)}</h2>
            <p className="mt-2 text-lg leading-snug">{t(T.home.whySub)}</p>
            <div className="mt-5 flex flex-wrap gap-3"><Link to="/why-skc" className="btn-teal">{t(T.home.learnMore)} <Arrow /></Link><ProfileButton /></div>
          </div>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {T.pillars.map((p, i) => (
              <li key={i} className={`flex flex-col items-center gap-2 text-center text-sm ${i > 0 ? 'sm:border-s sm:border-ink/15' : ''}`}>
                <Icon name={pillarIcons[i]} className="h-10 w-10 text-ink" stroke={1.5} />
                <span className="font-semibold leading-tight">{t(p)}</span>
              </li>
            ))}
          </ul>
          <div className="hidden overflow-hidden rounded-2xl shadow-card lg:block">
            <img src="/images/svc-project.jpg" alt="" className="h-44 w-full object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      <GetInTouchBar />
    </>
  );
}
