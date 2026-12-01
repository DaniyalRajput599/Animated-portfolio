import express from 'express';
import { rateLimit } from 'express-rate-limit';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sendContactMessage } from './contact-service.js';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDirectory = path.join(projectRoot, 'dist');
const indexFile = path.join(distDirectory, 'index.html');
const deploymentBasePath = '/Animated-portfolio';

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

      const result = await sendContactMessage(req.body, { env, resendFetch });
      return res.status(result.status).json(result.body);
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
