# Architecture

## Application entry and composition

```text
index.html
└── src/main.jsx
    ├── src/index.css
    └── src/App.jsx
        ├── Preloader
        ├── Navbar
        ├── Hero
        ├── ShowcaseCarousel
        ├── About
        ├── Experience
        ├── Projects
        ├── Skills
        ├── Footer
        └── ProjectModal
```

`App.jsx` composes the page sections and owns the project selection used by the featured carousel's modal. The Projects section owns its own selected-project state for its card buttons. `portfolioData.js` is the shared source for portfolio text, projects, and skills.

## Source layout

```text
api/                    Vercel serverless API entry points
docs/                   Design and engineering documentation
public/                 Static images, resume, and standalone preview
server/                 Local Express app and shared email service
src/
  components/           Page sections and interactive UI
  data/                 Portfolio content
test/                   Express and Vercel API tests
.github/workflows/      GitHub Pages workflow
```

## Frontend

- React mounts from `src/main.jsx`.
- Vite builds the frontend into `dist/`.
- Tailwind utility styles and global styles are loaded from `src/index.css`.
- `portfolioData.js` provides content to the components.
- GSAP and ScrollTrigger support the preloader, hero, section reveals, and other motion effects.
- The Projects cards use CSS sticky positioning with increasing `z-index` values. The root app wrapper uses horizontal clipping rather than a hidden overflow scroll container so sticky positioning can follow page scroll.

## Contact request paths

### Local development

```text
Footer form
  └── POST /api/contact
      └── Vite proxy (port 3000 → port 3001)
          └── Express app (server/app.js)
              └── shared email logic (server/contact-service.js)
                  └── Resend API
```

### Vercel

```text
Footer form
  └── POST /api/contact
      └── api/contact.js
          └── shared email logic (server/contact-service.js)
              └── Resend API
```

The local Express route and Vercel function intentionally share `sendContactMessage` so validation and email formatting stay consistent. The Vercel health endpoint is implemented separately at `api/health.js`.

## Hosting boundaries

- **GitHub Pages** runs the workflow in `.github/workflows/static.yml` and publishes static Vite output. It does not execute Node or the contact API.
- **Vercel** serves the Vite site and runs the functions in `api/`. `vercel.json` includes the avatar file required by the email function.
- **Local Express** serves the production build and API when running `npm start`.

Keep secrets server-side. `VITE_*` variables are embedded into the browser build and must never contain private credentials.
