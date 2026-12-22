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

hello si lo lo lo friends it's the commitment on github 
terms and condittions and now you love me love me not 
hey brohow are you how can i help you today is the day where you mmeets the wind for about to action and night watch
any one want to build this type of portfolio then dm me for link 
hi daniyal it's the day of you make the streak from one to another .
now it's the turn to make the portfoliolo looks like to more intractive and beautfiyll
hey baby ready to start for new animation and changings in portfolio
how are you guys and where are you from i am from bhakkar and improve my skills and make theme more beautifuul and incridable 
today we start to add new section in our portfolio .
the changes after the more research and anylsisi i am add the fully my potential and replecant .
hey it's the day of commit and add  more real things in portfolio how are you and how gonna it's going 
hey it's 20 december to add more changes in the portfolio how are you guys 
this the day two of converting my ideas into reality 
in this day we change our hero section from start to end 
hey bro how are you 
hey buddy it's the changes of mine 