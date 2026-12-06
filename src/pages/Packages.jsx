import { Link } from 'react-router-dom';
import { CONTACT, T, useLang, whatsappLink, CUSTOM_PLAN_MESSAGE } from '../i18n.jsx';
import Icon, { WhatsAppIcon } from '../components/Icon.jsx';
import PageHero from '../components/PageHero.jsx';
import { Arrow, PackageCard } from '../components/Bits.jsx';

const factorIcons = ['crane', 'cart', 'people', 'bank', 'doc', 'percent'];

export default function Packages() {
  const { t, lang } = useLang();
  const P = T.packages;
  return (
    <>
      <PageHero title={P.title} text={P.sub} />
      <section className="container-x py-8">
        <div className="grid items-stretch gap-6 pt-3 lg:grid-cols-3 [&>*]:min-w-0">
          <PackageCard id="essential" icon="calculator" name={P.essential.name} tag={P.essential.tag} items={P.essential.items} optional={P.essential.optional} ctaLabel={P.quote} badge={P.essential.badge} />
          <PackageCard id="growth" popular accent icon="chart" name={P.growth.name} tag={P.growth.tag} lead={P.growth.lead} items={P.growth.items} ctaLabel={P.quote} />
          <PackageCard id="partner" icon="handshake" name={P.partner.name} tag={P.partner.tag} lead={P.partner.lead} items={P.partner.items} ctaLabel={P.discuss} waKind="discuss" badge={['Integrated Solutions', 'حلول متكاملة']} />
        </div>

        {/* custom */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-soft px-6 py-4">
          <div className="flex items-center gap-4">
            <Icon name="puzzle" className="h-12 w-12 text-teal-600" stroke={1.4} />
            <div>
              <h3 className="text-lg font-bold">{t(P.customTitle)}</h3>
              <p className="text-sm text-ink/85">{t(P.customText)}</p>
            </div>
          </div>
          <a href={whatsappLink(lang, CUSTOM_PLAN_MESSAGE)} target="_blank" rel="noopener noreferrer" className="btn-outline px-6"><WhatsAppIcon className="h-5 w-5" />{t(P.custom)}</a>
        </div>

        {/* pricing */}
        <div className="mt-10">
          <div className="text-center">
            <h2 className="section-title">{t(P.pricingTitle)}</h2>
            <p className="mt-1 text-sm text-ink/85">{t(P.pricingText)}</p>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {P.factors.map((f, i) => (
              <li key={i} className={`flex flex-col items-center gap-2 px-2 text-center text-sm ${i > 0 ? 'lg:border-s lg:border-ink/15' : ''}`}>
                <Icon name={factorIcons[i]} className="h-9 w-9 text-ink" stroke={1.5} />
                <span>{t(f)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* get started */}
      <section className="bg-gradient-to-r from-navy-900 via-navy to-[#0a4a7a] text-white">
        <div className="container-x grid items-center gap-5 py-6 lg:grid-cols-[1.2fr_auto_auto_auto]">
          <div className="flex items-center gap-4">
            <Icon name="chart" className="h-12 w-12 text-white" />
            <div>
              <h3 className="text-xl font-bold text-white">{t(P.startTitle)}</h3>
              <p className="text-sm text-white/90">{t(P.startText)}</p>
            </div>
          </div>
          <a href={whatsappLink(lang)} target="_blank" rel="noreferrer" dir="ltr" className="flex items-center gap-3 text-lg font-semibold lg:border-s lg:border-white/30 lg:ps-6"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366]"><WhatsAppIcon className="h-6 w-6" /></span>{CONTACT.phone}</a>
          <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 text-sm lg:border-s lg:border-white/30 lg:ps-6"><Icon name="mail" className="h-6 w-6" />{CONTACT.email}</a>
          <Link to="/contact" className="btn-teal border border-white/40 px-6 py-3">{t(T.common.contact)} <Arrow /></Link>
        </div>
      </section>
    </>
  );
}
