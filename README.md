# NineTon9 Community

Official community website built with Next.js App Router, TypeScript, Tailwind CSS, Motion, and Lucide React.

## Local development

```sh
npm ci
npm run dev
```

Visit http://localhost:3000.

## Verification and production

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

The confirmed production origin is `https://nineton9-web.vercel.app`, configured in `src/lib/site.ts`. Canonical URLs, social metadata, robots and the sitemap use this origin by default, including when testing locally. No environment variable is required.

## Content and GitHub

- Editorial content and divisions: `src/app/page.tsx`.
- Public GitHub data and team usernames: `src/lib/github.ts`.
- Reusable sections and interactions: `src/components/`.
- Responsive design and reduced-motion styles: `src/app/globals.css`.
- Metadata and generated social preview: `src/app/layout.tsx` and `src/app/opengraph-image.tsx`.

The server reads seven recent public repositories from the existing `NineTon9` GitHub organization, excludes `.github`, and features up to six projects and the five specified GitHub profiles. Successful results are cached for one hour using Next.js Cache Components. Failed requests use the shorter minutes cache profile. Requests time out after eight seconds; malformed responses, unavailable profiles, API failures and rate limits render honest fallback content. An empty repository collection has its own state. No GitHub token is required or exposed. Anonymous GitHub API rate limits still apply; caches may be independent across server instances.

Names, bios, avatars, languages and repository counts come from GitHub. When a profile is unavailable, only the supplied username and profile link are shown; no roles or personal details are inferred. All GitHub actions open public GitHub pages.

Existing Cache Components, Partial Prefetching and Tailwind Turbopack loader settings are preserved. The explicit Turbopack root prevents parent lockfiles from changing workspace resolution. ESLint 9 and the matching Next.js ESLint configuration already resolve compatibly and are retained.

No deployment, commits, or GitHub administration changes are part of this implementation.

## Production-readiness configuration

- Canonical and social metadata, robots, and sitemap use the confirmed production origin. Indexing remains disabled (`noindex, nofollow` and `Disallow: /`) until separately approved. `SITE_URL` may override the origin before building if the official domain changes; it must be a public HTTPS origin without a path, query, fragment or credentials. Do not set it to a preview deployment URL. Hash sections are not separate sitemap URLs.
- To override the header and footer emblem, put approved logo artwork in `public/brand/`, then set `NEXT_PUBLIC_BRAND_LOGO=/brand/logo.svg` before building. The supplied original emblem is now the default in the header, footer and hero.
- Featured projects exclude `.github`. Seven recent repositories are requested to display up to six eligible public repositories.
- Run `npm test` for deterministic API failure and production URL validation tests.
- Stop `npm start` before rebuilding, then restart it. A running production server retains old asset references when `.next` is replaced, which can produce an unstyled preview. Use `npm run dev` for iterative development.

## Browser verification

`npm run test:e2e` runs isolated headless Google Chrome tests at desktop (1440px), tablet (768px), phone (390px) and narrow phone (320px) widths. Chrome must be installed. Build first; the test runner starts a production server on port 3001 when none is running. Tests cover responsive overflow, mobile menu dismissal and focus, project navigation, profile links, missing assets, runtime errors, reduced motion, SEO metadata with indexing blocked, and social images. These SEO assertions expect the confirmed production origin (leave `SITE_URL` unset or set it to that origin). Screenshots and failure traces are written to the ignored `test-results/` directory.

The public website brand is **NineTon9**. GitHub URLs and API calls intentionally retain `NineTon9`, the existing organization handle; this website rename does not rename the external organization or repositories. GitHub-provided project names and descriptions are displayed unchanged.
