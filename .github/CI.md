# Continuous integration

Pull requests and main pushes run ESLint, Next.js route generation and TypeScript, the existing Node tests, a production build, and all four existing Playwright viewport projects. CI calls the SHA-pinned reusable workflow in NineTon9/automation and uses Node 22, npm ci, read-only credentials, immutable action revisions, a 20-minute timeout, and seven-day failure artifacts. No deployment credentials are required.

The checked-in browser configuration uses Google Chrome; CI installs that channel explicitly. This PR restores NineTon9 branding, corrects the logo filename and accessibility issues, and prepares the verified-origin canonical/social metadata and sitemap while keeping `noindex, nofollow` and `Disallow: /` in place. The existing design, layout, animation and functionality are preserved.

Require the `Website CI / Website checks` context only after this workflow succeeds in GitHub Actions. Dependabot updates npm and GitHub Actions weekly; security fixes remain separate PRs. Review and merge dependencies through the same checks.
