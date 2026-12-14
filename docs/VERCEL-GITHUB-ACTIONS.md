# Manual Vercel CLI deployments from GitHub Actions

## Plan and scope

Vercel documents the GitHub Actions + CLI method (`vercel pull`, `vercel build`, `vercel deploy --prebuilt`) as an alternative deployment pipeline. This workflow does not attempt to connect Vercel's Git integration to the organization repository, which is unavailable to this existing Hobby project. Vercel Hobby is intended for personal, non-commercial use. The owner must confirm the project remains within that use before configuring credentials; if it is commercial, do not activate this pipeline on Hobby. No paid plan or service is requested.

The workflow is deliberately `workflow_dispatch` only. It does not deploy when a PR is opened, merged, or when a commit is pushed. It requires the protected `main` ref, runs the pinned website reusable CI workflow, and checks that the CI-verified SHA is still the current `origin/main`. The preview build explicitly sets `SITE_ROBOTS_INDEX=false`, so the preview response emits `noindex, nofollow` and `Disallow: /`; production remains unchanged. A production request is skipped unless the operator sets the `confirm_public_indexing` input to true, which is only appropriate after separate public launch approval. It then requires approval by a configured reviewer in the `vercel-production` environment. Preview and production deployments are serialized separately and are not cancelled once in progress.

The deploy job checks out the exact verified commit and does not download artifacts from PR workflows. Vercel credentials are only mapped into the deploy step through environment secrets; no PR job receives them. The official Vercel CLI is pinned to `59.3.0`; GitHub Actions are pinned to verified commit SHAs. Vercel's CLI deployment history remains available for rollback in the existing project.

## Owner setup (manual; do not paste credentials into chat)

1. Confirm the Hobby project is personal/non-commercial under Vercel's current terms. Do not proceed if the use is commercial.
2. In `NineTon9/nineton9-web`, open **Settings → Environments**. Create `vercel-preview` and `vercel-production`.
3. Add a required reviewer to both environments for the first preview test and production release; enable **Prevent self-review** where available, and restrict deployment branches to protected branches. Ensure `main` remains protected. GitHub Free exposes required reviewers for public repositories.
4. In Vercel, create a project-scoped token for the existing `nineton9-web` project. Never put its value in source, issue comments, or chat.
5. Add these as **environment secrets** to both GitHub environments (use the same project-scoped token where appropriate):
   - `VERCEL_TOKEN` — project-scoped Vercel token
   - `VERCEL_ORG_ID` — existing Vercel scope/team ID
   - `VERCEL_PROJECT_ID` — existing `nineton9-web` project ID

   Obtain IDs from the existing project's Vercel settings or its local `.vercel/project.json`; do not commit that file or its values. Never add these as ordinary repository variables.
6. After this follow-up workflow change is reviewed and merged, an owner may manually run **Actions → Vercel CLI Deployment Request → Run workflow**, select branch `main`, and choose `preview`. The preview is deliberately noindex; verify its page metadata and `/robots.txt`. Do not run this test until the owner confirms Hobby eligibility, environments/secrets are configured, and explicitly approves the preview test.
7. A production deployment requires a separate public indexing/deployment approval, setting `confirm_public_indexing` to true in the manual workflow request, and approval by a different reviewer in `vercel-production`. Do not enable or deploy indexing before that approval.

## Operational limits

- This proposal does not enable automatic production deployment. A later push-triggered production workflow needs separate review and approval.
- Existing production URL remains `https://nineton9-web.vercel.app`; no domain or Vercel project setting is modified by this workflow PR.
- Preview deployments are built with `SITE_ROBOTS_INDEX=false` and stay noindex. Production can become indexable only through the separate `confirm_public_indexing` input and required `vercel-production` reviewer approval.
- GitHub Actions deployment is supported as a CLI workflow by Vercel's documentation; it does not restore native Vercel Git metadata or automatic PR preview comments.
