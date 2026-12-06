// Contact-form mail logic, shared by the Express server (server/index.js)
// and the optional serverless handler (api/contact.js).
import nodemailer from 'nodemailer';

const SERVICES = {
  accounting: ['Accounting & Bookkeeping', 'المحاسبة ومسك الدفاتر'],
  tax: ['Tax & VAT Services', 'الخدمات الضريبية'],
  procurement: ['Procurement Management', 'إدارة المشتريات'],
  financial: ['Financial Management', 'الإدارة المالية'],
  project: ['Project Cost Control', 'مراقبة تكاليف المشاريع'],
  support: ['Business Support Services', 'خدمات دعم الأعمال'],
  packages: ['Packages / Quotation', 'الباقات / عرض سعر'],
  other: ['Other', 'أخرى'],
};

const BRAND = { navy: '#0B2D5B', teal: '#00A3B5' };

export const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// strip line breaks so user text can never inject mail headers
const oneLine = (s = '') => String(s).replace(/[\r\n\t]+/g, ' ').trim();

// ---------- validation ----------
export function validate(body = {}) {
  const data = {
    name: oneLine(body.name).slice(0, 100),
    email: oneLine(body.email).slice(0, 254),
    phone: oneLine(body.phone).slice(0, 30),
    service: oneLine(body.service).slice(0, 30),
    message: String(body.message ?? '').trim().slice(0, 3000),
    lang: body.lang === 'ar' ? 'ar' : 'en',
  };
  const fields = {};
  if (data.name.length < 2) fields.name = true;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) fields.email = true;
  if (data.phone && !/^[0-9+()\-\s]{6,30}$/.test(data.phone)) fields.phone = true;
  if (data.service && !SERVICES[data.service]) fields.service = true;
  if (data.message.length < 5) fields.message = true;
  return { data, fields, ok: Object.keys(fields).length === 0 };
}

// ---------- simple in-memory rate limit (per IP) ----------
const hits = new Map();
export function rateLimited(ip, max = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
  return list.length > max;
}

// ---------- transport ----------
let transporter;
function getTransport() {
  if (transporter) return transporter;
  if (process.env.MAIL_DRY_RUN === '1') {
    // Nothing is sent: messages are built and printed to the console. Used for local testing.
    transporter = nodemailer.createTransport({ jsonTransport: true });
    transporter.dryRun = true;
    return transporter;
  }
  const { SMTP_HOST, SMTP_PORT = '587', SMTP_SECURE, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error('SMTP is not configured. Copy .env.example to .env and fill in SMTP_HOST, SMTP_USER and SMTP_PASS.');
  }
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: SMTP_SECURE ? SMTP_SECURE === 'true' : Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return transporter;
}

const row = (label, value) =>
  `<tr><td style="padding:8px 12px;background:#f4f7fb;font-weight:600;color:${BRAND.navy};width:130px;vertical-align:top;border-bottom:1px solid #e3edf9">${label}</td>` +
  `<td style="padding:8px 12px;border-bottom:1px solid #e3edf9;color:#1b2a41">${value}</td></tr>`;

const shell = (dir, title, inner) => `<!doctype html><html dir="${dir}"><body style="margin:0;padding:24px 12px;background:#eef3f9;font-family:Tahoma,Arial,'Segoe UI',sans-serif">
<table role="presentation" align="center" width="100%" style="max-width:600px;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #dbe6f3" cellpadding="0" cellspacing="0">
<tr><td style="background:${BRAND.navy};padding:20px 24px;color:#fff;font-size:20px;font-weight:700">SKC Business Solutions<br><span style="font-size:13px;font-weight:400;color:#9fe3ec">${esc(title)}</span></td></tr>
<tr><td style="padding:24px;color:#1b2a41;font-size:15px;line-height:1.7">${inner}</td></tr>
<tr><td style="background:#f4f7fb;padding:14px 24px;font-size:12px;color:#5b6b82;text-align:center">www.skc-services.com &bull; info@skc-services.com &bull; 0559362202</td></tr>
</table></body></html>`;

// ---------- email 1: to the owner ----------
function ownerEmail(d, meta) {
  const [svcEn, svcAr] = SERVICES[d.service] || ['—', '—'];
  const when = new Date().toLocaleString('en-GB', { timeZone: 'Asia/Riyadh', dateStyle: 'medium', timeStyle: 'short' });
  const html = shell('ltr', 'New website inquiry', `
    <p style="margin:0 0 16px">You received a new message from the website contact form.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e3edf9;border-radius:8px;border-collapse:separate;overflow:hidden">
      ${row('Name', esc(d.name))}
      ${row('Email', `<a href="mailto:${esc(d.email)}" style="color:${BRAND.teal}">${esc(d.email)}</a>`)}
      ${row('Phone', d.phone ? `<a href="tel:${esc(d.phone)}" style="color:${BRAND.teal}">${esc(d.phone)}</a>` : '—')}
      ${row('Service', `${esc(svcEn)} / ${esc(svcAr)}`)}
      ${row('Message', esc(d.message).replace(/\n/g, '<br>'))}
      ${row('Site language', d.lang === 'ar' ? 'Arabic' : 'English')}
      ${row('Received', esc(when) + ' (Riyadh)')}
    </table>
    <p style="margin:16px 0 0;font-size:13px;color:#5b6b82">Just press <b>Reply</b> to answer ${esc(d.name)} directly.</p>`);
  const text = [
    'New website inquiry', '',
    `Name: ${d.name}`, `Email: ${d.email}`, `Phone: ${d.phone || '-'}`,
    `Service: ${svcEn} / ${svcAr}`, `Language: ${d.lang}`, `Received: ${when} (Riyadh)`, '', d.message,
  ].join('\n');
  return {
    from: process.env.MAIL_FROM || process.env.SMTP_USER,
    to: (process.env.OWNER_EMAIL || 'info@skc-services.com').split(',').map((s) => s.trim()).filter(Boolean),
    replyTo: { name: d.name, address: d.email },
    subject: oneLine(`New website inquiry — ${d.name}${d.service ? ` (${svcEn})` : ''}`),
    text, html,
  };
}

// ---------- email 2: thank-you to the visitor ----------
function userEmail(d) {
  const ar = d.lang === 'ar';
  const [svcEn, svcAr] = SERVICES[d.service] || [null, null];
  const svc = ar ? svcAr : svcEn;
  const copy = ar
    ? {
        subject: 'شكراً لتواصلك مع SKC لحلول الأعمال',
        title: 'شكراً لتواصلك معنا',
        hi: `عزيزي/عزيزتي ${esc(d.name)}،`,
        body: 'شكراً لتواصلك مع <b>SKC لحلول الأعمال</b>. لقد استلمنا رسالتك وسيتواصل معك فريقنا قريباً.',
        sum: 'ملخص رسالتك',
        svcLabel: 'الخدمة', msgLabel: 'الرسالة',
        urgent: 'للأمور العاجلة يمكنك الاتصال بنا على <b dir="ltr">0559362202</b>.',
        bye: 'مع أطيب التحيات،<br>فريق SKC لحلول الأعمال',
      }
    : {
        subject: 'Thank you for contacting SKC Business Solutions',
        title: 'Thank you for contacting us',
        hi: `Dear ${esc(d.name)},`,
        body: 'Thank you for contacting <b>SKC Business Solutions</b>. We have received your message and our team will contact you soon.',
        sum: 'Your message',
        svcLabel: 'Service', msgLabel: 'Message',
        urgent: 'For anything urgent, call us on <b>0559362202</b>.',
        bye: 'Best regards,<br>SKC Business Solutions Team',
      };
  const html = shell(ar ? 'rtl' : 'ltr', copy.title, `
    <p style="margin:0 0 12px">${copy.hi}</p>
    <p style="margin:0 0 16px">${copy.body}</p>
    <p style="margin:0 0 8px;font-weight:700;color:${BRAND.navy}">${copy.sum}</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e3edf9;border-radius:8px;border-collapse:separate;overflow:hidden">
      ${svc ? row(copy.svcLabel, esc(svc)) : ''}
      ${row(copy.msgLabel, esc(d.message).replace(/\n/g, '<br>'))}
    </table>
    <p style="margin:16px 0">${copy.urgent}</p>
    <p style="margin:0">${copy.bye}</p>`);
  const text = ar
    ? `عزيزي/عزيزتي ${d.name}،\n\nشكراً لتواصلك مع SKC لحلول الأعمال. لقد استلمنا رسالتك وسيتواصل معك فريقنا قريباً.\n\nللأمور العاجلة: 0559362202\n\nفريق SKC لحلول الأعمال`
    : `Dear ${d.name},\n\nThank you for contacting SKC Business Solutions. We have received your message and our team will contact you soon.\n\nFor anything urgent: 0559362202\n\nSKC Business Solutions Team`;
  return {
    from: process.env.MAIL_FROM || process.env.SMTP_USER,
    to: { name: d.name, address: d.email },
    replyTo: (process.env.OWNER_EMAIL || 'info@skc-services.com').split(',')[0].trim(),
    subject: copy.subject,
    text, html,
  };
}

// Sends both emails. The owner email must succeed (it carries the lead); the thank-you
// email is best-effort so a typo in the visitor's address never loses the inquiry.
export async function sendContactEmails(d, meta = {}) {
  const tx = getTransport();
  const owner = await tx.sendMail(ownerEmail(d, meta));
  let thanks = null;
  try {
    thanks = await tx.sendMail(userEmail(d));
  } catch (err) {
    console.warn('[mail] thank-you email failed:', err.message);
  }
  if (tx.dryRun) {
    console.log('\n[mail:dry-run] OWNER EMAIL\n', JSON.parse(owner.message));
    if (thanks) console.log('\n[mail:dry-run] THANK-YOU EMAIL\n', JSON.parse(thanks.message));
  }
  return { owner: true, thanks: !!thanks };
}
