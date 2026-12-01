# Williams Holdings

Production-ready corporate website for Williams Holdings, a multi-sector business group.

The site presents the group's eight service areas, the company's vision and values, and a
contact enquiry form that delivers by email through Web3Forms.

## Stack

- Next.js 16.4.6 (App Router, Turbopack builds)
- React 19.3.1 and TypeScript 5.8.3
- Tailwind CSS 3.4.19
- Framer Motion 12.43.0 (all motion respects `prefers-reduced-motion`)
- Three.js 0.187.0 for the homepage globe, with a static fallback
- Lucide icons, Fontsource Manrope and Instrument Serif

Requires Node.js 20.9 or newer. Developed and verified on Node.js 22.16.0.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values described below
npm run dev
```

Open <http://localhost:3000>.

Production checks:

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

The production build pre-renders 19 routes: home, about, services index, eight service
pages, contact, custom 404 and error pages, plus icons, Open Graph image, sitemap and
robots.

## Environment variables

Copy `.env.example` to `.env.local` for local development. All variables are read at
build time, so a production rebuild is required after changing them.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL, without a trailing slash. Enables canonical tags, absolute Open Graph URLs, the sitemap and robots host. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional override for the contact email. Defaults to the approved address. |
| `NEXT_PUBLIC_CONTACT_PHONE` | Optional override for the contact phone. Defaults to the approved number. |
| `NEXT_PUBLIC_CONTACT_LOCATION` | Optional location line. Empty by default because no office address has been approved. |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Public Web3Forms access key used by the contact form. |

`.env.local` is gitignored. Never commit real values; set them in the hosting provider's
environment settings before building.

### Canonical URL behaviour

`next.config.mjs` does not set a domain. When `NEXT_PUBLIC_SITE_URL` is unset, canonical
tags and absolute Open Graph URLs are intentionally omitted, and the sitemap and
`robots.txt` fall back to `http://localhost:3000`. Set `NEXT_PUBLIC_SITE_URL` to the live
domain before deploying.

## Contact form (Web3Forms)

The form in `components/contact/ContactForm.tsx` posts directly to
`https://api.web3forms.com/submit` with:

- **Access key:** `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (the live key is stored in `.env.local`)
- **Recipient:** `info.williamsholdings01@gmail.com` (configured on the Web3Forms access key)
- **Subject:** `New Williams Holdings Website Inquiry`
- **Fields:** Full Name, Email Address, Phone Number, Service of Interest (all eight
  services), Message
- **Spam protection:** hidden honeypot field
- **States:** client-side validation, sending state, disabled submit and duplicate
  prevention while in flight, confirmed-success state, error state with retry, and
  `mailto:` / `tel:` fallbacks

The access key is public by design: Web3Forms keys are intended for client-side use, and
the key only permits submissions to its configured inbox. The form only shows success
when Web3Forms returns `success: true`.

Changing the key or its recipient requires updating the Web3Forms dashboard and
rebuilding the site.

## Contact details and social profiles

Approved details are hard-coded as defaults in `lib/site.ts`:

- Email: `info.williamsholdings01@gmail.com`
- Phone: `+2349163837633` (`tel:+2349163837633`)

Official social profiles, used exactly as supplied and linked from the footer and the
Contact page:

- LinkedIn: <https://www.linkedin.com/company/williamsholdings/>
- Instagram: <https://www.instagram.com/williams_holdings>
- Facebook: <https://www.facebook.com/share/1LZ4wC2XzC/>
- TikTok: <https://vm.tiktok.com/ZS95dSTGB6yB1-9Uf0W/>
- X: <https://x.com/The_W_Holdings>

Social links open in a new tab with `rel="noopener noreferrer"`, use inline brand icons
and carry accessible labels.

## Project structure

```text
app/                    routes, metadata, sitemap, robots, error pages
components/
  contact/              contact form
  globe/                Three.js globe and static fallback
  home/                 homepage sections
  services/             service page layouts
  site/                 header, footer, social links, contact details
  ui/                   shared primitives
lib/                    site config, services data, metadata helpers
public/                 brand assets, textures, images
```

## Verification performed

- `npm run typecheck` — passes
- `npm run lint` — passes
- `npm run build` — passes, 19 routes generated
- Browser QA at 320, 360, 390, 430, 768, 1024, 1440 and 1920 px: no horizontal overflow,
  no broken images, one `h1` per page, working navigation and CTAs
- 122/122 extended checks pass: all public routes return 200, no development or
  placeholder language, every page carries the five official social profiles, social
  links have correct new-tab security attributes, contact page exposes `mailto:` and
  `tel:` links
- 51/51 interaction checks pass: form validation, mocked success, error and retry,
  honeypot, duplicate prevention, mobile menu, reduced motion, CV and hire pathways
- A real Web3Forms API request returned HTTP 200 with `success: true`

## Deployment status

The site has **not been deployed**. No production domain, repository remote or hosting
account was supplied, so deployment and live-site checks could not be performed.

Before going live the owner must:

1. Provide the production domain and set `NEXT_PUBLIC_SITE_URL` at build time.
2. Set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in the hosting provider's environment.
3. Confirm the Web3Forms access key lists `info.williamsholdings01@gmail.com` as its
   recipient and check the inbox (including spam) after a live test submission.
4. Deploy, then re-run the route, form and responsive checks against the live domain.

Inbox delivery has not been verified: the Web3Forms API accepted a test submission, but
there was no access to the recipient inbox to confirm arrival.
