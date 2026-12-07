# SKC Business Solutions website

React 18 + Vite + Tailwind CSS + React Router. Bilingual (English / Arabic, with RTL layout).

    npm install
    npm run dev      # local dev server
    npm run build    # production build in dist/ (deploy anywhere static)

Notes
- Pages: Home, About, Services, Packages, Industries, Why SKC, How We Work, Contact, Privacy, Terms.
- All copy (EN + AR) lives in `src/i18n.jsx`. Contact details are in `CONTACT` at the top of that file.
- Photos in `public/images/` were cropped from the design mockups at low resolution; replace with the originals.
- For static hosting, configure a fallback to index.html so deep links (e.g. /packages) work.

## Fonts, theme and language
- English uses Inter. Arabic uses DIN Next Arabic. It is a licensed font, so add your files to `public/fonts/`
  (names are listed in `public/fonts/README.txt`). Until then Arabic falls back to Tajawal.
- Light / dark theme: moon/sun button in the top bar (remembers choice, follows the OS on first visit).
  Colors are CSS variables in `src/index.css`.
- Language: Saudi flag = Arabic, US flag = English.
- Hero headline typing speed: `speed` / `delay` props in `src/components/Typewriter.jsx`.
 

