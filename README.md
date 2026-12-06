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

## Contact form emails
The form posts to `/api/contact` (`server/index.js`). Each submission sends two emails:
1. to the owner (`OWNER_EMAIL`) with the visitor's name, email, phone, service and message (Reply goes to the visitor);
2. to the visitor: "Thank you, we will contact you soon" (Arabic or English, matching the site language).

Setup:
1. `copy .env.example .env` (Windows) / `cp .env.example .env`, then fill in `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, `OWNER_EMAIL`.
2. Development: `npm run dev:full` (website + mail server together).
3. Test without sending anything: set `MAIL_DRY_RUN=1` in `.env`; the emails are printed in the terminal.
4. Production: `npm run build` then `npm start` (one Node server serves the site and the API).
   Static hosting (Vercel/Netlify) alternative: `api/contact.js` is the same handler as a serverless function;
   set the same variables in the host's dashboard. If the API lives on another domain, set `VITE_API_URL` at build time.
Built-in protections: server-side validation, hidden honeypot field, 5 requests / 10 min / IP, HTML-escaped emails.

## Company profile PDF
`public/SKC-Company-Profile.pdf` (compressed copy of the supplied profile). The "الملف التعريفي / Company Profile"
buttons (Home, About and Why SKC pages) open it in a new tab. To replace it, overwrite that file.

## Version 2 notes
- Site starts in Arabic (RTL). The two-flag button in the top bar switches the whole site to English (LTR) and back; the choice is remembered.
- Scroll progress bar sits under the navigation. All buttons/links show a pointer cursor. Plan cards get a soft shadow on hover.
- WhatsApp links (floating button, contact page, packages page, "get in touch" strip) open with a prefilled message. Edit `WA_MESSAGE` in `src/i18n.jsx`.
- Footer disclaimer text: `T.footer.disclaimer` in `src/i18n.jsx`.

## Version 5 notes
- Starts in Arabic + light theme. One-flag language button (shows the language you will switch to).
- Plan buttons open WhatsApp with a message naming the plan (`planMessage` in `src/i18n.jsx`).
- Cards grow slightly and take the teal border/button colour on hover (form excluded). Breadcrumbs removed. Profile button in About / How We Work heroes.
"# SKC" 
