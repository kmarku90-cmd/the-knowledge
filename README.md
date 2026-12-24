# Koloseum

Koloseum is an Albanian-language editorial website powered by Next.js and Sanity.
The website and the Sanity Studio are separate projects:

| Project | Purpose | Location |
| --- | --- | --- |
| Next.js website | Public site, hosted at `https://koloseum.net` | `C:\Users\kmark\my-blog` |
| Sanity Studio | Private editorial workspace and content schemas | `C:\Users\kmark\studio-koloseum-cms` |

Both projects use the existing Sanity project `9epfh6f6` and the `production`
dataset. Do not create a replacement Sanity project or combine the Studio with
the website. Existing article paths use `/<category-slug>/<article-slug>`; keep
published slugs unchanged to preserve URLs.

## What editors can manage

- Articles, all 16 website categories and authors in Sanity Studio.
- Homepage headline, featured article, featured image URL, excerpt, latest
  article references, editorial link and homepage SEO fields.
- Article and category SEO fields, including title, description, social image,
  canonical URL and the `noIndex` option.
- Redirects for article paths that have been removed or intentionally changed.

Existing site design and legacy editorial content remain in the website code.
Normal publishing and editing of Sanity-managed content does not require code
changes.

## Local development

Run the website:

```powershell
Set-Location C:\Users\kmark\my-blog
npm ci
npm run dev
```

Run the Studio separately:

```powershell
Set-Location C:\Users\kmark\studio-koloseum-cms
npm ci
npm run dev
```

The Studio schema is configured for project `9epfh6f6` / dataset `production`.
Use your Sanity account to sign in when the CLI or Studio asks. The project ID
and dataset are already configured in the project files; they are not secrets.

## Environment variables and credentials

### Next.js website

| Variable | Required for | Where to configure | Secret? |
| --- | --- | --- | --- |
| `SANITY_REVALIDATE_SECRET` | Authenticating Sanity publishing webhooks | Vercel Production environment; optionally `.env.local` for local webhook tests | Yes |

The website reads published Sanity content server-side from the public
`production` dataset. It does not need a Sanity read token or any
`NEXT_PUBLIC_SANITY_*` variables. Do not add a Sanity write token to the
website.

Generate a long, random value for `SANITY_REVALIDATE_SECRET`. Configure the
same value in Vercel and the Sanity webhook. Keep it server-only: never add a
`NEXT_PUBLIC_` prefix, commit it, paste it into source files, or share it in
screenshots or logs. `.env.example` contains a placeholder, not a usable
secret. For local work, use an ignored `.env.local` file and do not copy the
placeholder as a real secret.

### Sanity Studio

No Studio-specific environment variable is required for normal editing or
deployment. Sanity CLI authentication is tied to your local Sanity account.
Keep any CLI credentials or tokens out of source control and out of the
website's environment variables.

## Deploying after approval

The website and Studio deploy independently. Do not deploy, push, or change
production settings until the owner has approved that release.

### 1. Prepare and deploy the website on Vercel

1. Confirm the existing Vercel project is still connected to the existing
   website GitHub repository and uses `my-blog` as its Root Directory. Do not
   create a replacement Vercel project or change the repository integration.
2. In that Vercel project's **Settings → Environment Variables**, add
   `SANITY_REVALIDATE_SECRET` for the **Production** environment. Generate a
   strong random value and store it securely. A Preview or Development value
   is optional and should be configured separately if those environments will
   receive webhooks.
3. Confirm `koloseum.net` remains assigned to the existing Vercel project.
   The production canonical URLs and webhook address use this domain.
4. After the approved website changes reach the connected branch, allow the
   existing GitHub/Vercel integration to build and deploy them. Do not use a
   new Vercel project or alter the integration as part of routine content
   publishing.
5. In Vercel, verify the deployment is Ready. Visit `https://koloseum.net`,
   one published article, and `https://koloseum.net/sitemap.xml`.

### 2. Deploy the standalone Sanity Studio

1. Review and approve the Studio changes in the separate
   `studio-koloseum-cms` project.
2. From that project folder, authenticate with the Sanity account that has
   access to project `9epfh6f6`, then build:

   ```powershell
   Set-Location C:\Users\kmark\studio-koloseum-cms
   npx sanity login
   npm ci
   npm run build
   ```

3. After approval, deploy the Studio:

   ```powershell
   npm run deploy
   ```

   Sanity CLI may ask you to select or confirm the hosted Studio hostname.
   Record the chosen Studio URL and use the same standalone Studio for future
   schema deployments.
4. Open the hosted Studio and verify that Homepage, Articles, Categories,
   Authors and Redirects are available. Confirm it still targets project
   `9epfh6f6` and dataset `production`.

The Studio is hosted by Sanity; it is not the Next.js website and should not
be added as a second application in the existing Vercel project.

### 3. Configure the Sanity publishing webhook

Configure the webhook only after the website deployment containing
`/api/sanity/webhook` is live and the matching Vercel production secret is set.

1. In Sanity Manage for project `9epfh6f6`, create a webhook for dataset
   `production`.
2. Set its URL to `https://koloseum.net/api/sanity/webhook`.
3. Use this GROQ filter:

   ```groq
   _type in ["article", "category", "author", "homePage", "redirect"]
   ```

4. Enable **Create**, **Update** and **Delete** events. Set the webhook secret
   to exactly the `SANITY_REVALIDATE_SECRET` value stored in Vercel.
5. Send a test delivery from Sanity and confirm it returns HTTP 200. An
   unsigned request is expected to return HTTP 401; that is not a valid test
   delivery.
6. Publish a harmless edit to a test document and verify the site refreshes.

The signed handler expires the Sanity article, category, homepage and redirect
caches and revalidates the homepage, article and category routes, `/lajme` and
`/sitemap.xml`. Review Sanity's delivery history if a publishing change does
not appear.

## Editorial guide

Sign in to the hosted Studio (or run it locally) with an account that has
permission to edit the production dataset. Sanity saves drafts automatically;
an article appears on the public site only after it is published.

### Create and publish an article

1. Open **Categories** and create or verify the category the article belongs
   to. The website categories are Shqipëri, Politikë, Aktualitet, Ekonomi,
   Kosovë, Rajoni, Botë, Sport, Teknologji, Shkencë, Shëndet, Kulturë,
   Histori, Showbiz, Turizëm and Edukim. Set the category slug carefully;
   category slugs are part of article URLs.
2. Open **Authors** and create or verify the author, if the article should
   have one.
3. Open **Articles** and create a document. Enter a title, slug, category,
   excerpt, body and publication date. Add an author when appropriate. The
   website estimates reading time from the article body.
4. Check the generated slug before publishing. The public URL is
   `https://koloseum.net/<category-slug>/<article-slug>`. Do not change the
   slug of an established article unless you have first prepared a redirect
   from its old URL.
5. Add the main image and review the SEO fields (see below).
6. Select **Publish**. After the webhook is configured, allow a short time for
   revalidation, then check the article URL, its category/listing and sitemap.

Each category page automatically features its newest published article at the
top. The remaining articles appear below it in publication-date order.

### Edit, unpublish or delete

- **Edit:** Open the published document, make the changes and publish the
  updated version. Keep its slug the same for routine edits.
- **Unpublish:** Use Sanity's **Unpublish** action to remove an article from
  published content without deleting the document. Check the public URL and
  sitemap after the webhook runs. Unpublishing does not create a redirect.
- **Delete:** Delete only when the document should be permanently removed.
  Deletion is different from unpublishing. If the old URL should lead
  elsewhere, create and publish a Redirect document first; otherwise the
  removed article path will return not found. Then delete the article and
  verify the redirect, listings and sitemap.

To create a redirect, open **Redirects** and set:

- **Source:** the exact old path, starting with `/`, for example
  `/teknologji/technology-changing-our-lives`.
- **Destination:** the internal path you choose (for example `/lajme`) or a
  full `https://` URL. Do not use a protocol-relative URL such as `//example`.
- **Status:** permanent (HTTP 308) or temporary (HTTP 307).
- **Enabled:** on.

Publish the redirect and verify the old article still works before deleting or
changing the article. Redirects only take effect for an article path that no
longer resolves to a published article. Check for redirect loops and choose a
destination that is relevant to readers.

### Manage images

- For new articles, upload the cover image in **Main image** and adjust its
  hotspot/crop in Studio. Sanity stores and serves the asset.
- Existing migrated articles may use **Existing external image URL** to
  preserve their current image. For new work, prefer uploading an image to
  Sanity rather than depending on a third-party image URL.
- The current article schema supports a main/cover image; it does not support
  inserting image blocks inside the article body.
- The homepage can use the featured article's image automatically. Set
  **Featured image URL** only when a separate homepage image is wanted; this
  field expects a URL, not a Studio image upload.
- Use images you have permission to publish, add meaningful alternative text
  where the Studio field offers it, and check the rendered crop on desktop and
  mobile.

### SEO and URL settings

For an article or category, open its **SEO** fields:

- **Title** and **Description** override the generated metadata when filled.
- **Image** supplies the social-sharing image.
- The website automatically generates the canonical URL from the category and
  article slugs (or the category path for category pages). The optional
  override is hidden in the Studio because it is only needed for exceptions.
- **Hide from search engines** sets `noindex`; use it intentionally. It does
  not unpublish the document.

Keep established slugs and canonical URLs stable. When a URL must change,
publish a redirect from the old path before changing the slug, then verify
both the new canonical URL and old-path redirect. Article pages also output
NewsArticle structured data. The sitemap includes published, indexable Sanity
articles and categories.

### Manage the homepage

Open the **Homepage** singleton in Studio. Choose the **Featured article** and
up to six **Latest articles** from published articles. Update the optional
headline, excerpt, latest-news description and editorial call-to-action as
needed. Avoid selecting unpublished articles. Review the homepage SEO fields
and publish the changes.

## Importing the four test articles

The four English-slug articles are published test content, marked as test
content in Sanity. The genuine Gjirokastër political article and other
editorial content are not part of this importer.

The one-time importer is deliberately scoped to those four articles, their
categories and missing homepage references:

```powershell
Set-Location C:\Users\kmark\studio-koloseum-cms
npm run migrate:test-articles
```

It uses the authenticated Sanity CLI account and creates only missing
documents. Existing imported documents are left unchanged. Do not rerun it
after deleting a test article if that deletion should remain in effect; the
importer will recreate a missing test article. For routine editorial work,
use Studio instead of the importer.

## Initial category setup

The Sanity category selector contains category documents, not every route
defined in the website source. To create any missing documents for the 16
existing website categories, run this safe, repeatable command from the Studio
folder:

```powershell
Set-Location C:\Users\kmark\studio-koloseum-cms
npm run ensure:categories
```

It uses the authenticated Sanity CLI account, creates only missing category
documents in `production`, and leaves existing category documents unchanged.
Afterward, all 16 categories are selectable when creating an article. Newly
published Sanity articles appear in the existing category page's **Artikujt e
publikuar** section while the existing editorial layout and content remain in
place.

## Verification status

### Verified locally

- Website lint and production build completed successfully. Lint reported
  warnings but no errors.
- Studio TypeScript check, build and schema validation completed successfully.
- All four published test article URLs were checked in a local production
  build, including canonical metadata and NewsArticle structured data.
- The homepage, `/lajme` and sitemap contained links to all four test articles.
- An unknown article path returned 404 in the local production build and was
  marked `noindex`.
- The local webhook rejected an unsigned request and accepted a valid local
  test signature.

### Still requires production verification

- The Sanity Studio schema has not yet been deployed to its hosted Studio.
- The Next.js changes have not been deployed to Vercel, and the production
  webhook has not been registered.
- No production webhook delivery, live publish/update/unpublish, or deletion
  has been tested. No test article has been deleted.
- The deletion/redirect workflow must be tested only after the website
  endpoint and Studio are live, the webhook is configured, and a redirect
  destination has been chosen and published. Begin with one test article and
  leave the other three published.

Do not treat local checks as proof of production behavior. After an approved
deployment, verify the live article URLs, metadata/canonicals, homepage,
category/listing pages, sitemap and Sanity webhook delivery history.
