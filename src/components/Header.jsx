import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { CONTACT, T, useLang } from '../i18n.jsx';
import { useTheme } from '../theme.jsx';
import Icon from './Icon.jsx';
import Logo from './Logo.jsx';
import { SaudiFlag, USFlag } from './Flags.jsx';

const pkgLinks = [
  { id: 'essential', t: ['Essential', 'الأساسية'] },
  { id: 'growth', t: ['Business Growth', 'نمو الأعمال'] },
  { id: 'partner', t: ['Business Partner', 'شريك الأعمال'] },
];

function useNavItems() {
  return [
    { to: '/', key: 'home', end: true },
    { to: '/about', key: 'about' },
    { to: '/services', key: 'services', children: T.services.items.map((s) => ({ to: `/services#${s.id}`, label: s.t })) },
    { to: '/packages', key: 'packages', children: pkgLinks.map((p) => ({ to: `/packages#${p.id}`, label: p.t })) },
    { to: '/industries', key: 'industries', children: T.industries.items.map((s) => ({ to: `/industries#${s.id}`, label: s.t })) },
    { to: '/why-skc', key: 'why' },
    { to: '/how-we-work', key: 'how' },
    { to: '/contact', key: 'contact' },
  ];
}

function NavItem({ item }) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const label = T.nav[item.key];
  const hasKids = !!item.children;
  return (
    <li className="relative" onMouseEnter={() => hasKids && setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <div className="flex items-center gap-1">
        <NavLink
          to={item.to}
          end={item.end}
          className={({ isActive }) =>
            `group flex flex-col items-center px-3 py-3.5 text-[14.5px] leading-tight transition-colors border-b-[3px] ${
              isActive ? 'text-teal-600 border-teal-500 font-semibold' : 'text-ink border-transparent hover:text-teal-600'
            }`
          }
        >
          <span className="rtl:text-[16px] rtl:font-medium">{t(label)}</span>
        </NavLink>
        {hasKids && (
          <button aria-label="Open submenu" onClick={() => setOpen((o) => !o)} className="-ms-1 text-ink/70 hover:text-teal-600">
            <Icon name="chevron" className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
      {hasKids && open && (
        <ul className="absolute start-0 top-full z-50 min-w-[230px] rounded-xl border border-line bg-surface py-2 shadow-card">
          {item.children.map((c) => (
            <li key={c.to}>
              <Link to={c.to} onClick={() => setOpen(false)} className="block px-4 py-2 text-sm text-ink hover:bg-soft hover:text-teal-600">
                {t(c.label)}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setP(h > 0 ? Math.min(1, window.scrollY / h) : 0);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);
  return (
    <div className="absolute inset-x-0 top-full h-[3px] bg-transparent" aria-hidden="true">
      <div className="h-full origin-[left_center] bg-teal-500 shadow-[0_0_6px_rgb(20_184_166/0.7)] rtl:origin-[right_center]" style={{ transform: `scaleX(${p})`, opacity: p > 0.001 ? 1 : 0 }} />
    </div>
  );
}

export default function Header() {
  const { lang, setLang, t } = useLang();
  const { toggle, isDark } = useTheme();
  const items = useNavItems();
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState('');
  const loc = useLocation();
  const nav = useNavigate();
  const inputRef = useRef(null);

  useEffect(() => setMobile(false), [loc.pathname]);
  useEffect(() => { if (search) inputRef.current?.focus(); }, [search]);

  // Tiny site search: jump to the first page whose label/service/industry matches the query.
  const runSearch = (e) => {
    e.preventDefault();
    const s = q.trim().toLowerCase();
    if (!s) return;
    const pool = [
      ...items.map((i) => ({ to: i.to, text: t(T.nav[i.key]) })),
      ...T.services.items.map((i) => ({ to: `/services#${i.id}`, text: [t(i.t), t(i.d)].join(' ') })),
      ...T.industries.items.map((i) => ({ to: `/industries#${i.id}`, text: [t(i.t), t(i.d)].join(' ') })),
      ...pkgLinks.map((i) => ({ to: `/packages#${i.id}`, text: t(i.t) })),
    ];
    const hit = pool.find((p) => p.text.toLowerCase().includes(s));
    nav(hit ? hit.to : '/contact');
    setSearch(false);
    setQ('');
  };

  return (
    <header className="sticky top-0 z-40 bg-surface shadow-soft">
      {/* top bar */}
      <div className="bg-navy text-[13px] text-white">
        <div className="container-x flex items-center justify-between gap-3 py-2">
          <div className="flex min-w-0 items-center gap-x-5">
            <a href={`tel:+${CONTACT.phoneIntl}`} className="flex items-center gap-2 hover:text-teal-400" dir="ltr"><Icon name="phone" className="h-4 w-4" />{CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`} className="hidden items-center gap-2 border-s border-white/30 ps-5 hover:text-teal-400 sm:flex"><Icon name="mail" className="h-4 w-4" />{CONTACT.email}</a>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {/* language: one flag at a time, showing the language you will switch to (like the theme toggle) */}
            <button
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
              title={lang === 'ar' ? 'English' : 'العربية'}
              className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-full border border-white/30 hover:border-teal-400"
            >
              {lang === 'ar' ? <USFlag className="h-full w-full scale-[1.45] object-cover" /> : <SaudiFlag className="h-full w-full scale-[1.45] object-cover" />}
            </button>
            <button
              onClick={toggle}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Light' : 'Dark'}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 hover:border-teal-400 hover:text-teal-400"
            ><Icon name={isDark ? 'sun' : 'moon'} className="h-4 w-4" /></button>
            <button aria-label="Search" onClick={() => setSearch((s) => !s)} className="flex h-7 w-7 items-center justify-center hover:text-teal-400"><Icon name="search" className="h-[18px] w-[18px]" /></button>
          </div>
        </div>
        {search && (
          <form onSubmit={runSearch} className="container-x pb-2">
            <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder={t(T.searchPlaceholder)} className="w-full rounded-full bg-surface px-4 py-2 text-sm text-ink outline-none" />
          </form>
        )}
      </div>

      {/* main bar */}
      <div className="container-x flex items-center justify-between gap-4">
        <Logo className="py-2" />
        <nav className="hidden xl:block" aria-label="Main">
          <ul className="flex items-center">{items.map((i) => <NavItem key={i.key} item={i} />)}</ul>
        </nav>
        <button aria-label="Menu" className="rounded-lg p-2 text-ink xl:hidden" onClick={() => setMobile((m) => !m)}>
          <Icon name={mobile ? 'close' : 'menu'} className="h-7 w-7" />
        </button>
      </div>

      {mobile && (
        <nav className="max-h-[calc(100vh-6.5rem)] overflow-y-auto border-t border-line bg-surface xl:hidden" aria-label="Mobile">
          <ul className="container-x py-2">
            {items.map((i) => (
              <li key={i.key}>
                <NavLink to={i.to} end={i.end} className={({ isActive }) => `flex items-center justify-between border-b border-line py-3 ${isActive ? 'font-semibold text-teal-600' : 'text-ink'}`}>
                  <span className="rtl:text-[17px]">{t(T.nav[i.key])}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <ScrollProgress />
    </header>
  );
}
