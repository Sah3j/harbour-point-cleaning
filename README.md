# Harbour Point Cleaning Services — Website

Next.js 15 (App Router) + Tailwind CSS v4. All pages are pre-rendered as static HTML at build time; only `/api/quote` runs on the server.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
```

## Before launch: update business details

Edit **`src/lib/site.ts`**: phone, email, service area, hours, domain.
Services and their page content live in **`src/lib/services.ts`**.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel: **Add New → Project → Import** the repo (framework is auto-detected).
3. Add environment variables (Project → Settings → Environment Variables):

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | API key from resend.com (free tier is plenty) |
| `QUOTE_TO_EMAIL` | Inbox that receives quote requests |
| `QUOTE_FROM_EMAIL` | Optional. Sender on a domain verified in Resend, e.g. `Website <quotes@yourdomain.com>` |
| `NEXT_PUBLIC_SITE_URL` | Final URL, e.g. `https://harbourpointcleaning.com` (used for SEO / sitemap) |

Without `RESEND_API_KEY`/`QUOTE_TO_EMAIL`, the form logs submissions in dev and shows a "call us" message in production.
