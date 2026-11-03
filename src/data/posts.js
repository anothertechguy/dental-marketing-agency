// Blog content source. One object per post; `body` is an array of typed blocks
// rendered by components/PostBody.jsx (keeps content data-driven and
// prerender-friendly, matching the data/content.js philosophy). To publish a
// post, add an entry here — routes, sitemap, and JSON-LD pick it up
// automatically via data/seo.js and the prerender. Newest first.
//
// Block types: { type: 'p', text } · { type: 'h2', text } ·
//   { type: 'ul', items: [] } · { type: 'quote', text }
//
// Keep claims honest and sourced to published benchmarks — never present
// invented or client-specific results here (see the launch notes in README).

export const POSTS = [
  {
    slug: 'year-end-benefits-rush',
    title: 'The year-end benefits rush: dentistry’s best marketing season',
    description:
      'Most dental insurance maximums expire December 31 and don’t roll over. The practices that remind patients now fill December; the ones that don’t donate that production to whoever did.',
    date: '2026-11-03',
    author: 'My Million Dollar Practice',
    readMin: 5,
    tags: ['Seasonal', 'Patient reactivation'],
    body: [
      { type: 'p', text: 'Every January, practices look at December’s schedule and wonder where the patients went. The honest answer: their benefits expired quietly, nobody reminded them, and the insurance money they’d already paid for went back to the carrier. The last eight weeks of the year are the closest thing dentistry has to a built-in marketing season — and most practices let it pass in silence.' },
      { type: 'h2', text: 'Why December is different' },
      { type: 'p', text: 'Most dental plans run on a calendar year: annual maximums — commonly in the $1,000–$2,000 range — reset on December 31, and whatever a patient didn’t use is simply gone. FSA dollars behave the same way. That gives a patient with an unfinished treatment plan a real, honest deadline: the crown costs them hundreds less in November than it will in January, because this year’s benefits are still on the table.' },
      { type: 'quote', text: 'A benefits reminder isn’t a promotion. It’s telling patients about money that’s already theirs — before it disappears.' },
      { type: 'h2', text: 'Who to contact, in order' },
      { type: 'ul', items: [
        'Patients with diagnosed, unscheduled treatment — the crown or filling that never got booked. Highest value, easiest conversation.',
        'Patients with remaining benefits and no visit since spring — a hygiene recall with a deadline attached.',
        'Families who haven’t scheduled the kids — one text can fill three chairs.',
        'FSA holders — their deadline is even harder than the insurance one.',
      ] },
      { type: 'h2', text: 'How to run it without the front desk drowning' },
      { type: 'p', text: 'This is exactly what automated reactivation is for: segment the list from your practice software, lead with short personal texts — which get read at rates email never will — follow with email, and reserve the phone for high-value unfinished treatment. Each message carries a direct booking link, so a “yes” becomes an appointment without a phone call. Start in early November; by mid-December you’re booking January.' },
      { type: 'p', text: 'One warning from the other side of this: don’t run the campaign if the schedule can’t absorb it. An end-of-year rush into a fully-booked December just creates frustrated patients. Check capacity first, then open the tap to match.' },
    ],
  },
  {
    slug: 'your-next-patient-will-ask-an-ai-first',
    title: 'Your next patient will ask an AI before they ask Google',
    description:
      'Patients increasingly ask ChatGPT and Google’s AI Overviews to recommend a dentist. Here’s what actually makes a practice show up in those answers — and why it shouldn’t cost you a separate retainer.',
    date: '2026-11-03',
    author: 'My Million Dollar Practice',
    readMin: 5,
    tags: ['AI search', 'SEO'],
    body: [
      { type: 'p', text: 'A growing share of patients never see a traditional search results page. They ask ChatGPT or Perplexity “who’s a good dentist near me for implants,” or they type the question into Google and read the AI Overview at the top — and the handful of practices named in that answer win before anyone scrolls. In 2026 the marketing industry gave this a name — answer-engine optimization — and started selling it hard.' },
      { type: 'h2', text: 'What actually gets a practice cited' },
      { type: 'p', text: 'There’s no secret handshake with the AI engines. They pull from the same signals that good local SEO has always built — they just weight structure and consistency more heavily. In practice, being citable comes down to a short list:' },
      { type: 'ul', items: [
        'Clean structured data (schema markup) that tells machines exactly who you are, where you are, and what you do.',
        'A complete, active Google Business Profile with steady review volume — the single strongest local signal.',
        'Procedure pages that answer real questions in plain language, because answer engines quote pages that read like answers.',
        'Consistent name, address, and phone details everywhere your practice appears.',
      ] },
      { type: 'quote', text: 'AI search visibility isn’t a new service. It’s what good SEO looks like now.' },
      { type: 'h2', text: 'The retainer trap to watch for' },
      { type: 'p', text: 'Agencies have started selling “AEO” as its own line item — published retainers run roughly $1,500 to $8,000 a month on top of regular SEO. Here’s our honest take: for a local dental practice, that’s mostly a repackaging. The work that earns AI citations is the same schema, profile, review, and content work a serious SEO program already does. Ask any agency pitching a separate AI-search retainer what, specifically, is in it that their SEO scope doesn’t already cover — and watch the answer carefully.' },
      { type: 'p', text: 'We build answer-engine structure into every website and SEO engagement by default, because where patients look next shouldn’t cost extra. If your practice doesn’t show up when you ask ChatGPT about dentists in your town, that’s a fixable problem — and fixing it starts with the unglamorous fundamentals above.' },
    ],
  },
  {
    slug: 'what-a-new-dental-patient-costs-2026',
    title: 'What a new dental patient actually costs in 2026',
    description:
      'A plain-English look at cost per new patient, lifetime value, and the one ratio that tells you whether your marketing is actually paying for itself.',
    date: '2026-06-24',
    author: 'My Million Dollar Practice',
    readMin: 6,
    tags: ['Benchmarks', 'Patient acquisition'],
    body: [
      { type: 'p', text: 'Ask ten dentists what a new patient costs and you’ll get ten answers — most of them a guess. The number matters, because it’s the difference between marketing that compounds and marketing that quietly drains the practice. Here’s how the math actually works in 2026.' },
      { type: 'h2', text: 'Cost per new patient: the honest range' },
      { type: 'p', text: 'For general dentistry, a well-run Google Ads program lands most practices somewhere around $150–$300 per new patient. Mature local SEO — the organic side that takes months to build — brings the blended number down toward $50–$150 over time. High-value procedures like implants and full-arch, and competitive metros, run higher. Anyone quoting you a single national number without asking about your market is selling, not measuring.' },
      { type: 'h2', text: 'Lifetime value is the number that changes the decision' },
      { type: 'p', text: 'A new patient isn’t worth their first cleaning — they’re worth every visit, every family member, and every case they accept over the years they stay. Conservative models put a retained patient’s lifetime value at $5,000 and up; many practices are well above that once you account for restorative and cosmetic work. When you compare acquisition cost to lifetime value instead of to the first appointment, paid marketing stops looking expensive.' },
      { type: 'h2', text: 'The one ratio to judge everything by' },
      { type: 'p', text: 'The ratio that matters is lifetime value to acquisition cost. A healthy practice wants to see at least 5:1. Below that, growth stops paying for itself and you’re essentially buying revenue at a loss. Above it, every dollar of ad spend is an investment with a known return.' },
      { type: 'quote', text: 'The smart number to judge any agency on isn’t retainer size. It’s cost per accepted case.' },
      { type: 'h2', text: 'What this means for your budget' },
      { type: 'p', text: 'A new patient typically returns roughly 2–3× their acquisition cost in the first year alone, and 20×+ across their lifetime. That’s the frame to hold any marketing spend against: not “what does this cost per month,” but “what did each patient cost, and what are they worth.” If your current agency can’t tell you cost per booked patient, they can’t answer the only question that matters.' },
      { type: 'ul', items: [
        'Expect $150–$300 per new patient from paid search for general dentistry; lower as SEO matures.',
        'Model lifetime value conservatively — $5,000+ — and compare against it, not the first visit.',
        'Demand at least a 5:1 lifetime-value-to-acquisition-cost ratio.',
        'Insist on cost-per-booked-patient reporting, not clicks and impressions.',
      ] },
    ],
  },
  {
    slug: 'the-missed-call-leak',
    title: 'The leak most practices never fix: missed new-patient calls',
    description:
      'Before you spend another dollar on ads, look at what happens when a new patient calls. Most practices are losing patients they already paid to generate.',
    date: '2026-05-30',
    author: 'My Million Dollar Practice',
    readMin: 5,
    tags: ['Front desk', 'Operations'],
    body: [
      { type: 'p', text: 'Here’s an uncomfortable truth: for most practices, the biggest marketing problem isn’t generating new-patient calls. It’s answering them. You can run the best campaign in your market, but if the phone rings out during lunch, or while your front desk is chairside with a patient, that new patient dials the practice down the street. They rarely call twice.' },
      { type: 'h2', text: 'How big is the leak?' },
      { type: 'p', text: 'Studies of dental phone traffic consistently find practices miss somewhere between one in five and one in three inbound calls during normal business hours — some locations far more. And the callers who hit voicemail overwhelmingly don’t leave a message; the large majority simply never call back. Every one of those was a patient your marketing already paid to produce.' },
      { type: 'quote', text: 'Running ads into a phone nobody answers wastes your money and the agency’s reputation. Fix the front desk first.' },
      { type: 'h2', text: 'Why more staff isn’t the whole answer' },
      { type: 'p', text: 'The misses don’t happen because your team is bad at their job. They happen in the gaps no human can cover: the third call ringing while two are already in progress, the lunch hour, the evening after you close, the Saturday a prospective patient finally has time to make the call. Those gaps are structural.' },
      { type: 'h2', text: 'What actually closes the gap' },
      { type: 'p', text: 'Two systems, working together. First, missed-call text-back: the instant a call goes unanswered, an automatic text turns a dead voicemail into a live conversation — and SMS gets read far more reliably than email ever will. Second, an AI front desk that answers around the clock, understands dental terminology, and books directly into your practice software. It doesn’t replace your team; it covers the hours and the overflow they can’t.' },
      { type: 'ul', items: [
        'Audit your real answer rate before spending more on ads — most practices are surprised.',
        'Add missed-call text-back so no unanswered call goes to a silent voicemail.',
        'Use an AI front desk for after-hours, lunch, and overflow — not to replace staff.',
        'Measure recovered appointments, not just calls handled.',
      ] },
    ],
  },
  {
    slug: 'who-owns-your-website-domain-ad-accounts',
    title: 'Before you sign: who owns your website, domain, and ad accounts?',
    description:
      'The most expensive clause in a dental marketing contract is often the one nobody reads — the one that decides what you keep if you ever leave.',
    date: '2026-05-08',
    author: 'My Million Dollar Practice',
    readMin: 5,
    tags: ['Contracts', 'Ownership'],
    body: [
      { type: 'p', text: 'The single most common regret dentists voice about a former marketing agency isn’t the price or even the results. It’s discovering — usually while trying to leave — that they don’t actually own the things they paid for. The website, the domain, the Google Ads account with years of history, the analytics. All of it built inside accounts the agency controls.' },
      { type: 'h2', text: 'How the trap is built' },
      { type: 'p', text: 'Many full-service agencies host your website on their own platform, register or hold your domain, and run ads through their own accounts. It’s framed as convenience. In practice it means you’re renting, not owning — and the moment you want to switch, you’re starting over from zero. The campaign history that makes ads efficient, the domain authority the site built, the reviews and profile connections: none of it necessarily comes with you.' },
      { type: 'quote', text: 'Nothing about your growth should be hostage to staying someone’s client.' },
      { type: 'h2', text: 'The questions to ask before you sign' },
      { type: 'p', text: 'You don’t need to be a lawyer to protect yourself here. You need to ask four direct questions and get them answered in writing.' },
      { type: 'ul', items: [
        'Is the domain registered in an account I control, under my name — not the agency’s?',
        'Are the Google Ads and Meta accounts created under my business, so the history stays with me?',
        'If I leave, do the website, the patient data, and the call recordings export to me on request?',
        'Is there a long-term contract or auto-renewal window I have to cancel inside of?',
      ] },
      { type: 'h2', text: 'Why we do it the other way' },
      { type: 'p', text: 'We build everything in accounts you own, work month-to-month, and hand over data on request — because we’d rather earn the renewal every month than lock you into a year. It’s also just better for you: assets you own keep compounding whether or not we’re the ones managing them. That’s the point.' },
    ],
  },
]

export const getPost = (slug) => POSTS.find((p) => p.slug === slug)

export const formatPostDate = (iso) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
