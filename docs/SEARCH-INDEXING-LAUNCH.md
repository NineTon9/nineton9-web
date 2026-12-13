# Search indexing launch review

## Scope and current status

This feature branch prepares the public homepage for indexing at `https://nineton9-web.vercel.app/`. It changes the page robots metadata to `index, follow`, changes `robots.txt` to allow public crawling while retaining the sitemap URL, and adds Organization JSON-LD with facts verified from the public GitHub organization profile: name, public description, website URL, official logo asset, official GitHub profile, and tagline. It does not add address, telephone, email, founding date, or Google verification token. The sitemap remains the single legitimate public route, `/`.

**These changes are not approved for merge or production deployment.** Production remains protected by its existing `noindex, nofollow` metadata and `Disallow: /` response until a separate indexing approval and deployment. This branch is only a reviewable proposal.

The browser checks validate the robots directive, sitemap host/path, canonical and Open Graph URL, Organization JSON-LD, share image host, and absence of `X-Robots-Tag` in the app response. Search engines may still choose whether and when to index after crawling is enabled.

## Google Search Console steps (after separate approval)

1. Open Google Search Console with an authorized NineTon9 account.
2. Add a **URL-prefix** property: `https://nineton9-web.vercel.app/`. The shared `vercel.app` domain cannot be verified by changing DNS for this project; use the HTML-tag or HTML-file method offered by the verification wizard.
3. Obtain the unique verification token/file directly from Search Console. Do not commit it until the owner authorizes the change, and never share it in chat or a public issue.
4. After the approved indexing change is deployed, add the exact supplied verification value using the method selected, then click **Verify** in Search Console.
5. Submit `https://nineton9-web.vercel.app/sitemap.xml` under **Sitemaps**. Inspect the homepage using **URL Inspection** and request indexing if desired.
6. Record Search Console's actual verification and sitemap status. Submission is not a guarantee that Google will index the site.

No property was created, token requested or stored, indexing enabled, or production deployment performed by this PR.
