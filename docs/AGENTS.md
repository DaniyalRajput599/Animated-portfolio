# Guidance for coding agents

## Project overview

- This repository is a React and Vite portfolio with Tailwind CSS and GSAP animations.
- Portfolio text, project details, experience, skills, and social links are centralized in `src/data/portfolioData.js`.
- The React app is composed in `src/App.jsx`; reusable page sections live in `src/components/`.
- The contact API is available locally through Express in `server/` and on Vercel through `api/`. Shared email behavior belongs in `server/contact-service.js`.
- `public/preview.html` is a separate legacy/static preview. Do not treat it as the React app.

## Change guidelines

- Keep changes focused on the user's requested scope. Preserve the existing visual theme, animations, responsive behavior, and unrelated sections unless asked to change them.
- Follow established component, styling, and data patterns. Prefer editing the existing centralized portfolio data over duplicating content in components.
- Keep secrets server-side. Never add credentials to source files or `VITE_*` variables, and never commit `.env`.
- When changing API behavior, keep the Express and Vercel handlers consistent and update the related tests and [contact API documentation](docs/contact-api.md).
- Update the relevant guide in `docs/` when changing documented behavior. See the [documentation index](docs/README.md).

## Validation

Run the relevant checks from the repository root:

```powershell
npm test
npm run build
```

For visual changes, check the affected section at desktop and mobile widths. For backend changes, add or update focused tests; the existing test suite mocks Resend and should not send real email.

See [development and testing](docs/development-and-testing.md) for local setup and available commands.
