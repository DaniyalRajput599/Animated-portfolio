# Design strategy

## Product intent

The portfolio presents Daniyal Mustafa as a creative developer and UI/UX designer. It combines concise professional information with interactive project previews, work history, skills, and a contact path.

The experience is organized to move visitors from introduction to evidence of work and then to contact:

1. Hero and interactive hanging portfolio card
2. Featured project carousel
3. About and experience
4. Project case-study cards
5. Skills
6. Contact

## Visual direction

- **Atmosphere:** dark, immersive surfaces with restrained light, glass, and glow effects.
- **Primary surfaces:** near-black and navy backgrounds (`#01010D`, `#040711`, `#050816`).
- **Accents:** cyan (`#38BDF8`) and indigo (`#6366F1`), with purple used selectively.
- **Typography:** display, sans-serif, and monospaced font families are configured in `tailwind.config.js`; fluid sizing and responsive utility classes are used for large headings.
- **Surfaces:** translucent borders, gradients, blur, shadows, and rounded corners distinguish interactive elements without replacing the dark base palette.

The main color tokens live in `tailwind.config.js` and `src/index.css`. Some sections also use intentionally local colors and styles; check the component before changing a shared token.

## Layout and responsiveness

The UI uses Tailwind's mobile-first breakpoints. Content generally stacks on narrow screens and expands into grids or split layouts at wider breakpoints. Examples include:

- The navbar switches from a compact menu to desktop links at the `md` breakpoint.
- The hero places the portfolio card before the headline on mobile and beside it on desktop.
- The experience timeline pairs its content with a sticky heading on large screens.
- Project cards use viewport-relative heights and responsive padding.

When changing a section, check narrow mobile, tablet, and desktop widths. Keep controls usable with touch and avoid introducing horizontal page scrolling.

## Motion principles

- Use motion to clarify an interaction or add hierarchy, not to obscure content.
- Preserve the portfolio card's draggable, spring-return, and flip behavior.
- Keep project card stacking stepwise and fully opaque; later cards cover earlier ones without a fade.
- Prefer transforms and opacity for animation where appropriate, and scope animation setup and cleanup to the component that owns it.
- Consider reduced-motion preferences when adding new continuous or scroll-linked effects. See [Animations and accessibility](./animations-and-accessibility.md) for the current behavior and limitations.

## Design-change checklist

- Does the change preserve the dark visual hierarchy and existing content?
- Does it behave correctly on both pointer and touch devices?
- Can the interaction be reached and understood using the keyboard?
- Does motion preserve readable text and provide a reduced-motion-friendly experience?
- Are project content and reusable imagery still sourced from their existing data/assets?
