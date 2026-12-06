// Optional: the same contact handler as a Vercel / Netlify-style serverless function,
// for hosting the website as a static site without running server/index.js.
// Set the same environment variables (see .env.example) in your hosting dashboard.
import { rateLimited, sendContactEmails, validate } from '../server/mailer.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  if (body.company_website) return res.status(200).json({ ok: true });

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket?.remoteAddress || 'unknown';
  if (rateLimited(ip)) return res.status(429).json({ ok: false, error: 'rate_limited' });

  const { data, fields, ok } = validate(body);
  if (!ok) return res.status(400).json({ ok: false, error: 'validation', fields });
  try {
    await sendContactEmails(data, { ip });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('[contact] send failed:', err.message);
    return res.status(502).json({ ok: false, error: 'send_failed' });
  }
}
