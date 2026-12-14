# Kystleik

Kystleik's website is built with the Next.js App Router and Sanity. The existing Sanity project is `qc3nk3mq`, using the `production` dataset. Norwegian content uses Sanity's `nb` field, while hardcoded Norwegian copy is in Nynorsk. English pages use `en`.

## Getting started

Node.js 20.9 or later is required. Install dependencies and start the development server from the repository root:

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. Run `npm run build` to create a production build, `npm start` to serve it, and `npm run lint` to check the active Next.js code. `web/` contains the former Gatsby site, and `studio/` contains the older Sanity Studio setup. Both are retained for reference and are not part of the Next.js build.

## Content and URLs

Pages and activities come from published Sanity content. The Norwegian home page is `/`, and the English home page is `/en`. Existing URLs under `/no/kurs-og-aktiviteter/` and `/en/courses-and-tours/` are preserved. The home page hero image is controlled by Sanity site settings. Content changes and verification of practical details are tracked in the [content issue](https://github.com/torleifhalseth/kystleik/issues/78).

Set `NEXT_PUBLIC_SITE_URL` to the canonical address without a trailing slash; it defaults to `https://kystleik.vercel.app`. It is used for metadata, robots.txt, and sitemap.xml. Update it when the primary domain changes.

## Caching and Sanity updates

Published Sanity content uses the Next.js Data Cache on Vercel and is tagged `sanity-content`. It becomes eligible for revalidation after five minutes when requested. The first request after that period may receive the previous version while content is refreshed. The sitemap follows the same policy. Data is fetched from the Sanity API rather than its CDN to avoid stale content during revalidation.

For prompt updates after publishing, an administrator can configure a signed Sanity webhook:

1. Generate a random secret and add it to the Vercel project as `SANITY_REVALIDATE_SECRET`. Keep the secret out of Git and conversations.
2. Create a GROQ webhook in the Sanity project for the `production` dataset and point it to `https://kystleik.vercel.app/api/revalidate` (use the correct production domain once configured). Select create, update, and delete events, restricted to published `page`, `tour`, `siteSettings`, and `companyInfo` documents, and enable signing with the same secret.
3. Deploy after saving the environment variable. Test delivery in Sanity and verify that changes appear on the site. The endpoint validates `sanity-webhook-signature` using `@sanity/webhook` and rejects invalid requests. The five-minute refresh remains a fallback without a webhook.

Webhook setup requires permission to manage Sanity webhooks. Do not use the API token as the webhook secret.

## Deployment

The Vercel project is named `kystleik`. It was deployed from source files and is not currently connected to GitHub, so GitHub changes do not deploy automatically. The new code is on the `nextjs-app-router` branch and has not been merged into `master`.

## Design system

The design system uses CSS Modules and three token levels: reference, semantic, and component. See the [design system guide](docs/designsystem.md) for architecture and usage.

## Search and sharing

Each published route supplies a canonical URL, localized title and description, and Open Graph and social-card metadata. Page descriptions come from the matching Sanity language, with the first text blocks as a fallback. When both language versions have a title, slug, and body, the page and sitemap expose reciprocal `hreflang` links. Incomplete translations remain accessible but are not advertised as complete language variants.

The public pages expose `LocalBusiness` structured data based on the contact details shown on the site. Activity pages also expose `Service` data based on their published Sanity content. Keep structured data aligned with visible, verified information; do not add unconfirmed prices, ratings, opening hours, or claims. Search engines and AI services choose independently whether to index or cite the site.

After changing SEO behavior, start a production build with `npm start` and run `node --test tests/seo.test.mjs`. When changing domains, set `NEXT_PUBLIC_SITE_URL` to the actual canonical production origin and verify the sitemap, canonicals, and language links there.
