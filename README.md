# Popcorn Ceiling Removal PRO — Milton

Milton-focused Next.js site with 8 services, 24 neighbourhood and rural-community pages and 14 project guides.

## Development and checks

```sh
npm ci
npm run dev
npm run typecheck
npm run build
node scripts/check-site.mjs
npm run cf:build
```

The site uses the existing pinned Next/React versions. The production build must pass TypeScript checking.

## Cloudflare Pages deployment

Target project: `popcorn-ceiling-removal-milton`.
Temporary public URL: `https://popcorn-ceiling-removal-milton.pages.dev`.

```sh
npm run cf:build
npx wrangler pages deploy .vercel/output/static --project-name popcorn-ceiling-removal-milton --branch main
```

Set `NEXT_PUBLIC_SITE_URL` at build time when the purchased domain is attached, then rebuild so metadata, structured data, sitemap and robots all agree. Never point canonical URLs at an unregistered domain.

The original source is saved locally in `backups/calgary-before-milton.tar.gz` at commit `4bee0196cb8390f6dfefd770c1b80df2b0918d61`. Backups are ignored by Git and are not public site assets. Existing Cloudflare projects are not deleted or repurposed.

## Business information

`data/site.ts` is the single contact and business-identity source. Google profile link supplied by the owner: https://maps.app.goo.gl/ZtvD8o6fXxrvNP7H6.
The Google profile was verified on December 19, 2026: Popcorn Ceiling Removal PRO, (647) 824-3723, Mon–Sat 08:00–18:30 and Sun 08:00–13:30. It is listed as a service establishment without a public street address, so no street address or precise business coordinates are published. Do not carry over another location's legal name, photos of branded vehicles, reviews, ratings, hours or address.

Milton neighbourhood source: Town of Milton Official Plan maps and mature-neighbourhood study. Neighbourhood descriptions are project planning guidance, not claims of completed local jobs. Existing finish photos are presented as examples.

## Enquiries

Without email credentials, the form prepares an SMS draft for the customer to review and send. It does not silently submit or claim delivery. Phone contact is always available.
To enable web-to-email delivery, configure Pages production secrets `MAIL_TO`, `MAIL_FROM` and one of `RESEND_API_KEY`, `SENDGRID_API_KEY`, or `MAILGUN_API_KEY` plus `MAILGUN_DOMAIN`. Use a verified sender. The API reports delivery failures without logging customer message content. `/api/quote` GET reports only whether delivery is configured.

## SEO checks

`node scripts/check-site.mjs` validates the rendered HTML for one H1, title, description, canonical, valid JSON-LD, local links/assets, sitemap inclusion and stale location references. The thank-you page is noindex. Unknown neighbourhood slugs return 404. The old source and unrelated cities are not exposed as Milton neighbourhoods.
