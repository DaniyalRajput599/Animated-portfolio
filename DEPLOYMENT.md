# Deployment Guide

This repository supports two deployment targets:

- **GitHub Pages** hosts the portfolio as a static preview. It cannot run the contact API.
- **Vercel** hosts both the Vite portfolio and its serverless contact API. Use this when you want the contact form to send email.

You can keep using GitHub Pages while finishing the portfolio and deploy to Vercel later.

## Deploy to Vercel

### 1. Push the finished code

Push the repository to GitHub. Do not commit `.env`; it contains local settings and is excluded by `.gitignore`.

### 2. Import the project

1. Sign in to Vercel and select **Add New → Project**.
2. Import `DaniyalRajput599/Animated-portfolio`.
3. Keep the detected **Vite** framework and default build settings:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Do not add a separate API URL. The Vercel site and `/api/contact` function use the same domain.

### 3. Add the Resend environment variables

In the Vercel project, open **Settings → Environment Variables** and add:

| Name | Value |
| --- | --- |
| `RESEND_API_KEY` | Your Resend API key |
| `CONTACT_FROM` | Your sender address verified with Resend |
| `CONTACT_TO` | The inbox that should receive portfolio messages |

Add these to **Production**. Add them to **Preview** too only if you want contact forms enabled on preview deployments. Keep the API key in Vercel's environment settings—never in frontend code, GitHub variables, or committed files.

For Resend sandbox testing, use its sandbox sender and set `CONTACT_TO` to the email address authorized by your Resend account. For general public delivery, verify a domain with Resend and use a sender address on that domain.

### 4. Deploy and verify

Deploy the project, then check:

1. `https://<your-vercel-domain>/api/health` returns `{"status":"ok"}`.
2. Submit a test message through the contact form on the Vercel site.
3. If it does not arrive, check Vercel function logs and Resend's email logs. Also check the inbox's spam folder.

The API validates form fields, rejects the honeypot field, limits repeated requests, and returns JSON errors. The email is sent from the serverless function; the Resend key is never sent to the browser.

## GitHub Pages preview

The current public preview is [daniyalrajput599.github.io/Animated-portfolio](https://daniyalrajput599.github.io/Animated-portfolio/). The GitHub Actions workflow deploys this static preview on pushes to `main`. GitHub Pages cannot run the Node/Resend API, so the contact form's email delivery is available on the Vercel deployment, not on this preview.
