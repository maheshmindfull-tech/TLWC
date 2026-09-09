# TLWC website

Marketing site for **TLWC Family Salon & MedSpa** (Winston Churchill, Mississauga). Live at [tlwccanada.ca](https://tlwccanada.ca).

Visual source: Figma file **TLWC (Copy)**, section `final`. There is no CMS and no live booking calendar — pages are static; forms email the salon.

## Stack

- Node **≥ 22.12**
- [Astro](https://astro.build) 7 + plain CSS (`output: 'server'`)
- Deploy: **Cloudflare Workers** via [`@astrojs/cloudflare`](https://docs.astro.build/en/guides/integrations-guide/cloudflare/) + [Wrangler](https://developers.cloudflare.com/workers/wrangler/)
- Forms POST to `/api/contact`, `/api/membership`, `/api/book`, `/api/offers` on the **same Worker** → email **`RESEND_TO`** via [Resend](https://resend.com)

One Worker serves the UI and the form/email API. You do not need a separate Cloudflare Pages project.

## Develop

```bash
npm install
cp .env.example .env   # add RESEND_API_KEY for real sends; without it, submissions log in the terminal
npm run dev
```

```bash
# Optional: Cloudflare workerd preview (closer to production)
# Put the API key in .dev.vars (gitignored)
npm run preview:cf
```

## Where to change things

| What | Where |
| --- | --- |
| Phone, address, hours, nav, social URLs | `src/data/site.ts` |
| Services accordion (categories + items) | `src/data/services.ts` |
| Laser offer packages / LP copy | `src/data/laser-landing.ts` |
| Images | `public/images/…` (match existing folder names) |
| Main-site page layout | `src/pages/*.astro` + `src/layouts/BaseLayout.astro` |
| Laser landing page | `src/pages/offers.astro` + `src/layouts/OffersLayout.astro` |
| Shared header / footer | `src/components/` |
| Form email sending | `src/lib/mail.ts` + `src/pages/api/*.ts` |
| Global CSS | `src/styles/global.css` |

**Add a main-site page:** create `src/pages/your-page.astro`, wrap it in `BaseLayout`, add a nav item in `src/data/site.ts`.

**Add a form:** new file under `src/pages/api/` that calls `sendFormEmail` from `src/lib/mail.ts` (copy `contact.ts`).

## Pages (routes)

| Route | Source | Notes |
| --- | --- | --- |
| `/` | Home + Home 2 (continuous scroll) | `src/pages/index.astro` |
| `/about` | About | |
| `/services` | Services accordion | Data: `src/data/services.ts` |
| `/membership` | Loyalty cards + form | `POST /api/membership` |
| `/contact` | Contact form + hours + map | `POST /api/contact` |
| `/book` | Appointment request form | `POST /api/book` |
| `/offers` | Meta ads laser landing page | Own layout; `POST /api/offers`; GTM / GA4 / Meta Pixel |
| `/404` | Not found | |

`/offers` is not the main-site chrome. Tracking lives only on that layout (`src/layouts/OffersLayout.astro`):

| Tool | ID |
| --- | --- |
| Google Tag Manager | `GTM-NJBSG9GJ` |
| Google Analytics 4 | `G-Z49231CZNT` |
| Meta Pixel | `1073587521990627` |

---

## Deploy to Cloudflare (Wrangler)

Production Worker name: **`tlwc`**. Custom domain: **`tlwccanada.ca`**. DNS is on Cloudflare; the registrar stays GoDaddy.

```
Browser
  ├─ pages / assets  →  Cloudflare Worker (Astro SSR + static assets)
  └─ POST /api/*     →  same Worker  →  Resend API  →  RESEND_TO (info@tlwccanada.ca)
```

`wrangler.jsonc` already has the Worker name, custom domain route, SESSION KV id, and `RESEND_FROM` / `RESEND_TO`. Keep those in sync with the dashboard so deploys do not strip the domain.

### Secrets and env vars

**Secret** (not in git — set on the Worker):

```bash
npx wrangler secret put RESEND_API_KEY
```

| Name | Kind | Value / purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Secret | Resend API key — **required in production** |
| `RESEND_FROM` | Plain var (`wrangler.jsonc`) | `info@notify.tlwccanada.ca` |
| `RESEND_TO` | Plain var (`wrangler.jsonc`) | `info@tlwccanada.ca` |

Public contact email on the site is `info@tlwccanada.ca`. Form submissions go to `RESEND_TO`.

Local Wrangler: put the API key in `.dev.vars` (see `.env.example`).

If `RESEND_FROM` was ever stored as a Worker secret, delete it so the `vars` value wins:

```bash
npx wrangler secret delete RESEND_FROM
```

### Build and deploy

```bash
npx wrangler login
npm run deploy
# same as: npx astro build && npx wrangler deploy
```

If Wrangler warns that **local configuration differs from the remote Worker**, copy the missing dashboard settings (routes, KV ids) into `wrangler.jsonc` before deploying again.

### Smoke-test forms

1. Submit `/contact`, `/book`, `/membership`, and `/offers` on the live URL.
2. Mail should arrive at **info@tlwccanada.ca**.
3. Failures: Worker logs (**Workers & Pages** → **tlwc** → **Logs**) and Resend (403/422 usually means unverified `from` domain or bad API key).

### Resend domain (email from)

Until `tlwccanada.ca` is verified in Resend (SPF/DKIM in Cloudflare DNS), production sends can fail. From address: `info@notify.tlwccanada.ca`.

---

## Still open

- Privacy / terms pages (not built).
- Resend domain verification for production form delivery.
