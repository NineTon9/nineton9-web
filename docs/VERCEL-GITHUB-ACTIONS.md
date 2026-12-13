# Manual Vercel CLI deployments from GitHub Actions

## Plan and scope

Vercel documents the GitHub Actions + CLI method (`vercel pull`, `vercel build`, `vercel deploy --prebuilt`) as an alternative deployment pipeline. This workflow does not attempt to connect Vercel's Git integration to the organization repository, which is unavailable to this existing Hobby project. Vercel Hobby is intended for personal, non-commercial use. The owner must confirm the project remains within that use before configuring credentials; if it is commercial, do not activate this pipeline on Hobby. No paid plan or service is requested.

The workflow is deliberately `workflow_dispatch` only. It does not deploy when a PR is opened, merged, or when a commit is pushed. It requires the protected `main` ref, runs the pinned website reusable CI workflow, checks that the CI-verified SHA is still the current `origin/main`, and refuses to deploy if the checked-in robots controls no longer block indexing. Production uses a separate GitHub environment and must have a required reviewer with self-review prevention configured before production requests can proceed. Preview and production deployments are serialized separately and are not cancelled once in progress.

The deploy job checks out the exact verified commit and does not download artifacts from PR workflows. Vercel credentials are only mapped into the deploy step through environment secrets; no PR job receives them. The official Vercel CLI is pinned to `59.3.0`; GitHub Actions are pinned to verified commit SHAs. Vercel's CLI deployment history remains available for rollback in the existing project.

## Owner setup (manual; do not paste credentials into chat)

1. Confirm the Hobby project is personal/non-commercial under Vercel's current terms. Do not proceed if the use is commercial.
2. In `NineTon9/nineton9-web`, open **Settings → Environments**. Create `vercel-preview` and `vercel-production`.
3. On `vercel-production`, add at least one required reviewer, enable **Prevent self-review**, and restrict deployments to protected branches. Ensure `main` remains protected. GitHub Free exposes required reviewers for public repositories.
4. In Vercel, create a project-scoped token for the existing `nineton9-web` project. Never put its value in source, issue comments, or chat.
5. Add these as **environment secrets** to both GitHub environments (use the same project-scoped token where appropriate):
   - `VERCEL_TOKEN` — project-scoped Vercel token
   - `VERCEL_ORG_ID` — existing Vercel scope/team ID
   - `VERCEL_PROJECT_ID` — existing `nineton9-web` project ID

   Obtain IDs from the existing project's Vercel settings or its local `.vercel/project.json`; do not commit that file or its values. Never add these as ordinary repository variables.
6. After this PR is reviewed and merged, an owner may manually run **Actions → Vercel CLI Deployment Request → Run workflow**, select branch `main`, and choose `preview`. This creates a preview deployment. A production request must separately pass the `vercel-production` environment approval. Do not run either test until the owner explicitly approves it.

## Operational limits

- This proposal does not enable automatic production deployment. A later push-triggered production workflow needs separate review and approval.
- Existing production URL remains `https://nineton9-web.vercel.app`; no domain or Vercel project setting is modified by this workflow PR.
- Public indexing remains blocked by both `noindex` metadata and `Disallow: /`. The deploy job has a source guard for both controls.
- GitHub Actions deployment is supported as a CLI workflow by Vercel's documentation; it does not restore native Vercel Git metadata or automatic PR preview comments.
