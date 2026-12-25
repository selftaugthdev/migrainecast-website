This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Post-production publication: IndexNow

After a successful **production** deployment, verify the intended updated content is visible at `www.migrainecast.app`. For a new or edited blog post, notify IndexNow only about the deliberately selected changed canonical pages (including the blog index when its content changed):

```bash
# Dry run: live key, sitemap, HTTP status, and canonical checks, no notification
node scripts/submit-indexnow.mjs /blog/example /blog
# Send only after confirming this deployment's changed content is visible
node scripts/submit-indexnow.mjs --submit /blog/example /blog
```

For a truly removed public page, use `--deleted /blog/removed-example`; the script checks that it is no longer in the production sitemap and returns 404 or 410. Do not notify for previews, generic rebuilds, unrelated metadata-only changes, or unchanged historical pages. The script does not execute at build time or automatically retry failed requests. HTTP 200 means received; HTTP 202 means received with key validation pending. Neither guarantees indexing. On rate limiting, stop and investigate before retrying.

The published root `.txt` key is an IndexNow host-ownership verification file, not a Google Search Console credential. Keep it deployed. Verify receipts and indexing separately in Bing Webmaster Tools.
