import { Link, useLocation } from 'react-router-dom';
import { CONTACT, T, useLang, whatsappLink } from '../i18n.jsx';
import Icon, { LinkedInIcon, WhatsAppIcon, XIcon, YouTubeIcon } from './Icon.jsx';
import Logo from './Logo.jsx';

export default function Footer() {
  const { t } = useLang();
  const loc = useLocation();
  const links = [
    ['/', T.nav.home], ['/about', T.nav.about], ['/services', T.nav.services],
    ['/industries', T.footer.industriesWeServe], ['/contact', T.nav.contact],
  ];
  return (
    <footer className="bg-navy text-white dark:bg-[#07101f]">
      <div className="container-x grid gap-8 py-10 md:grid-cols-2 lg:grid-cols-[0.9fr_2.3fr_1.3fr_auto] lg:items-start">
        <div><Logo light stacked className="items-start" /></div>

        <nav aria-label="Footer" className="lg:border-s lg:border-white/25 lg:ps-8">
          <ul className="grid gap-x-8 gap-y-1 text-[15px] sm:grid-cols-2">
            {[...links, ['/privacy', T.footer.privacy], ['/terms', T.footer.terms]].map(([to, label]) => {
              const active = to === '/' ? loc.pathname === '/' : loc.pathname.startsWith(to);
              return (
                <li key={to}>
                  <Link to={to} className={`group flex items-center gap-3 rounded-full py-1.5 transition ${active ? 'font-semibold text-teal-300' : 'text-white hover:text-teal-300'}`}>
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition ${active ? 'bg-teal-500 text-white' : 'text-white/60 group-hover:bg-teal-500/25 group-hover:text-teal-300'}`}>
                      <Icon name="chevrons" className="h-4 w-4 rtl:-scale-x-100" stroke={2.2} />
                    </span>
                    {t(label)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <ul className="space-y-2 text-sm lg:border-s lg:border-white/25 lg:ps-8">
          <li className="flex items-center gap-2"><Icon name="pin" className="h-4 w-4 text-white/90" />{t(T.contact.address)}</li>
          <li className="flex items-center gap-2" dir="ltr"><Icon name="phone" className="h-4 w-4" />{CONTACT.phone}</li>
          <li className="flex items-center gap-2"><Icon name="mail" className="h-4 w-4" /><a href={`mailto:${CONTACT.email}`} className="hover:text-teal-400">{CONTACT.email}</a></li>
        </ul>

        <div className="flex items-center gap-4 lg:border-s lg:border-white/25 lg:ps-8">
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-teal-400"><LinkedInIcon className="h-6 w-6" /></a>
          <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="hover:text-teal-400"><XIcon className="h-6 w-6" /></a>
          <a href="https://www.youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="hover:text-teal-400"><YouTubeIcon className="h-7 w-7" /></a>
        </div>
      </div>
      <div className="border-t border-white/25 pb-20 pt-4 text-center text-xs leading-relaxed text-white/90 sm:pb-6">
        <div className="container-x">
          <p className="mx-auto max-w-4xl">{t(T.footer.disclaimer)}</p>
          <p className="mt-2 font-semibold">{t(T.footer.rights)}</p>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  const { lang } = useLang();
  return (
    <a
      href={whatsappLink(lang)}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-5 end-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-card transition hover:scale-105"
    >
      <WhatsAppIcon className="h-8 w-8" />
    </a>
  );
}
