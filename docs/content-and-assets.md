# Content and assets

## Content source

Portfolio copy and repeated data are centralized in `src/data/portfolioData.js`. Update that file instead of duplicating content inside multiple components.

The exported object contains:

- `personal`: name, role, headline copy, contact information, status, profile imagery, resume URL.
- `socials`: contact and social links.
- `carouselImages`: image path collections reserved for carousel use.
- `about`: biography, statistics, and profile skill pills.
- `experience`: timeline entries.
- `projects`: project cards and case-study details.
- `skills`: skills section labels.

The current featured carousel builds its rows from `portfolioData.projects`; each card uses that project's `image`.

## Editing project entries

Each project in `projects` has an `id`, `title`, `tagline`, `desc`, `image`, and `tags`. The modal can also display `features` and `metrics`.

When adding or editing a project:

1. Keep `id` unique and preserve the display order in the array.
2. Keep the title, tagline, description, image, and tags consistent across the carousel, project card, and modal.
3. Add a matching image under `public/images/` when needed.
4. Check the project card and modal at mobile and desktop widths.
5. Do not claim metrics or capabilities that are not verified.

## Static assets

Place portfolio images in `public/images/` and the downloadable resume in `public/`. Existing image references in `portfolioData.js` use `import.meta.env.BASE_URL` through the local `imagePath` helper; preserve that pattern so assets resolve under both the root Vercel domain and the GitHub Pages project path.

The navbar logo is referenced in `src/components/Navbar.jsx`. The contact email embeds `public/images/avatar.svg`, which is also included in the Vercel function bundle through `vercel.json`.

The current resume URL is `/resume.pdf`. If changing it, verify the path on both the GitHub Pages project URL and the Vercel root domain.

## External links and personal details

Review email, telephone, social URLs, and resume destinations in `portfolioData.js` before publishing. Avoid adding private or temporary contact information to public portfolio data.
