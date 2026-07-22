# Operations Playbook — Vendors, Tooling, Unit Economics

_Compiled July 2026. Internal only. Companion to `positioning-brief.md`._
_Prices re-verified against published vendor pages at compile time; re-check
before signing anything annual._

## The backbone: GoHighLevel (white-label everything hub)

One platform covers a huge share of what we sell — CRM, missed-call text-back,
SMS/email campaigns, funnels/landing pages, booking calendars, reputation
management, call tracking, client dashboards — all white-labeled as ours.

| Plan | Cost | What it unlocks |
|---|---|---|
| Agency Unlimited | **$297/mo flat** | Unlimited client sub-accounts, white-label desktop |
| SaaS Pro (later) | $497/mo | Auto-billing clients, Twilio/Mailgun rebilling markup, branded mobile app |

Start on **$297 Agency Unlimited**. Move to SaaS Pro when client count makes
rebilling worth it (~8–10 accounts). This one subscription is the delivery
engine for: automation flows, reactivation, email/SMS, lead-gen funnels,
reputation management, and the client reporting dashboard. Twilio/Mailgun
usage bills per-use on top (budget ~$10–30/client/mo at dental volumes).

**Learning path:** GHL is learnable in a weekend of focused setup + their
official onboarding; Claude Code can write every automation, funnel copy, and
snapshot config alongside you step by step. Build ONE "dental practice
snapshot" (pipelines, reactivation sequences, review flows, missed-call
text-back) once — then every new practice is a clone + customize, which is how
you survive a marketing-driven influx.

## AI voice receptionist (the Core-tier engine)

White-label voice AI platforms, 2026 pricing:

| Platform | Model | All-in cost | Notes |
|---|---|---|---|
| **Retell AI** | Pay-as-you-go | ~$0.13–0.31/min | HIPAA on standard plans, no platform fee; partial white-label (API + our portal) |
| Synthflow | PAYG + white-label add-on | ~$0.15–0.24/min + **$2,000/mo** for white-label | Skip until scale — the add-on only pays at 15+ voice clients |
| VoiceAIWrapper-class | Flat platform fee | from ~$29/mo + provider mins | Cheap white-label wrapper layer over Retell/Vapi |

**Recommendation:** Retell (HIPAA matters in our pitch) behind a thin wrapper,
or GHL's native Voice AI as the starter. A dental practice's AI-handled
minutes run roughly 500–1,000/mo → **~$75–200/mo per practice at all-in
per-minute rates**. We charge $1,500 for the tier it anchors. Sign the BAA
with whichever vendor lands (our site promises it — this is non-negotiable
in vendor selection).

**Learning path:** this is configuration, not engineering — scripts, calendar
integration, handoff rules. Claude Code can draft every script and walk the
PMS/calendar integration. Pilot the first build with a consenting early
client (or a demo line) before selling it broadly.

## Content & video stack

| Tool | Cost | Role |
|---|---|---|
| CapCut Pro or Descript | ~$10–30/mo | Edit shorts; Descript = edit-by-transcript, easiest solo workflow |
| ElevenLabs | ~$5–99/mo (Creator $22 fine) | Voiceover for explainer/social cuts |
| OpusClip-class clipper | ~$15–30/mo | One long video → many captioned shorts |
| Canva Pro | ~$15/mo | Templates, graphics, brand kit |
| Later/GHL Social Planner | $0 (in GHL) | Scheduling — GHL's planner is included |

**Whole content stack: ~$75–150/mo total** — not per client. Your instinct on
paying for good tooling is right, and it's cheap at these prices.
**Rule from the brand:** AI is for the edit (captions, cuts, voiceover on
b-roll) — never synthetic "AI doctor" avatars; the site explicitly promises
real footage, and the video-content service page says exactly this.

## On-site production (the Elevate-tier cost center)

2026 market day rates: solo commercial photographer **$1,500–3,000/day**
(metro-dependent, NYC/LA +30–60%); solo videographer **$600–1,200/day**; a
photo+video duo lands **~$2,000–3,500/day** in most metros.

Semi-annual shoot per client ≈ **$4,000–7,000/yr = $330–580/mo amortized** —
plus travel (site copy already says travel bills separately — keep that).
This is the number that made the old $3,500 Elevate price too thin. Fixed by
repricing (below). Build a 2–3 person freelancer bench per metro; brief them
with the shot list template so output is consistent without you on site.

## Unit economics per tier (after repricing)

| | Core **$1,500** | Scale **$2,500** | Elevate **$5,000** |
|---|---|---|---|
| GHL amortized | ~$30–100 | ~$30–100 | ~$30–100 |
| Voice AI minutes | ~$75–200 | ~$75–200 | ~$75–200 |
| Twilio/Mailgun usage | ~$10–30 | ~$20–50 | ~$20–50 |
| Content tooling (shared) | — | ~$10–20 | ~$10–20 |
| Production amortized | — | — | ~$330–580 + travel billed |
| **Hard COGS** | **~$115–330** | **~$135–370** | **~$465–950** |
| **Gross margin** | **~78–92%** | **~85–95%** | **~81–91%** |

Labor (yours, then hires) comes out of gross. Ad spend always bills direct to
client accounts (already stated on the site). These margins are healthy at
every tier **after moving Elevate to $5,000** — at $3,500 the incremental
$1,000 over Scale barely covered the shoots.

Market check: serious multi-channel dental retainers run $3,000–6,000 and
full-service runs $6,000–10,000+ (see positioning brief), so $5,000 Elevate
still undercuts the full-service band while funding real production.

## Delivery model per service (who actually does the work)

- **Self-serve via GHL + Claude Code walkthrough:** automation flows,
  reactivation, email/SMS, funnels, reputation, missed-call text-back,
  reporting. Learn once, snapshot, clone.
- **White-label vendor:** AI voice receptionist (Retell-class), potentially
  white-label SEO fulfillment later if SEO volume outgrows you.
- **Freelancer bench:** photographers/videographers per metro; later a
  media buyer when ad accounts exceed ~8–10.
- **You + Claude Code, learning as you go:** Google/Meta ads (start with the
  first consenting client's account, modest budgets, honest reporting),
  dental SEO (the site's own prerender/schema work is literally the
  playbook), website builds (this codebase is the template).

## Influx plan (when her audience hits)

1. **Don't sell all 14 systems on day one.** Sell Core first — highest
   margin, most automatable, fastest visible win (recovered calls), and it
   matches the "fix the front desk before ads" pitch already in the FAQ.
2. Cap onboarding at ~5 new practices/mo initially; waitlist the rest —
   scarcity is honest ("limited number of practices" is already the hero
   eyebrow) and protects delivery quality.
3. Every client starts from the GHL dental snapshot → hours, not days.
4. Hire order as revenue allows: media buyer → editor → account strategist.

## Monthly fixed tooling budget (pre-clients)

GHL $297 + Retell usage (~$50 floor) + content stack ~$100 + misc ~$50
≈ **~$500/mo fixed** before any client revenue. First Core client covers it 3×.

## Sources

- [GHL pricing guides](https://netpartners.marketing/gohighlevel-agency-pricing-guide/) · [SaaS mode](https://ghlcrm.me/gohighlevel-saas-pricing/)
- [Synthflow pricing](https://zeeg.me/en/blog/post/synthflow-ai-pricing) · [Retell pricing/review](https://www.retellai.com/blog/synhtflow-ai-review) · [white-label voice platforms](https://www.leadlock.ai/blog/best-white-label-ai-voice-agent-platforms-for-agencies/) · [wrapper economics](https://voiceaiwrapper.com/compare/synthflow-alternative)
- [Photographer rates 2026](https://larsmillermedia.com/commercial-photography-rates/) · [videographer rates](https://ruahcreativehouse.org/blog/freelance-videographer-rates/)
