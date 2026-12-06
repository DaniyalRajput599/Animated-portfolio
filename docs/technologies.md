# Technologies

This guide lists the technologies used by the current portfolio and where they fit. Version ranges are maintained in `package.json` and the exact installed dependency tree is recorded in `package-lock.json`.

## Application

| Technology | Purpose | Where to look |
| --- | --- | --- |
| JavaScript (ES modules) | Application and server language. | `src/`, `server/`, `api/` |
| React | Reusable UI components and page composition. | `src/App.jsx`, `src/components/` |
| Vite | Frontend development server, `/api` proxy, and production build. | `vite.config.js`, `src/main.jsx` |
| Tailwind CSS | Utility classes used for responsive layout and component styling. | `tailwind.config.js`, `src/index.css`, `src/components/` |
| GSAP and ScrollTrigger | Entrance, scroll-linked, and section animations. | `src/components/`, `src/App.jsx` |
| Lucide React | Interface icons. | `src/components/` |

## Server and integrations

| Technology | Purpose | Where to look |
| --- | --- | --- |
| Node.js | Local server runtime and built-in test runner. | `server/`, `test/` |
| Express | Local JSON API and production static-file server. | `server/app.js`, `server/index.js` |
| `express-rate-limit` | Limits repeated local API submissions. | `server/app.js` |
| Resend API | Delivers contact form messages as email. | `server/contact-service.js` |
| Vercel Functions | Runs the contact and health API routes in production. | `api/`, `vercel.json` |
| `dotenv` | Loads local server configuration from `.env`. | `server/index.js`, `.env.example` |
| `concurrently` | Starts Vite and Express together during development. | `package.json` |

## Build and verification

- **PostCSS and Autoprefixer** process the Tailwind styles for browser compatibility.
- **Node's built-in `node:test` runner** exercises the local API and Vercel handlers without sending real email.
- **GitHub Actions Pages** builds and publishes the static portfolio preview. It does not run the Node API.

Run the common checks from the repository root:

```powershell
npm test
npm run build
```

See [development and testing](./development-and-testing.md) for setup and command details, and [integrations](./integrations.md) for how the services connect.

## Dependency maintenance

Install or remove dependencies with npm so that `package.json` and `package-lock.json` stay in sync. Check whether a dependency is imported or used before describing it as an active application feature.
