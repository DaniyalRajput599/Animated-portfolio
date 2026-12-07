# Contributing

Thanks for helping improve Daniyal's portfolio. Contributions that improve accessibility, reliability, documentation, or the visitor experience are welcome.

## Get started

1. Install Node.js 20 or later.
2. Clone the repository and install dependencies:

   ```powershell
   git clone https://github.com/DaniyalRajput599/Animated-portfolio.git
   cd Animated-portfolio
   npm ci
   ```

3. Start the frontend and local API:

   ```powershell
   npm run dev
   ```

   Open the local URL printed by Vite. PowerShell users can run `npm.cmd` instead if script execution blocks `npm`.

The contact form needs Resend environment variables to deliver email. Copy `.env.example` to `.env` and configure your own credentials only if you are testing email delivery. Never commit `.env`, API keys, or other secrets.

## Before opening a pull request

- Keep each change focused and explain the problem it solves.
- Preserve the portfolio's existing design and responsive behavior unless the change specifically requires otherwise.
- Run the relevant checks:

  ```powershell
  npm test
  npm run build
  ```

- For visual changes, check both desktop and mobile layouts and include screenshots in the pull request description when helpful.
- Confirm that no credentials, personal environment files, or generated local artifacts are included.

## Pull request description

Please include:

- A short summary of the change and its motivation.
- The checks you ran and their results.
- Screenshots or steps to reproduce when the change affects the UI.
