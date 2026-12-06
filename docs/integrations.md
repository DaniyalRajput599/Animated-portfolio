# Integrations

This guide explains how the portfolio's frontend, contact API, email provider, and hosting options connect.

## Contact form and Resend

The form in `src/components/Footer.jsx` posts JSON to `/api/contact`. The request is validated by the API, then shared contact-email logic in `server/contact-service.js` sends the message through the Resend HTTP API. The visitor's email is used as the reply-to address; the Resend key stays on the server.

```text
Contact form
  └── POST /api/contact
      ├── Local: Vite proxy → Express → contact service → Resend
      └── Vercel: serverless function → contact service → Resend
```

Configure these server-side environment variables:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Private credential used to authorize Resend requests. |
| `CONTACT_FROM` | Sender address accepted by Resend. Verify the sending domain for public delivery. |
| `CONTACT_TO` | Inbox that receives portfolio messages. |

For local work, copy `.env.example` to `.env`. For Vercel, add the values in the project's Environment Variables settings. Never expose the API key through a `VITE_` variable or commit it to source control.

The local API limits requests with `express-rate-limit`; the Vercel handler has its own best-effort per-IP limit. Both use the shared contact service for validation and email formatting. See the [contact API guide](./contact-api.md) for request fields, response codes, and validation rules.

## Local development

`npm run dev` starts the Vite frontend and Express API. The frontend is served on port `3000` by default, while the API listens on port `3001`. Vite proxies `/api` requests to Express, so the browser uses the same relative API path locally and in production.

```text
Browser → Vite (localhost:3000) → /api proxy → Express (localhost:3001)
```

`npm run dev:client` starts only Vite; contact submissions need the API to be running as well. `npm start` serves the production build and API from Express after building the frontend.

## Hosting

| Host | What it runs | Contact form |
| --- | --- | --- |
| Vercel | Vite-built site and `api/contact.js` / `api/health.js` serverless functions. | Sends email when Resend environment variables are configured. |
| GitHub Pages | Static Vite output deployed by `.github/workflows/static.yml`. | Cannot run the Node API, so email delivery is unavailable there. |
| Local Express | Production build and API using `server/index.js`. | Sends email when `.env` has valid Resend configuration. |
| Standalone preview | `public/preview.html` served by `scripts/serve-preview.cjs`. | Separate static preview; it does not use the React app or API. |

For deployment steps and environment-variable setup, see [Deployment](../DEPLOYMENT.md).
