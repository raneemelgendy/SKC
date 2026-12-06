import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CONTACT, T, useLang, whatsappLink } from '../i18n.jsx';
import Icon, { WhatsAppIcon } from '../components/Icon.jsx';
import PageHero from '../components/PageHero.jsx';
import { Arrow } from '../components/Bits.jsx';

const API = import.meta.env.VITE_API_URL || '';
const serviceKeys = ['accounting', 'tax', 'procurement', 'financial', 'project', 'support', 'packages', 'other'];

function Info({ icon, label, children }) {
  const { t } = useLang();
  return (
    <li className="flex items-start gap-4">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal-500 text-white"><Icon name={icon} className="h-6 w-6" /></span>
      <div className="min-w-0 leading-snug">
        <p className="font-semibold">{t(label)}</p>
        {children}
      </div>
    </li>
  );
}

export default function Contact() {
  const { t, lang } = useLang();
  const C = T.contact;
  const [params] = useSearchParams();
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: params.get('service') || '', message: '' });
  const [status, setStatus] = useState(null); // null | required | invalid | sending | sent | failed | tooMany
  const [bad, setBad] = useState({});
  const [honey, setHoney] = useState(''); // hidden anti-spam field
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  // Sends the form to the mail API (server/index.js). The server emails the owner the visitor's
  // details and emails the visitor a thank-you message.
  const submit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const flags = {
      name: form.name.trim().length < 2,
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()),
      message: form.message.trim().length < 5,
      phone: !!form.phone.trim() && !/^[0-9+()\-\s]{6,30}$/.test(form.phone.trim()),
    };
    setBad(flags);
    if (flags.name || flags.email || flags.message) { setStatus('required'); return; }
    if (flags.phone) { setStatus('invalid'); return; }

    setStatus('sending');
    try {
      const res = await fetch(`${API}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, lang, company_website: honey }),
      });
      if (res.ok) {
        setStatus('sent');
        setBad({});
        setForm({ name: '', email: '', phone: '', service: '', message: '' });
      } else if (res.status === 429) setStatus('tooMany');
      else if (res.status === 400) {
        const j = await res.json().catch(() => ({}));
        setBad(j.fields || {});
        setStatus('invalid');
      } else setStatus('failed');
    } catch {
      setStatus('failed');
    }
  };

  const base = 'w-full rounded-xl border bg-soft px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink/70 focus:bg-surface disabled:opacity-60';
  const field = (k) => `${base} ${bad[k] ? 'border-red-500 focus:border-red-500' : 'border-line focus:border-teal-500'}`;
  const ph = (pair) => t(pair);

  return (
    <>
      <PageHero title={C.title} subtitle={C.sub} />
      <section className="container-x grid gap-8 py-10 lg:grid-cols-[1fr_1.1fr_1.5fr] [&>*]:min-w-0">
        <div>
          <h2 className="text-2xl font-bold">{t(C.detailsTitle)}</h2>
          <span className="mt-1 block h-1 w-14 rounded bg-teal-500" />
          <ul className="mt-6 space-y-5">
            <Info icon="phone" label={C.phone}><a href={`tel:+${CONTACT.phoneIntl}`} dir="ltr" className="block text-lg font-bold">{CONTACT.phone}</a></Info>
            <Info icon="mail" label={C.email}><a href={`mailto:${CONTACT.email}`} className="block text-base font-bold [overflow-wrap:anywhere] sm:text-lg">{CONTACT.email}</a></Info>
            <Info icon="pin" label={C.office}>
              <p className="font-bold">{t(C.address)}</p>
              <p className="text-sm">{t(C.address2)}</p>
              <p className="text-sm">{t(C.zip)}</p>
            </Info>
            <Info icon="clock" label={C.hours}><p className="text-sm font-bold">{t(C.hoursText)}</p></Info>
          </ul>
        </div>

        <img src="/images/building.jpg" alt="SKC headquarters" className="h-full max-h-[420px] w-full rounded-2xl object-cover shadow-card" loading="lazy" />

        <form onSubmit={submit} noValidate className="relative rounded-2xl border border-line bg-surface p-6 shadow-card">
          <h2 className="text-2xl font-bold">{t(C.formTitle)}</h2>
          <span className="mt-1 block h-1 w-14 rounded bg-teal-500" />
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="sr-only" htmlFor="name">{t(C.name)}</label>
            <input id="name" className={field('name')} aria-invalid={!!bad.name} disabled={status === 'sending'} placeholder={ph(C.name)} value={form.name} onChange={set('name')} autoComplete="name" />
            <label className="sr-only" htmlFor="email">{t(C.emailF)}</label>
            <input id="email" type="email" className={field('email')} aria-invalid={!!bad.email} disabled={status === 'sending'} placeholder={ph(C.emailF)} value={form.email} onChange={set('email')} autoComplete="email" />
            <label className="sr-only" htmlFor="phone">{t(C.phoneF)}</label>
            <input id="phone" type="tel" className={field('phone')} aria-invalid={!!bad.phone} disabled={status === 'sending'} placeholder={ph(C.phoneF)} value={form.phone} onChange={set('phone')} autoComplete="tel" />
            <label className="sr-only" htmlFor="service">{t(C.serviceType)}</label>
            <select id="service" className={field('service')} disabled={status === 'sending'} value={form.service} onChange={set('service')}>
              <option value="">{lang === 'ar' ? C.serviceType[1] : C.serviceType[0]}</option>
              {C.options.map((o, i) => <option key={i} value={serviceKeys[i]}>{lang === 'ar' ? o[1] : o[0]}</option>)}
            </select>
            <label className="sr-only" htmlFor="message">{t(C.message)}</label>
            <textarea id="message" rows={5} className={`${field('message')} sm:col-span-2`} aria-invalid={!!bad.message} disabled={status === 'sending'} placeholder={ph(C.message)} value={form.message} onChange={set('message')} />
          </div>
          {/* honeypot: hidden from people, bots fill it in */}
          <div aria-hidden="true" className="absolute -start-[9999px] h-0 w-0 overflow-hidden">
            <label>Website<input tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} /></label>
          </div>

          <div aria-live="polite">
            {status === 'required' && <p role="alert" className="mt-3 text-sm font-medium text-red-600 dark:text-red-400">{t(C.required)}</p>}
            {status === 'invalid' && <p role="alert" className="mt-3 text-sm font-medium text-red-600 dark:text-red-400">{t(C.invalid)}</p>}
            {status === 'failed' && <p role="alert" className="mt-3 text-sm font-medium text-red-600 dark:text-red-400">{t(C.failed)}</p>}
            {status === 'tooMany' && <p role="alert" className="mt-3 text-sm font-medium text-red-600 dark:text-red-400">{t(C.tooMany)}</p>}
            {status === 'sent' && (
              <div role="status" className="mt-4 flex items-start gap-3 rounded-xl border border-teal-500/40 bg-teal-500/10 p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-500 text-white"><Icon name="check" className="h-4 w-4" stroke={3} /></span>
                <div><p className="font-semibold text-ink">{t(C.sent)}</p><p className="text-sm text-ink/80">{t(C.sentHint)}</p></div>
              </div>
            )}
          </div>

          <button type="submit" disabled={status === 'sending'} className="btn-teal mt-5 w-full py-3 text-base disabled:cursor-wait disabled:opacity-80">
            {status === 'sending'
              ? <>{t(C.sendingBtn)}</>
              : <><Icon name="send" className="h-5 w-5 rtl:-scale-x-100" />{t(C.send)}</>}
          </button>

          {/* loading bar while the message is being sent */}
          {status === 'sending' && (
            <div role="progressbar" aria-label={t(C.sending)} className="mt-3">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-line"><div className="bar-indeterminate h-full w-1/3 rounded-full bg-gradient-to-r from-teal-600 to-teal-400" /></div>
              <p className="mt-1.5 text-center text-xs text-ink/70">{t(C.sending)}</p>
            </div>
          )}
        </form>
      </section>

      <section className="bg-soft">
        <div className="container-x grid items-center gap-5 py-5 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_auto]">
          <div className="flex items-center gap-3"><Icon name="handshake" className="h-12 w-12 text-ink" stroke={1.4} /><div><p className="font-bold">{t(C.band[0])}</p><p className="text-sm">{t(C.band[1])}</p></div></div>
          <div className="flex items-center gap-3 lg:border-s lg:border-ink/20 lg:ps-5"><Icon name="shield" className="h-10 w-10 text-ink" stroke={1.4} /><div><p className="font-bold">{t(C.trusted[0])}</p><p className="text-sm">{t(C.trusted[1])}</p></div></div>
          <div className="flex items-center gap-3 lg:border-s lg:border-ink/20 lg:ps-5"><Icon name="chart" className="h-10 w-10 text-ink" stroke={1.4} /><div><p className="font-bold">{t(C.expert[0])}</p><p className="text-sm">{t(C.expert[1])}</p></div></div>
          <a href={whatsappLink(lang)} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 rounded-full bg-[#1fb14f] px-5 py-3 font-semibold text-white shadow-card hover:brightness-110">
            <span className="flex items-center gap-3"><WhatsAppIcon className="h-9 w-9" />{t(C.whatsapp)}</span><Arrow />
          </a>
        </div>
      </section>
    </>
  );
}
