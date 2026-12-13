# Kystleik development guidance

## Project and language

- The active website is the Next.js App Router application in `app/` and `lib/`. `web/` contains the legacy Gatsby site, and `studio/` contains the older Sanity Studio setup; do not remove or migrate either without a separate task.
- Write code, comments, and developer documentation in English. Hardcoded Norwegian user-facing text must be in Nynorsk. The Sanity field for Norwegian remains `nb` to preserve existing content; do not change the data model or existing URLs without a migration plan.
- Handle editorial changes, prices, opening hours, images, and Sanity copy in separate tasks. Do not invent practical details.

## Content, caching, and operations

- Published content comes from Sanity project `qc3nk3mq`, dataset `production`, through `lib/content.js`. Drafts must not appear on the public site.
- Keep Sanity fetches tagged with `sanity-content`. The webhook in `app/api/revalidate/route.js` validates the Sanity signature before revalidating. Five-minute revalidation is a fallback if the webhook is not configured or delivery fails. Never put API tokens or webhook secrets in Git or logs.
- `NEXT_PUBLIC_SITE_URL` controls the canonical base for robots and sitemap. Preserve existing Norwegian and English URLs. When changing domains, update the environment variable and webhook target, then verify the sitemap, metadata, and redirects.
- The deployed Vercel project is not automatically connected to GitHub. Verify the actual target, build, and production status before deployment.

## Quality

- Use server components by default and avoid unnecessary client code. Ensure correct `lang` values, semantic headings, keyboard navigation, visible focus, good contrast, and responsive layouts.
- Use appropriately sized Sanity images and meaningful alt text when an image conveys information; decorative images may use empty alt text. Preserve the editorial choice of subject and crop.
- Run `npm run lint` and `npm run build`. Test relevant Norwegian and English routes and mobile layouts; test both signed and unsigned webhook requests when changing revalidation.

## Design system

- Follow `docs/designsystem.md`: use CSS Modules and three token levels (reference, semantic, and component). Do not add new global stylesheets.
- Reuse existing components where appropriate and extend the system with accessible, reusable building blocks when there is a concrete need.
- AI SDK UI provides hooks for AI features, not a general design library. Do not add AI dependencies or chat without a separate task.
