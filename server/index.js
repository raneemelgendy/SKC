import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { rateLimited, sendContactEmails, validate } from './mailer.js';

const app = express();
const PORT = Number(process.env.PORT || 3001);
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');

if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY) || process.env.TRUST_PROXY);
app.disable('x-powered-by');
app.use(express.json({ limit: '20kb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.post('/api/contact', async (req, res) => {
  // Honeypot: real visitors never see/fill this hidden field, bots do. Pretend success.
  if (req.body?.company_website) return res.json({ ok: true });

  if (rateLimited(req.ip)) return res.status(429).json({ ok: false, error: 'rate_limited' });

  const { data, fields, ok } = validate(req.body);
  if (!ok) return res.status(400).json({ ok: false, error: 'validation', fields });

  try {
    await sendContactEmails(data, { ip: req.ip });
    res.json({ ok: true });
  } catch (err) {
    console.error('[contact] send failed:', err.message);
    res.status(502).json({ ok: false, error: 'send_failed' });
  }
});

// In production the same server also serves the built website.
if (fs.existsSync(dist)) {
  app.use(express.static(dist, { index: false, maxAge: '1h', setHeaders: (res, file) => {
    // PDFs open in the browser tab instead of downloading
    if (file.endsWith('.pdf')) res.setHeader('Content-Disposition', 'inline');
  } }));
  app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
}

app.listen(PORT, () => {
  const mode = process.env.MAIL_DRY_RUN === '1' ? 'DRY RUN (no real emails)' : 'SMTP';
  console.log(`SKC server on http://localhost:${PORT}  [mail: ${mode}]`);
});
