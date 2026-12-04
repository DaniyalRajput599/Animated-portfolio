# Animations and accessibility

## Current interaction map

| Area | Behavior | Implementation |
| --- | --- | --- |
| Preloader | Welcome text and portal-style exit | GSAP timeline in `Preloader.jsx` |
| Navbar | Mobile menu and active-section indicator | React state and `IntersectionObserver` in `Navbar.jsx` |
| Hero card | Drag, spring return, and flip | Pointer events and `requestAnimationFrame` in `Hero.jsx` |
| Hero entrance | Staggered text/actions and settling card | GSAP timeline in `Hero.jsx` |
| Featured carousel | Two continuous horizontal rows that pause on hover | CSS keyframes in `index.css` |
| About | Desktop profile-card tilt and stat hover | GSAP in `About.jsx`; tilt is skipped below 768px |
| Experience and skills | Scroll-triggered reveals | GSAP ScrollTrigger |
| Project cards | Each card sticks below the navbar; next card stacks above it | CSS `position: sticky` and ordered `z-index` in `Projects.jsx` |
| Project modal | Backdrop close, Escape close, and body scroll lock | React effect in `ProjectModal.jsx` |
| Contact form | Submission state and accessible status/error message | React state in `Footer.jsx` |

## Project stack behavior

Cards in `Projects.jsx` use `top-20` on small screens and `sm:top-24` at larger widths. Each later card receives a higher `z-index`, so it slides up from below and covers the previous card at full opacity. The card list's normal flow and spacing determine when each card arrives.

The app wrapper uses `overflow-x-clip`. Replacing it with `overflow-x-hidden` can create an ancestor scroll container and prevent sticky cards from following page scroll.

## Accessibility patterns

When extending the interface:

- Use semantic headings, sections, links, buttons, and labeled form controls.
- Give icon-only buttons accessible names and expose expanded/pressed state where applicable.
- Keep all actions keyboard-operable; do not make hover the only way to reveal information.
- Provide useful alternative text for informative images and empty alternative text for decorative ones.
- Keep focus visible and ensure text contrast against the dark surfaces.
- For dialogs, preserve Escape-to-close and body scroll locking; consider focus entry, trapping, and restoration when changing modal behavior.
- Keep contact form success and error feedback available to assistive technology.

## Reduced motion

`src/index.css` currently disables smooth page scrolling and pauses the marquee when `prefers-reduced-motion: reduce` is active. It also disables the glass sheen. GSAP timelines and scroll-linked animations do not currently share a global reduced-motion guard; account for this when changing or extending them.

Check motion on touch devices and test with reduced motion enabled. Avoid introducing motion that blocks access to content or causes text to become unreadable.
