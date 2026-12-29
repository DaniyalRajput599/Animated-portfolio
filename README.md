# Daniyal Mustafa — Creative Developer & UI/UX Designer

An interactive portfolio showcasing selected projects, experience, skills, and ways to get in touch.

[![GitHub Pages deployment](https://github.com/DaniyalRajput599/Animated-portfolio/actions/workflows/static.yml/badge.svg)](https://github.com/DaniyalRajput599/Animated-portfolio/actions/workflows/static.yml)

## Live preview

**[Open the portfolio](https://daniyalrajput599.github.io/Animated-portfolio/)**

> GitHub Pages hosts a static preview. The contact form's email delivery requires the Vercel deployment described in the [deployment guide](./DEPLOYMENT.md).

## Highlights

- Animated introduction and responsive glass-style navigation.
- Interactive hanging portfolio card in the hero section.
- Featured work carousel, project cards, and project detail modal.
- About, experience, and skills sections.
- Contact form backed by a Node.js API and Resend.
- Responsive layouts, motion effects, and custom portfolio artwork.

## Tech stack

| Area | Technologies |
| --- | --- |
| Frontend | React, Vite |
| Styling | Tailwind CSS |
| Animation | GSAP |
| Icons | Lucide React |
| Local API | Node.js, Express |
| Email | Resend |
| Hosting | GitHub Pages preview; Vercel for the portfolio and contact API |

## Run locally

### Requirements

- Node.js 20 or later
- npm

### Install and configure

```powershell
git clone https://github.com/DaniyalRajput599/Animated-portfolio.git
cd Animated-portfolio
npm ci
Copy-Item .env.example .env
```

Open `.env` and set your Resend values:

```dotenv
RESEND_API_KEY=re_your_resend_api_key
CONTACT_FROM=onboarding@resend.dev
CONTACT_TO=your-resend-account@example.com
```

For sandbox testing, Resend requires `CONTACT_TO` to be the email address authorized by your Resend account. For general delivery, verify a domain with Resend and use a sender address on that domain. **Never commit `.env` or put the Resend key in frontend code.**

### Start the app

```powershell
npm run dev
```

Open the **Local** URL printed by Vite, usually `http://localhost:3000`. This starts the Vite frontend and local Express API together.

If PowerShell blocks `npm.ps1`, use `npm.cmd` instead:

```powershell
npm.cmd ci
npm.cmd run dev
```

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Builds the app, then starts the Vite frontend and Express API. |
| `npm run dev:client` | Starts only the Vite frontend. |
| `npm run dev:server` | Starts only the local Express API on port `3001`. |
| `npm run build` | Creates the production frontend in `dist/`. |
| `npm start` | Builds the frontend, then serves it and the API with Express. |
| `npm test` | Runs the API and Vercel function tests. |
| `npm run preview:static` | Serves the separate static file at `public/preview.html`; it does not use the contact API. |

## Project structure

```text
api/                  Vercel serverless contact and health functions
public/               Portfolio images, resume, and standalone preview
server/               Local Express server and shared contact-email logic
src/
  components/         Portfolio sections and interactive UI
  data/               Portfolio content and project details
.github/workflows/    GitHub Pages preview deployment
DEPLOYMENT.md         Vercel and GitHub Pages deployment instructions
vite.config.js        Vite configuration and local API proxy
```

## Deployment

Use the [deployment guide](./DEPLOYMENT.md) when the portfolio is ready to go live on Vercel. It covers importing the repository, setting the Resend environment variables, deploying, and testing the contact API.

## Documentation

The [documentation index](./docs/README.md) links guides for the [technologies](./docs/technologies.md), [integrations](./docs/integrations.md), [design strategy](./docs/design-strategy.md), [architecture](./docs/architecture.md), [content and assets](./docs/content-and-assets.md), [animations and accessibility](./docs/animations-and-accessibility.md), [contact API](./docs/contact-api.md), and [development and testing](./docs/development-and-testing.md). Repository-specific coding-agent rules are in [AGENTS.md](./AGENTS.md).

hi how are you today we change our hero section and preloder so ladies and gental man dil tham ke bethiya 
hey boss there is the lot of held and grteenray 
hi there is day of the streak did not break on github
hello guys how can i help you it's the my portfolio and very fantastic 
it's the commit to change the overall difficly 
there is a lot of time to add and make this
hey how are you here today we make project section in intant way
hey how are you how gonna today go and how you will take this personalay 
hwy how the day the day of jackal and it's the eternity and boy and domms day 
hwy thwre is a lot of the day where aliveness wind the meet and off course yyou
there is the wind to alive the nautre
heyh how are youu where is this the boy add today final reesult and touchup
here is todya we start the project with abdul rasheed 
hey bro how can i help you and how's the going work 
hey mam today we build the career atuto taker buid and tool for the company
here is th day today we strt the company
how are you guys