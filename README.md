<<<<<<< HEAD
# Animated-portfolio
It's the upgrade of my portfolio
=======
# Daniyal Mustafa — Creative Developer & UI/UX Designer Portfolio

A production-ready, interactive creative portfolio built with **React**, **Tailwind CSS**, and **GSAP (with ScrollTrigger)**.

---

## ⚡ Quick Start: How to Run

### Run the React app and Node.js API
```bash
npm install
npm run dev
```
Create a local `.env` file using `.env.example` and add your Resend API key and email settings. The command starts the Vite app and API together.

On Windows PowerShell, use `npm.cmd` if PowerShell blocks `npm`:
```powershell
npm.cmd install
npm.cmd run dev
```
Open the **Local** URL printed by Vite.

### Build and run the production app
```powershell
npm.cmd run build
npm.cmd start
```
The Node server serves the built React app and its API. Set `PORT` in your hosting environment if needed.

### Run only the React development server
```bash
npm run dev:client
```
This is useful for front-end-only work. The contact form needs the Node API to submit messages.

### Run the standalone HTML preview
```powershell
npm.cmd run preview:static
```
This serves `public/preview.html` at **http://localhost:3000**. It is separate from the React app and does not use the contact API.

### Resend setup
- Create a Resend account and copy an API key into `RESEND_API_KEY` in `.env`.
- Set `CONTACT_TO` to the inbox that should receive messages.
- For testing, Resend only allows sending to your account email from `onboarding@resend.dev`. For a live site, verify a domain and set `CONTACT_FROM` to an address on that domain.
- Keep `.env` private; never commit your API key. The `.env.example` file contains placeholders only.

The contact API validates submissions, limits each IP to five messages per 15 minutes, and uses a hidden honeypot field. If your production host has one trusted reverse proxy, set `TRUST_PROXY_HOPS=1` in its environment so rate limiting can identify visitors correctly.

### Run tests
```powershell
npm.cmd test
```

---

## 🎨 Features & Architecture

- **Visual Tone & Theme:** Obsidian black (`#040711`), deep navy surfaces (`#0a0f24`), electric cyan (`#38bdf8`), and glowing indigo/purple accents.
- **Fluid Typography:** Geometric display fonts (*Syne* & *Space Grotesk*) paired with *Inter* for body text.
- **GSAP & ScrollTrigger:**
  - Pinned horizontal hero marquee, animated hero entrance, and interactive workspace tilt.
  - Dual-row infinite image carousel and scroll-triggered section reveals.
  - Sequential project cards with animated text reveals and detail modals.
- **Centralized Data:** All personal info, project data, career history, skills, and contact details are organized in `src/data/portfolioData.js`.
- **Interactive Elements:**
  - Dynamic project detail modals with technical stack and metrics.
  - Contact form backed by a Node.js/Express API and Resend.
  - Contact links and one-click copy-to-clipboard email feedback.
  - Downloadable PDF resume placeholder (`/resume.pdf`).
  - High-res vector graphics in `public/images/`.

---

## 📁 Project Structure

```text
animated-portfolio/
├── scripts/
│   └── serve-preview.cjs         # Dependency-free server for public/preview.html
├── server/
│   ├── app.js                    # Contact API and production static serving
│   └── index.js                  # Node.js server entrypoint
├── public/
│   ├── images/
│   │   ├── avatar.svg
│   │   ├── workspace-hero.svg
│   │   └── project-*.svg
│   ├── preview.html              # Separate static preview
│   └── resume.pdf
├── src/
│   ├── components/
│   │   ├── Navbar.jsx            # Sticky top bar with mobile drawer
│   │   ├── Hero.jsx              # Kicker, headline, CTAs, workspace frame
│   │   ├── HeroMarquee.jsx       # Scroll-pinned horizontal hero
│   │   ├── ShowcaseCarousel.jsx  # Dual-row project image carousel
│   │   ├── About.jsx             # Profile, biography & metrics
│   │   ├── Experience.jsx        # Animated career timeline
│   │   ├── Projects.jsx          # Sequential project cards
│   │   ├── ProjectModal.jsx      # Interactive case study modal
│   │   ├── Skills.jsx            # Responsive skills capsule grid
│   │   └── Footer.jsx            # CTA and copy-email action
│   ├── data/
│   │   └── portfolioData.js      # Centralized content store
│   ├── App.jsx                   # Main layout container
│   ├── index.css                 # Global styles and Tailwind directives
│   └── main.jsx                  # React DOM entrypoint
├── .env.example                  # Contact API configuration template
├── .gitignore
├── .npmrc
├── index.html                    # App shell
├── package-lock.json
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.js            # Design tokens & color system
└── vite.config.js                # Vite build config
```

Local reference captures and temporary analysis scripts are isolated under `.local-research/` and excluded from Git by `.gitignore`; they are not part of the portfolio source.
>>>>>>> badf785 (Initial commit)
