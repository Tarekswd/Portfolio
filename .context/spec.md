# Rampify specs in progress

Project `65eeebb3-ecd2-46e5-af5e-2ff4904f7e39`, site https://www.tatawek.com/
Loaded 2026-12-22. "Current task" is the first open task of each spec.

## 1. Install the Rampify tracking script (high)

- Spec: `aadac61d-a2e0-48af-ab0a-b46a206b7c1a`
- **Current task** `f6e4565e-48d7-4dac-b0b2-31cf319038b0`: add this before `</head>` on every page:
  `<script defer src="https://www.rampify.dev/tracker.js" data-site-id="65eeebb3-ecd2-46e5-af5e-2ff4904f7e39"></script>`
- Later tasks:
  - `f087a019-97a4-4013-9657-b27dc8619f09`: mark conversions (contact form, label `contact`)
  - `5feecae0-6d68-4e81-b222-17d8c4151f53`: optional server-side tracker; needs an API key only the owner can create
- Done when: the first page view from the live site reaches Rampify.
- Files: `index.html`, `public/privacy.html` (its "no third-party trackers" text must change too)

## 2. Trailing slash not enforced (high)

- Spec: `fe1a8e06-c743-4789-8862-3d075bd03c4e`
- **Current task** `695deb82-a0f6-4887-ae6b-bd51fc9cc52d`: pick one form and redirect the other to it.
- Done when: a re-crawl no longer reports it.
- Files: `vercel.json`

## 3. Site is invisible to AI crawlers, client-side rendered (high)

- Spec: `2756d811-5ca5-458d-9897-53464fbbce0d`
- No tasks or criteria. Next action: serve real HTML through SSR or static generation.
- Approach: prerender the existing React app at build time and hydrate it. The spec suggests moving to
  Astro or Next.js; a one-page site does not need the rewrite to meet the goal.
- Files: `package.json`, `prerender.js`, `src/main.jsx`, `src/sections/Hero.jsx`, `src/layout/Footer.jsx`, `index.html`

## 4. Images without explicit width and height (normal)

- Spec: `d1154401-73c9-4633-b728-fcd06b6c689f`
- **Current task** `a0049429-cd62-4c42-93e4-c6d816caf187`: set both on the hero background and project images.
- Done when: Lighthouse no longer flags it.
- Files: `src/sections/Hero.jsx`, `src/sections/Projects.jsx`

## 5. Improve image delivery (normal, est. 86 KiB)

- Spec: `6b9b1a59-17a8-4258-8da0-66022098b14d`
- **Current task** `c0ddcbf6-63f9-4e2e-88cc-5714f0aa5a1c`: `profile-photo.jpg` is larger than displayed (44 KB
  wasted); `hero-bg.jpg` should be WebP/AVIF (44 KB wasted).
- Done when: Lighthouse no longer flags it.
- Files: `public/`, `src/sections/Hero.jsx`

## 6. Render-blocking requests (normal)

- Spec: `8be2e6dd-6c5f-47da-b33b-ef416e62b5be`
- **Current task** `fb1c1446-a4fb-425d-8b13-81a41dfee31b`: the main stylesheet (9 KB) blocks first render; inline or defer it.
- Done when: Lighthouse no longer flags it.
- Files: `prerender.js`
