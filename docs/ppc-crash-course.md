# Dental PPC Crash Course — Land the First Client, Deliver Real Leads

_Written July 2026 for Sean. Internal. Companion to `operations-playbook.md`.
Benchmarks verified against published 2026 sources (linked at bottom); local
markets vary — re-verify in the client's market before promising anything._

## 0. The honest answer to "will this actually bring leads?"

**Yes — with one caveat.** Dental search ads are demand *capture*, not demand
creation: someone with a cracked tooth is searching "emergency dentist near
me" tonight, and the auction decides who they call. If there's search volume
in the market and the phone gets answered, leads are close to deterministic.
The tried-and-true loop is:

> high-intent searches → tight geography → procedure-specific landing page →
> tracked phone call → answered phone → booked patient

When dental PPC "doesn't work," the autopsy is almost always one of four
things — none of them the ads: (1) conversion tracking was never set up, so
optimization was blind; (2) calls went unanswered (we sell the fix for this);
(3) budget too small for the market to ever exit learning; (4) client quit at
week 3 of a 90-day ramp. Guard those four and you will deliver.

## 1. What you do NOT need to learn (save yourself weeks)

- **Optimizely** — enterprise A/B-testing software, not an ads tool. Wrong
  aisle entirely. Landing-page testing at our scale = making a second GHL
  page variant. Skip.
- **Cookies / browser internals** — you need working *conversion tracking*
  (Section 3), not cookie theory. The Google tag handles the mechanics.
- Programmatic/DSPs, LinkedIn, TikTok ads, Performance Max (for now — see
  gotchas), Smart campaigns (never — always "Expert mode").

**What you DO need:** Google Ads Search + LSA + call tracking + Meta lead
campaigns. That's the whole surface area for dental. Four things.

## 2. The stack (exact tools)

| Tool | Cost | Job |
|---|---|---|
| Google Ads (Search) | ad spend | The workhorse — capture active intent |
| Google Local Services Ads | pay-per-lead (~$50–150/lead dental) | "Google Screened" badge, top of page, START SETUP DAY ONE (verification takes 1–3 weeks: license, background check, insurance) |
| Google Tag Manager + GA4 | free | Conversion plumbing on the site/LPs |
| CallRail (or GHL call tracking) | ~$45–130/mo | Dynamic number insertion, recordings, calls-as-conversions — this is your proof layer |
| GoHighLevel | already in stack | Landing pages, forms, speed-to-lead, missed-call text-back |
| Meta Ads Manager | ad spend | Channel #2 — offers/retargeting, not primary |
| Microsoft Ads | ad spend (later) | Month 3+: import Google campaigns, ~20–30% cheaper clicks, small volume |

## 3. Week 0 — tracking BEFORE a dollar is spent (non-negotiable)

This is the week that separates you from the agencies dentists complain
about. Do not launch until every box is checked:

- [ ] Google Ads account created **under the client's business** (our
  site literally promises they own it)
- [ ] GTM container + GA4 on site and landing pages
- [ ] Conversion actions in Google Ads: phone calls from ads (>60s),
  call-tracking calls, form submits, booking clicks
- [ ] CallRail dynamic number pool on LPs + website; recordings ON
  (announce recording per state law; never put PHI in ad platforms)
- [ ] Test everything with a real call and a real form fill — watch the
  conversion register before launch
- [ ] **Auto-apply recommendations: OFF** (Google Ads → Settings →
  Recommendations). Google's defaults quietly rewrite beginner accounts.
- [ ] Baseline the practice: current answer rate, current new patients/mo
  (so results have a before/after)
- [ ] LSA application submitted (clock starts on verification)

## 4. Campaign structure that works (copy this exactly)

One Search campaign per intent tier, each with its own budget lever:

1. **Emergency** — "emergency dentist," "tooth pain," "same day dentist."
   Highest intent, highest CPC ($8–20+), call-focused ads, 24/7 if the AI
   front desk is live, else business hours + buffer.
2. **General / near-me** — "dentist near me," "dentist [city]." The volume
   backbone. New-patient-special offer on the LP.
3. **Procedure** (only with a dedicated LP each) — implants, Invisalign,
   veneers. Implants clicks are the priciest; run only when budget ≥ $3k/mo
   or a specific case-type push is requested.
4. **Brand** — the practice's own name. Pennies, defensive, always on.

Settings that matter:

- **Match types:** phrase + exact ONLY while learning. Broad match with
  smart bidding is a real strategy later — with 30+ conversions of data,
  not on day one.
- **Negatives from day one:** free, cheap, jobs, salary, school, training,
  how to, DIY, denture repair kit, medicaid (if not accepted), other cities.
  Then live by the **search terms report** — it IS the optimization job.
- **Location:** radius ≈ 8–15 minute drive time (2–4 mi urban, 5–10 mi
  suburban). Setting: **"Presence"** — not the default
  "presence or interest," which wastes budget on people far away.
- **Bidding:** start Maximize Clicks with a CPC ceiling → switch to
  Maximize Conversions / target CPA once ~30 conversions accumulate.
  Smart bidding before data = flailing.
- **Landing pages:** NEVER the homepage. Procedure-specific GHL page:
  click-to-call sticky on mobile, the offer above the fold, proof, short
  form, booking link. Mobile is ~70%+ of dental clicks.

## 5. Budgets — what to tell a client (2026 verified ranges)

- Dental CPCs: **$3–15 typical; $8–20+ emergency/implants**; industry
  average ≈ **$8**. Cost per lead benchmark ≈ **$73–84**; cost per *booked
  patient* $150–300 (the number our whole site is built on).
- **Minimum viable Search budget: ~$1,500–2,500/mo** ad spend for general
  dentistry in a normal metro (~200–400 clicks — enough to learn).
  **$3,000–5,000/mo** if implants/cosmetic push. Below ~$1,000/mo in a
  competitive metro: be honest — run **LSA-only + brand** and park the rest.
- **Meta: $750–1,500/mo** starter, only with an offer + speed-to-lead.
- Expectation math for the client (conservative, published numbers):
  $2,000 spend ÷ $150–300 per booked patient ≈ **7–13 new patients/mo**, each
  worth $5,000+ lifetime. Set THIS expectation, in writing, with a 90-day
  window. Under-promise; the renewal is won at month 3, not week 1.

## 6. The weekly operating loop (your actual job, ~2–3 hrs/client/wk)

**Daily (15 min):** search terms report → add negatives; skim call
recordings — were they patients? did the desk book them? (Every unanswered
recorded call = ammo for the Core-tier upsell.)

**Weekly:** shift budget toward converting campaigns/keywords; pause
keywords that spent ~2–3× target CPA with zero conversions; one RSA copy
test per campaign; check LSA lead quality (dispute junk leads — LSA refunds
invalid ones).

**Monthly report (one page, matches our brand):** spend, booked patients,
cost per booked patient, call recordings worth hearing, next month's plan.
Show the ugly weeks too — it's literally our positioning.

## 7. Meta in one paragraph

Meta is demand *creation* — people aren't searching, they're scrolling. It
works for dental only as: (a) a concrete offer (whitening special, implant
consult, new-patient bundle) via Instant Forms or a fast LP, with GHL
texting the lead within 60 seconds; (b) retargeting site visitors at
$5–10/day always-on; (c) awareness fed by the practice's real footage once
shoots happen. Expect cheaper "leads" but lower intent than search — the
speed-to-lead automation is what makes Meta leads bookable. Health-ads
rules apply: no before/afters that violate platform policy, no targeting on
health conditions, no PHI in custom audiences.

## 8. Gotchas that burn every beginner (memorize these)

1. Auto-apply recommendations ON by default → silently adds broad match and
   raises budgets. Turn OFF first login.
2. "Presence or interest" location default → ads show to people researching
   your city from anywhere. Set "Presence."
3. Smart campaigns (the default flow for new accounts) → always switch to
   Expert mode before building.
4. Performance Max too early → cannibalizes brand searches and hides search
   terms. Revisit only after Search is stable.
5. Display Network box checked on Search campaigns → uncheck. Junk clicks.
6. Calling a "lead" a lead → count >60-second calls and forms, and reconcile
   against actually-booked patients monthly. Our credibility = this number.
7. Billing thresholds → Google bills mid-month at thresholds; warn the
   client so the first invoice isn't a surprise.
8. Healthcare policy → no retargeting off health conditions, careful claims
   ("painless," guarantees), have the client's ad accounts verified early.

## 9. Fastest learning path (this week)

1. **Google Skillshop "Google Search Ads" certification** — free, ~1 day,
   covers the vocabulary and the exam forces the fundamentals.
2. Build a **draft account in your own Google Ads login** tonight (don't
   fund it): full campaign structure from Section 4 for a fictional
   practice. The builder UI teaches faster than any course.
3. **First real client: we build it together.** Open a Claude Code session
   and I'll walk every screen — campaign settings, keyword lists, RSA copy,
   negatives, GTM tags, CallRail config. I draft, you click, we verify the
   conversion fires. Same for the Meta campaign. Treat me as the senior
   media buyer looking over your shoulder.
4. Subscribe to the search terms report habit before you subscribe to any
   guru. The report is the education.

## 10. First-client insurance policy

Whatever they pay: over-track, over-record, over-communicate. Weekly
2-minute reports beat monthly decks. If their front desk misses calls,
show recordings, sell Core (or include it) — recovered calls will beat the
ads' contribution in month one, that's a win we can publish later (with
permission), and it makes the ads look better because tracked calls
actually get answered. The first two clients are case studies being
purchased at a discount — deliver like it.

## Sources (verified July 2026)

- [WordStream 2026 Google Ads benchmarks](https://www.wordstream.com/blog/2026-google-ads-benchmarks)
- [ROA Marketing — dental CPC 2026](https://roa-marketing.com/blog/dentist-google-ads-cost-per-click-2026/)
- [KeyGrow — Google Ads cost for dentists 2026](https://keygrow.co/blog/google-ads-cost-for-dentists)
- [Dentx — Google Ads for dentists 2026](https://dentx.ca/blog/google-ads-for-dentists/)
- [Dentplicity — dental LSA guide 2026](https://dentplicity.com/blog/dental-local-service-ads-guide-2026)
- [PeerToPeer — LSA setup guide 2026](https://peertopeermarketing.co/google-local-services-ads/)
