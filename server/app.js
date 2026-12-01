import express from 'express';
import { rateLimit } from 'express-rate-limit';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDirectory = path.join(projectRoot, 'dist');
const indexFile = path.join(distDirectory, 'index.html');
const deploymentBasePath = '/Animated-portfolio';
const avatarFile = path.join(projectRoot, 'public', 'images', 'avatar.svg');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const fallbackMessage = 'Message could not be sent. Please email me directly instead.';

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

function formatSender(from) {
  const address = from.match(/<([^<>]+)>/)?.[1] || from;
  return `Daniyal Portfolio <${address.trim()}>`;
}

function validateSubmission(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Please submit a valid contact form.' };
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const website = typeof body.website === 'string' ? body.website.trim() : '';

  if (website) {
    return { error: 'Invalid form submission.' };
  }

  if (name.length < 2 || name.length > 100) {
    return { error: 'Name must be between 2 and 100 characters.' };
  }

  if (email.length > 254 || !emailPattern.test(email)) {
    return { error: 'Please enter a valid email address.' };
  }

  if (message.length < 10 || message.length > 5000) {
    return { error: 'Message must be between 10 and 5000 characters.' };
  }

  return { name, email, message };
}

export function createApp({ env = process.env, resendFetch = fetch } = {}) {
  const trustProxyHops = Number(env.TRUST_PROXY_HOPS ?? 0);
  if (!Number.isSafeInteger(trustProxyHops) || trustProxyHops < 0) {
    throw new Error('TRUST_PROXY_HOPS must be a non-negative integer.');
  }

  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', trustProxyHops);

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.post(
    '/api/contact',
    rateLimit({
      windowMs: 15 * 60 * 1000,
      limit: 5,
      standardHeaders: true,
      legacyHeaders: false,
      handler: (_req, res) => {
        res.status(429).json({ error: 'Too many messages. Please try again later.' });
      }
    }),
    express.json({ limit: '10kb' }),
    async (req, res) => {
      if (!req.is('application/json')) {
        return res.status(415).json({ error: 'Send the contact form as JSON.' });
      }

      const submission = validateSubmission(req.body);
      if (submission.error) {
        return res.status(400).json({ error: submission.error });
      }

      const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO } = env;
      if (!RESEND_API_KEY || !CONTACT_FROM || !CONTACT_TO) {
        return res.status(503).json({
          error: 'The contact form is not configured yet. Please email me directly.'
        });
      }

      try {
        const resendResponse = await resendFetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${RESEND_API_KEY}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            from: formatSender(CONTACT_FROM),
            to: [CONTACT_TO],
            reply_to: submission.email,
            subject: `Portfolio message from ${submission.name}`,
            text: `Name: ${submission.name}\nEmail: ${submission.email}\n\n${submission.message}`,
            html: `
              <div style="font-family:Arial,sans-serif;color:#172033;line-height:1.6">
                <img src="cid:daniyal-portfolio-avatar" alt="Daniyal Portfolio" width="88" height="88" style="border-radius:50%;object-fit:cover">
                <h2>New portfolio message</h2>
                <p><strong>Name:</strong> ${escapeHtml(submission.name)}</p>
                <p><strong>Email:</strong> ${escapeHtml(submission.email)}</p>
                <p><strong>Message:</strong></p>
                <p style="white-space:pre-wrap">${escapeHtml(submission.message)}</p>
              </div>
            `,
            attachments: [
              {
                filename: 'daniyal-portfolio-avatar.svg',
                content: readFileSync(avatarFile).toString('base64'),
                content_id: 'daniyal-portfolio-avatar',
                content_type: 'image/svg+xml'
              }
            ]
          })
        });

        if (!resendResponse.ok) {
          console.error(`Resend rejected a contact message (HTTP ${resendResponse.status}).`);
          return res.status(502).json({ error: fallbackMessage });
        }

        return res.status(201).json({ message: 'Your message has been sent. Thank you!' });
      } catch (error) {
        console.error('Unable to reach the email service:', error);
        return res.status(502).json({ error: fallbackMessage });
      }
    }
  );

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  if (existsSync(indexFile)) {
    app.use(deploymentBasePath, express.static(distDirectory));
    app.use(express.static(distDirectory));
    app.get(/.*/, (_req, res, next) => {
      res.sendFile(indexFile, (error) => {
        if (error) next(error);
      });
    });
  }

  app.use((req, res) => {
    if (req.path.startsWith('/api/')) {
      return res.status(404).json({ error: 'API route not found.' });
    }
    return res.status(404).send('Not found. Build the React app with npm run build.');
  });

  app.use((error, _req, res, _next) => {
    if (error.type === 'entity.too.large') {
      return res.status(413).json({ error: 'Request is too large.' });
    }
    if (error.type === 'entity.parse.failed') {
      return res.status(400).json({ error: 'Please submit valid JSON.' });
    }

    console.error('Unhandled API error:', error);
    return res.status(500).json({ error: 'An unexpected server error occurred.' });
  });

  return app;
}
