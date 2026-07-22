# My Million Dollar Practice — Website

React + Vite + Tailwind. Static site, no backend. Design system: "Restrained
Glamour" — ivory/espresso/gold, Fraunces serif + Inter, editorial layout.

## Quick start

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # client build + SSR build + prerender → /dist (deploy this)
npm run preview   # serve the production build locally
npm run gen:og    # regenerate public/og-default.png (only if branding changes)
```

`npm run build` runs three steps: `build:client` (the SPA bundle),
`build:server` (an SSR bundle used only at build time), then `prerender`
(scripts/prerender.js) which renders every route to static HTML with real
`<title>`/meta/canonical/JSON-LD, and writes sitemap.xml + robots.txt + 404.html.
See "SEO" below.

## Structure

```
src/
  components/       Nav, Ticker, Footer, ServicePageLayout, RoiCalculator,
                     Mockups (SVG product illustrations), Reveal (scroll animation), Seo
  data/content.js   SINGLE SOURCE OF TRUTH for the service catalog (14 services
                     in 4 categories — SERVICE_CATEGORIES), team, FAQs, pricing
                     benchmarks. Edit copy here before hunting through pages.
  data/serviceDetails.js  Long-form copy for every service detail page, keyed
                     by slug. To add a service: add it to a category in
                     content.js + add a detail entry here. Routes, sitemap,
                     JSON-LD, nav dropdown, footer, and ticker all derive
                     automatically. Detail pages render via
                     pages/services/ServicePage.jsx (dynamic /services/:slug).
  data/seo.js       Canonical route list + JSON-LD structured data (consumed by
                     the prerender). Add new routes / schema here.
  data/posts.js     Blog content — one object per post. Add a post here and the
                     route, sitemap entry, and JSON-LD are generated for it.
  entry-server.jsx  SSR entry used only at build time by the prerender.
  main.jsx          Client entry — hydrates prerendered HTML, else mounts fresh.
  hooks/useReveal.js
  pages/            Home, Team, Pricing, CaseStudy, Blog, BlogPost, Contact, NotFound
  pages/services/   Index + 5 detail pages (patient-acquisition, ai-front-desk,
                     practice-media, social-content, website)
scripts/
  prerender.js      Renders routes → static HTML, sitemap.xml, robots.txt, 404.html
  gen-og.js         Generates public/og-default.png (1200×630 social card)
docs/
  positioning-brief.md   Competitive research → positioning recommendations
```

## What's real vs. placeholder — READ BEFORE LAUNCH

**Placeholder, must be replaced:**
- Dr. Heavenly's portrait in the case-study section on Home (`src/pages/Home.jsx`)
  is currently a styled text placeholder, not a photo. If you have a cleared,
  rights-approved image of her, swap it in as an `<img>` — don't use a press/
  stock photo you don't hold rights to.
- The three stat placeholders (`[ 0.0s ]`, `[ +00% ]`, `[ 00 ]`) in the
  featured-work section (Home + CaseStudy.jsx) are intentionally unfilled.
  **Do not fill these with invented numbers.** Replace only with real measured
  results from the SmilesByDrHeavenly.com build. Filling them with
  plausible-sounding numbers is a plain false-advertising risk.
- **Dr. Heavenly positioning (July 2026, per Sean):** she is a past/current
  client whose website we built and showcase **with her permission** — a
  portfolio item, nothing more. She is NOT an ambassador, partner, or paid
  endorser, and the site must not say otherwise. Public claims about the
  engagement are scoped to the website work only. **If any compensation or
  equity relationship with her ever begins, FTC endorsement disclosures must
  be restored site-wide before her name promotes the agency anywhere.**
- `/case-study` page currently says results are "being finalized" — replace
  this copy once real numbers exist.

**Real, sourced from July 2026 market research** (see `MARKET_BENCHMARKS` in
`content.js` for the numbers and where they came from):
- Cost-per-new-patient ranges, patient LTV floor, the 5:1 LTV:CAC ratio,
  year-one vs. lifetime return multiples
- 20% average missed-call rate / 78% no-callback rate used in the ROI
  calculator — these are the two numbers the whole calculator math rests on
- "No long-term contract" and "you own your domain/data" are positioned as
  differentiators because 2026 industry write-ups consistently flag 12-month
  lock-in and vendor-owned assets as the top complaints practices have about
  agencies. If MMDP's actual contract terms differ, update copy in
  `content.js` (`FAQS`) and `Pricing.jsx` to match reality — don't leave this
  copy live if it's not true of the real offer.

**Illustrative product mockups (not real client data):**
The dashboard, text-thread, viewfinder, and video-call graphics in
`components/Mockups.jsx` are custom-built SVGs with example numbers ($182 CPA,
2.6× return, etc). They're meant to demonstrate the *interface*, not report a
real result. Fine to keep as-is for launch; swap for real dashboard
screenshots once you have client data you can show.

## SEO — what's done and what's left

**Done:**
- Unique `<title>`/meta description per route (`components/Seo.jsx`), semantic
  headings, descriptive internal linking (`siblingSlugs` in ServicePageLayout).
- **Build-time prerendering.** Every route is rendered to static HTML by
  `scripts/prerender.js` (via an SSR bundle + `renderToString`), then the client
  bundle hydrates it. Crawlers and social scrapers get real content, not a JS
  shell. Page titles stay single-sourced in the page components — `Seo.jsx`
  records them during server render so there's no duplicated meta map.
- **JSON-LD structured data** — `src/data/seo.js` emits an `Organization` /
  `ProfessionalService` + `WebSite` graph site-wide, `FAQPage` on the home page,
  and `Service` + `BreadcrumbList` on each service page. (Do NOT add a
  `Person` node for Dr. Heavenly — she's a showcased client, not part of the
  organization; schema tying her to the org would misstate the relationship.)
- **sitemap.xml + robots.txt** — generated into `/dist` at build from the
  canonical `ROUTES` list in `src/data/seo.js`.
- **OG image + Twitter card tags** — a branded 1200×630 `public/og-default.png`
  (regenerate with `npm run gen:og`) is referenced per route. Per-page custom OG
  images can be added later; one strong default ships now.
- **404.html** — the styled NotFound page, prerendered; static hosts serve it
  for unmatched paths and it still boots the SPA.

**Deployment caveat (important):** the prerender writes nested
`dist/<route>/index.html` files. Netlify/Vercel/Cloudflare Pages serve those
directory indexes automatically — good. **Do not add a blanket SPA rewrite of
all paths → `/index.html`.** That classic SPA config would serve the home page's
markup (and home's JSON-LD/canonical) for *every* URL and defeat the whole
prerender. The only fallback you want is the 404 page for genuinely unknown
paths, which `404.html` already covers.

**Blog / content engine — built.** `/blog` (index) and `/blog/:slug` (posts)
are live, prerendered, with `Blog` + `BlogPosting` + `BreadcrumbList` JSON-LD
and real `datePublished` in the sitemap. **To publish a post, add one object to
`src/data/posts.js`** — routes, sitemap, and structured data pick it up
automatically. Body is authored as typed blocks (`p` / `h2` / `ul` / `quote`)
rendered by `components/PostBody.jsx`; no MDX/build step to learn. Three seed
posts ship, drawn from the research in `docs/positioning-brief.md`. Cadence
target per the strategy doc: 2–4 posts/month. Keep post claims honest and
sourced — no invented or client-specific results.

**Still to build:**
- **Per-page OG images** (optional polish) — one strong default ships now.
- **Real measured numbers** for the SmilesByDrHeavenly.com build to fill the
  featured-work stat placeholders (see the positioning note above).

See `docs/positioning-brief.md` for the July 2026 competitive research that
informs the copy and positioning.

## Contact form

`src/pages/Contact.jsx` currently just flips local state to a "thank you"
message on submit — **it does not send the form anywhere yet.** Wire it to
whatever you're actually using for lead capture: a GoHighLevel webhook,
Netlify Forms (if hosting there), or Formspree. The submit handler is clearly
marked with a `// NOTE for Claude Code / dev` comment at the point it needs
to change.

## Deployment (per the earlier security plan)

This is a static build — `npm run build` outputs `/dist`, which is a plain
static folder. Recommended:
- **Domain:** Cloudflare Registrar, in an account you control, registrar
  lock + DNSSEC on. Do not let a marketing vendor (e.g. GoHighLevel) hold the
  domain — that's what caused the Bolton Barber incident referenced in
  project history.
- **Hosting:** Netlify or Vercel, pointed at `/dist`. Both give atomic
  deploys and instant rollback.
- **DNS/WAF:** Cloudflare in front, Managed Rules + Bot Fight Mode on.

## Design tokens

Palette and type scale live in `tailwind.config.js` under `theme.extend`.
Key colors: `ink` (#141210), `ivory` (#FBF8F2), `cream` (#F3ECE0), `gold`
(#A9822F / `gold-light` #D8B45E), `royal` (#123A6B, currently unused —
reserved if you want a blue accent anywhere). Fonts: Fraunces (serif,
headlines) + Inter (sans, body) — both loaded via Google Fonts in
`index.html`.

## Known simplifications (fine for launch, flag for later)

- No image optimization pipeline — there are no raster images in the repo
  yet (mockups are inline SVG). Once real photography goes in (practice
  media shoots, Dr. Heavenly portrait), convert to WebP/AVIF and add
  `loading="lazy"` on anything below the fold.
- No analytics wired up (GA4 / GTM / Clarity per the original strategy doc).
- No cookie-consent banner. Add before running ad pixels that set cookies.
