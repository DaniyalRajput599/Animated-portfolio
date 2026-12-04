# Contact API

## Routes

| Route | Method | Purpose |
| --- | --- | --- |
| `/api/health` | `GET` | Returns `{"status":"ok"}` when the API is reachable. |
| `/api/contact` | `POST` | Validates a portfolio contact submission and sends it through Resend. |

The browser form is in `src/components/Footer.jsx`. Local development proxies `/api` from Vite to Express. On Vercel, `api/contact.js` and `api/health.js` are serverless function entry points.

## Request

Send JSON with these fields:

```json
{
  "name": "Visitor Name",
  "email": "visitor@example.com",
  "message": "A message of at least ten characters.",
  "website": ""
}
```

`website` is a hidden honeypot and must remain empty. Validation requires a name of 2–100 characters, a valid email address up to 254 characters, and a message of 10–5000 characters. The request body is limited to 10 KB.

## Responses

Successful requests return HTTP `201` with a JSON confirmation. Validation errors return `400`; unsupported content types return `415`; oversized bodies return `413`; rate-limited requests return `429`; missing email configuration returns `503`; and Resend failures return `502`.

Error responses use a JSON `error` field. The frontend checks the response content type before parsing JSON so an HTML hosting error is shown as a service error rather than a JSON parse exception.

## Email delivery and secrets

`server/contact-service.js` formats the Resend message and escapes visitor-provided values in the HTML email. `CONTACT_FROM` and `CONTACT_TO` are server environment values.

Configure these values in a local `.env` for development or in Vercel Project Environment Variables for deployment:

- `RESEND_API_KEY`: private Resend API key.
- `CONTACT_FROM`: sender address authorized by Resend.
- `CONTACT_TO`: destination inbox.

For sandbox testing, Resend restricts recipients to the account-authorized address. For broader delivery, verify a sending domain and use an address on that domain. Never use a `VITE_` prefix for the Resend key and never commit `.env`.

## Rate limiting

The Express API permits five requests per IP per 15-minute window using `express-rate-limit`. The Vercel function applies a similar per-IP limit using in-memory state. Vercel function memory is not a shared or durable store, so its limit is best-effort across function instances and cold starts.

## Local API configuration

Vite's `/api` proxy targets `http://localhost:3001`. `npm run dev` starts the Vite client and the Express server together. The server reads `.env` through `dotenv/config` in `server/index.js`.
