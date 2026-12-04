# Development and testing

## Requirements

- Node.js 20 or later
- npm

## Set up

From the repository root:

```powershell
npm ci
Copy-Item .env.example .env
npm run dev
```

The `.env` file is only required to test actual Resend email delivery. Keep it private; UI development can proceed without real credentials, but contact submissions will report that email is not configured.

If PowerShell blocks `npm.ps1`, use `npm.cmd` for the same commands.

## Useful commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Builds the frontend, then starts Vite and the local Express API. |
| `npm run dev:client` | Starts only the Vite development server. |
| `npm run dev:server` | Starts only the local Express API. |
| `npm test` | Runs the Express and Vercel API tests. |
| `npm run build` | Builds the production frontend into `dist/`. |
| `npm start` | Builds the frontend and serves it with the Express API. |
| `npm run preview:static` | Serves the separate `public/preview.html` preview. |

The Vite client defaults to port `3000`; the local Express server defaults to port `3001`. Vite proxies `/api` requests to the Express server.

## Tests

Tests use Node's built-in test runner and mock Resend requests; they do not send real email. `test/server.test.js` covers Express routes, validation, email formatting, and static assets. `test/vercel-api.test.js` covers the serverless handlers, including JSON errors and rate limiting.

Before submitting backend or shared email changes, run:

```powershell
npm test
```

Before submitting frontend or build configuration changes, run:

```powershell
npm run build
```

For UI changes, also verify the affected section at mobile and desktop widths and check keyboard interaction where relevant.

## Deployment references

- [Deployment guide](../DEPLOYMENT.md) explains Vercel setup and the GitHub Pages static preview.
- [GitHub Pages workflow](../.github/workflows/static.yml) deploys the static site on pushes to `main`.
- GitHub Pages cannot execute the Node contact API; use Vercel when email delivery is required.
