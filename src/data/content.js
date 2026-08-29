// Central content store. Edit here rather than hunting through pages —
// most copy across the site pulls from this file.

// Service catalog, grouped for the nav mega-menu, /services index, and footer.
// Detail-page content (features, FAQs, inclusions) lives in serviceDetails.js,
// keyed by slug. Adding a service here + a detail entry there is all it takes —
// routes, sitemap, and JSON-LD derive from this list automatically.
export const SERVICE_CATEGORIES = [
  {
    slug: 'growth',
    name: 'Growth & Acquisition',
    tagline: 'Fill the schedule with the right patients.',
    items: [
      {
        slug: 'patient-acquisition',
        name: 'Google & Meta Ads',
        short: 'Search and social, managed to booked patients — not clicks.',
        icon: '◎',
      },
      {
        slug: 'dental-seo',
        name: 'Dental SEO',
        short: 'Own your market on Google — and in the AI answers patients ask now.',
        icon: '◈',
      },
      {
        slug: 'lead-generation',
        name: 'Lead Generation',
        short: 'High-intent funnels for implants, Invisalign, and cosmetic cases.',
        icon: '◉',
      },
    ],
  },
  {
    slug: 'ai-automation',
    name: 'AI & Automation',
    tagline: 'A practice that answers, books, and follows up by itself.',
    items: [
      {
        slug: 'ai-front-desk',
        name: 'AI Front Desk',
        short: 'Answers, books, and recovers every missed call, around the clock.',
        icon: '☏',
      },
      {
        slug: 'ai-chatbot',
        name: 'AI Website Chat',
        short: 'A concierge on your site that turns midnight browsers into booked patients.',
        icon: '◍',
      },
      {
        slug: 'ai-automation',
        name: 'Automation Flows',
        short: 'Scheduling, reminders, and no-show recovery your team never touches.',
        icon: '⟐',
      },
      {
        slug: 'patient-reactivation',
        name: 'Patient Reactivation',
        short: 'Recall campaigns that quietly refill the chairs you already paid for.',
        icon: '↻',
      },
    ],
  },
  {
    slug: 'creative',
    name: 'Creative & Content',
    tagline: 'A brand patients recognize before they ever call.',
    items: [
      {
        slug: 'practice-media',
        name: 'Practice Media',
        short: 'A crew in your office. Photography and film worthy of your chair.',
        icon: '◧',
      },
      {
        slug: 'video-content',
        name: 'Video Content Engine',
        short: 'A month of edited, scheduled, captioned video from one shoot day.',
        icon: '▶',
      },
      {
        slug: 'social-content',
        name: 'Social Media Management',
        short: 'Educational content that makes you the authority in your market.',
        icon: '▲',
      },
      {
        slug: 'brand-design',
        name: 'Brand & Graphic Design',
        short: 'Identity, collateral, and signage that match the quality of your work.',
        icon: '✦',
      },
    ],
  },
  {
    slug: 'web-reputation',
    name: 'Web & Reputation',
    tagline: 'The digital front door — fast, findable, five-starred.',
    items: [
      {
        slug: 'website',
        name: 'Website Design',
        short: 'Fast, immaculate, and built to turn a visit into an appointment.',
        icon: '⬡',
      },
      {
        slug: 'reputation-management',
        name: 'Reputation Management',
        short: 'More five-star reviews, handled responses, and a rating that sells.',
        icon: '★',
      },
      {
        slug: 'email-sms-marketing',
        name: 'Email & SMS Marketing',
        short: 'The follow-up channel that turns your patient list into production.',
        icon: '✉',
      },
    ],
  },
]

// Flat list derived from the categories — keeps every existing consumer
// (routes, sitemap, JSON-LD, ticker) working unchanged.
export const SERVICES = SERVICE_CATEGORIES.flatMap((c) =>
  c.items.map((item) => ({ ...item, category: c.slug, categoryName: c.name }))
)

export const CREDENTIALS = [
  '15+ yrs enterprise IT',
  'MBA',
  'PMP',
  'ITIL',
  'Scrum Master',
  'HIPAA / BAA in place',
]

export const TEAM_ROLES = [
  {
    name: 'Your strategist',
    desc: 'One named person who owns your account, knows your market and your numbers, and reports to you directly. Not a queue, not a portal.',
  },
  {
    name: 'Media buying',
    desc: 'Builds and runs your campaigns. Optimizes against booked appointments, and kills what isn’t working before you ask.',
  },
  {
    name: 'Production',
    desc: 'The crew that shows up at your office. Photography, video, and the edit — footage of your actual practice.',
  },
  {
    name: 'Systems & integration',
    desc: 'Wires the AI front desk into your practice software, sets up call tracking, and builds the dashboard that tells you what each patient cost.',
  },
]

export const APPROACH_PILLARS = [
  {
    numeral: '01',
    tag: 'One number',
    title: 'We report cost per booked patient. Nothing else.',
    body: 'Impressions, reach, engagement — none of it pays for a chair. You get one dashboard: what you spent, how many patients booked, what each cost. If it moves the wrong way, we say so before you ask.',
    mockup: 'dashboard',
  },
  {
    numeral: '02',
    tag: 'The leak nobody fixes',
    title: 'Most practices lose patients before the marketing even runs.',
    body: 'The average practice misses about one in five new-patient calls, and 78% who hit voicemail never leave a message. Our AI front desk answers every call, books into your software, and texts back anyone who slips through.',
    mockup: 'transcript',
  },
  {
    numeral: '03',
    tag: 'Real footage',
    title: 'We shoot in your office. No stock photography.',
    body: 'Patients choose a dentist by looking at one. We send a crew, shoot your team and space properly, and cut it into a quarter’s worth of ads and social — so your marketing looks like your practice.',
    mockup: 'viewfinder',
  },
  {
    numeral: '04',
    tag: 'One point of contact',
    title: 'You get a strategist, not a ticket queue.',
    body: 'One person who knows your market, your numbers, and your name. They answer the phone. Everything else runs behind them.',
    mockup: 'videocall',
  },
]

// Sourced from a July 2026 review of published dental-marketing-agency
// pricing pages and industry roundups (Wonderist, LassoMD, Harris & Ward,
// Golden Proportions, Geek Dental, Zio, GrowDent, Implant Prospects, and
// DesignRush's agency directory). Figures below reflect the conservative
// end of what's publicly quoted; treat as directional, re-verify before
// publishing a hard number as a guarantee.
export const MARKET_BENCHMARKS = {
  cpaLow: 150,
  cpaHigh: 300,
  cpaSeoLow: 50,
  cpaSeoHigh: 150,
  ltvFloor: 5000,
  minHealthyRatio: '5:1',
  year1MultipleLow: 2,
  year1MultipleHigh: 3,
  lifetimeMultiple: '20×+',
  retainerLow: 1500,
  retainerTypicalLow: 3000,
  retainerTypicalHigh: 6000,
  missRate: 0.2,
  noCallbackRate: 0.78,
  bookRate: 0.7,
}

export const FAQS = [
  {
    q: 'Who do you work best with?',
    a: 'Established dental and medical practices with a team and patient base in place. If you’re doing meaningful revenue and have open chair time, we can move quickly. We’re not the right fit for a brand-new practice looking for a cheap logo.',
  },
  {
    q: 'Do I have to buy everything you offer?',
    a: 'No — fourteen systems doesn’t mean fourteen line items on your invoice. We’ll tell you honestly where the leak is and start there. Running ads into a phone nobody answers wastes your money and our reputation, so we usually fix the front desk before spending a dollar on media.',
  },
  {
    q: 'Is Dr. Heavenly affiliated with the agency?',
    a: 'No. Smiles by Dr. Heavenly is a client engagement — we designed and built SmilesByDrHeavenly.com, the work went well, and she’s allowed us to showcase it as our featured case study. Your day-to-day here is run by a dedicated strategist.',
  },
  {
    q: 'What returns should I expect?',
    a: 'At the conservative end of published benchmarks: $150–$300 to acquire a new patient, roughly 2–3× back in year one, and 20×+ over that patient’s lifetime. Anyone promising dramatically better on a first call is guessing.',
  },
  {
    q: 'Is the AI front desk replacing my staff?',
    a: 'No. It covers what your team can’t: after hours, lunch, and the third call ringing while they’re chairside. It’s HIPAA compliant and we sign a BAA before it touches a single record.',
  },
  {
    q: 'Do I have to sign a long-term contract?',
    a: 'No. Month-to-month across the board. In 2026 a 12-month lock-in is the single most common complaint practices have about their last agency — we’d rather earn the renewal every month than force it.',
  },
  {
    q: 'If I ever leave, who owns the website, the domain, and the data?',
    a: 'You do. Your domain sits in an account you control, your ad accounts are yours, and your practice data and call recordings export on request. Nothing about your growth is hostage to staying our client.',
  },
]

export const SITE = {
  name: 'My Million Dollar Practice',
  domain: 'mymilliondollarpractice.com',
  tagline: 'Growth built for dentists. Measured in booked patients.',
}
