import { Link } from 'react-router-dom';
import { useLang } from '../i18n.jsx';

// Uses the supplied vector logo. In dark mode a light variant (/logo-dark.svg) is shown.
// `light` forces an all-white logo for always-dark backgrounds such as the footer.
export default function Logo({ className = '', light = false, stacked = false }) {
  const { lang } = useLang();
  const size = stacked ? 'h-12 w-auto' : 'h-9 w-auto sm:h-12';
  return (
    <Link to="/" aria-label="SKC Business Solutions — Home" className={`flex items-center ${stacked ? 'flex-col gap-1' : 'gap-3 sm:gap-4'} ${className}`}>
      {light ? (
        <img src="/logo.svg" alt="SKC" style={{ filter: 'brightness(0) invert(1)' }} className={size} />
      ) : (
        <>
          <img src="/logo.svg" alt="SKC" className={`${size} dark:hidden`} />
          <img src="/logo-dark.svg" alt="SKC" className={`${size} hidden dark:block`} />
        </>
      )}
      {stacked ? (
        <span className="text-center text-[11px] font-semibold leading-tight text-white">
          {lang === 'ar' ? 'لحلول الأعمال' : 'BUSINESS SOLUTIONS'}
        </span>
      ) : (
        <span className="hidden border-s border-ink/30 ps-4 text-[13px] font-bold leading-tight text-ink md:block">
          {lang === 'ar' ? <span className="text-[16px]">لحلول الأعمال</span> : 'BUSINESS SOLUTIONS'}
        </span>
      )}
    </Link>
  );
}
