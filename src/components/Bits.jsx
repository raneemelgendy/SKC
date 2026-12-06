import { Link } from 'react-router-dom';
import { CONTACT, T, useLang, whatsappLink, planMessage } from '../i18n.jsx';
import Icon, { WhatsAppIcon } from './Icon.jsx';

const arrowCls = 'h-4 w-4 rtl:rotate-180';

export function Arrow() { return <Icon name="arrow" className={arrowCls} />; }

export function Check({ children, bold = false }) {
  return (
    <li className="check">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-500 text-white"><Icon name="check" className="h-3 w-3" stroke={3} /></span>
      <span className={bold ? 'font-semibold' : ''}>{children}</span>
    </li>
  );
}

export function SectionTitle({ title, sub }) {
  const { t } = useLang();
  return (
    <div className="mb-8 text-center">
      <div className="flex items-center gap-4">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-teal-500/50 rtl:rotate-180" />
        <h2 className="section-title">{t(title)}</h2>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-teal-500/50 rtl:rotate-180" />
      </div>
      {sub && <p className="mt-1 text-sm text-ink/80">{t(sub)}</p>}
    </div>
  );
}

// Dark navy "Get in touch" strip: WhatsApp + phone + email + web + CTA
export function GetInTouchBar() {
  const { t, lang } = useLang();
  return (
    <section className="bg-gradient-to-r from-navy-900 via-navy to-[#0a4a7a] text-white">
      <div className="container-x grid items-center gap-5 py-6 lg:grid-cols-[1.3fr_auto_auto_auto_auto] lg:gap-8">
        <div className="flex items-center gap-4">
          <a href={whatsappLink(lang)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#25D366] transition hover:scale-105"><WhatsAppIcon className="h-8 w-8" /></a>
          <div>
            <h3 className="text-xl font-bold text-white">{t(T.home.touchTitle)}</h3>
            <p className="text-sm text-white/90">{t(T.home.touchText)}</p>
          </div>
        </div>
        <a href={`tel:+${CONTACT.phoneIntl}`} dir="ltr" className="flex items-center gap-2 font-semibold lg:border-s lg:border-white/30 lg:ps-6"><Icon name="phone" className="h-5 w-5" />{CONTACT.phone}</a>
        <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 text-sm lg:border-s lg:border-white/30 lg:ps-6"><Icon name="mail" className="h-5 w-5" />{CONTACT.email}</a>
        <span className="hidden items-center gap-2 text-sm lg:flex lg:border-s lg:border-white/30 lg:ps-6"><Icon name="globe" className="h-5 w-5" /><span dir="ltr">{CONTACT.web}</span></span>
        <Link to="/contact" className="btn-teal justify-self-start border border-white/40 px-6 py-3 lg:justify-self-end">{t(T.common.contact)} <Arrow /></Link>
      </div>
    </section>
  );
}

// Navy CTA banner with a title/text, a button and 3 small badges
export function CtaBanner({ title, text, badges, icons = ['handshake', 'shield', 'chart'], light = false }) {
  const { t } = useLang();
  return (
    <section className="container-x py-6">
      <div className={`grid items-center gap-6 overflow-hidden rounded-2xl p-6 shadow-card lg:grid-cols-[1.3fr_1.5fr] ${light ? 'bg-soft' : 'bg-gradient-to-r from-navy via-navy to-[#0a4a7a] text-white'}`}>
        <div className="flex flex-wrap items-center gap-5">
          <div>
            <h2 className={`text-2xl font-bold sm:text-3xl ${light ? '' : 'text-white'}`}>{t(title)}</h2>
            <p className="mt-1 text-sm opacity-90">{t(text)}</p>
          </div>
          <Link to="/contact" className={light ? 'btn-teal' : 'btn-white'}>{t(T.common.contact)} <Arrow /></Link>
        </div>
        <ul className="grid grid-cols-3 gap-2 text-center text-sm">
          {badges.map((b, i) => (
            <li key={i} className={`flex flex-col items-center gap-2 px-2 ${i > 0 ? 'border-s border-white/30' : ''}`}>
              <Icon name={icons[i]} className={`h-9 w-9 ${light ? 'text-ink' : 'text-sky-100'}`} />
              <span>{t(b)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// --- Package card, used on Home (compact) and Packages (full) ---
export function PackageCard({ id, icon, name, tag, items, lead, popular, ctaLabel, compact, optional, badge, accent, waKind = 'quote' }) {
  const { t, lang } = useLang();
  return (
    <article id={id} className={`relative flex flex-col rounded-2xl bg-surface p-5 pt-8 shadow-card card-hover transition-shadow duration-300 hover:shadow-[0_14px_34px_-10px_rgb(16_42_77/0.28)] ${popular ? 'border-2 border-teal-500 ring-4 ring-teal-100 dark:ring-teal-500/20' : 'border border-line'}`}>
      {popular && (
        <span className="absolute -top-3.5 start-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-teal-500 px-5 py-1 text-sm font-bold text-white rtl:translate-x-1/2">
          {t(T.packages.popular)} <Icon name="star" className="h-4 w-4" />
        </span>
      )}
      {badge && !popular && (
        <span className="absolute -top-3.5 start-1/2 -translate-x-1/2 whitespace-nowrap rounded-xl bg-navy px-6 py-1 text-base font-bold text-white rtl:translate-x-1/2">{t(badge)}</span>
      )}
      <div className="flex items-center gap-4 border-b border-teal-500/30 pb-3">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center text-ink"><Icon name={icon} className="h-11 w-11" stroke={1.5} /></span>
        <div>
          <h3 className="text-xl font-extrabold tracking-wide text-ink">{t(name)}</h3>
          <p className="text-sm text-ink/85">{t(tag)}</p>
        </div>
      </div>
      <ul className={`mt-4 flex-1 space-y-2 ${compact ? '' : 'min-h-[190px]'}`}>
        {lead && <Check bold>{t(lead)}</Check>}
        {items.map((it, i) => <Check key={i}>{t(it)}</Check>)}
      </ul>
      {optional && <p className="mt-3 flex items-center justify-center gap-2 rounded-full bg-soft px-3 py-2 text-xs font-medium text-ink"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal-500 text-white">+</span>{t(optional)}</p>}
      <a href={whatsappLink(lang, planMessage(name, waKind))} target="_blank" rel="noopener noreferrer" className={`mt-4 self-center ${accent ? 'btn-teal' : 'btn-navy'} px-7`}><WhatsAppIcon className="h-5 w-5" />{t(ctaLabel)}</a>
    </article>
  );
}

// Opens the company profile PDF in a new browser tab (no `download` attribute, so it is viewed, not saved).
export function ProfileButton({ className = 'btn-outline' }) {
  const { t } = useLang();
  return (
    <a href="/SKC-Company-Profile.pdf" target="_blank" rel="noopener noreferrer" className={className}>
      <Icon name="doc" className="h-4 w-4" />
      {t(T.common.profile)}
      <Icon name="external" className="h-4 w-4 rtl:-scale-x-100" />
    </a>
  );
}
