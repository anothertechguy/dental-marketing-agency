// Detail-page content for every service, keyed by slug. Rendered by
// pages/services/ServicePage.jsx through ServicePageLayout. The catalog
// (names, categories, one-liners) lives in content.js — this file holds the
// long-form copy. Keep claims honest: published benchmarks only, no invented
// client results (see README launch notes).

export const SERVICE_DETAILS = {
  /* ── Growth & Acquisition ─────────────────────────────────────────── */

  'patient-acquisition': {
    title: 'Google & Meta ads, managed to booked chairs — not clicks.',
    subhead:
      "Search and social advertising built for dentistry, reported against one number: cost per booked patient. If a campaign isn't producing that, we kill it before you have to ask.",
    metaDescription:
      'Dental Google Ads and social advertising managed to cost-per-booked-patient, not clicks or impressions. Closed-loop tracking from ad to appointment.',
    problem:
      "Most dental ad accounts are optimized for the metric that's easiest to report, not the one that pays the bills. Impressions and click-through rate feel like progress. They don't fill a chair.",
    features: [
      {
        title: 'Built around dental economics, not generic local ads',
        body: 'General dentistry, implants, Invisalign, and cosmetic cases all have different keyword costs and patient psychology. We build campaigns around case value — a $30 hygiene click and a $200 implant click are not the same investment, and we don’t treat them like they are.',
      },
      {
        title: 'Closed-loop tracking from click to booked appointment',
        body: 'Call tracking and appointment-level attribution mean we can see which ad, which keyword, and which day actually produced a patient in the chair — not just a form fill. Most agencies stop measuring at the lead. We stop measuring at the appointment.',
      },
      {
        title: 'Google and Meta, run in-house',
        body: 'No offshore account management, no black-box "growth hacking." Your strategist builds and adjusts your campaigns directly, and can tell you exactly why a number moved.',
      },
      {
        title: 'HIPAA-aware from day one',
        body: 'Healthcare ad platforms have real restrictions around health claims, before/after imagery, and retargeting with patient data. We build inside those rules from the start, not as a fix after an ad gets rejected.',
      },
    ],
    included: [
      'Google Ads (Search + Local Services Ads eligibility review)',
      'Meta (Facebook/Instagram) ads',
      'Call tracking with recorded, attributable calls',
      'Landing pages built to convert, not just inform',
      'Monthly cost-per-booked-patient reporting',
      'Procedure-level campaign structure (implants, Invisalign, cosmetic, general)',
      'Negative keyword and budget hygiene, reviewed monthly',
      'No long-term contract — month to month',
    ],
    faqs: [
      {
        q: 'What does a new patient actually cost?',
        a: 'Published 2026 benchmarks put a well-run Google Ads program at $150–$300 per new patient for general dentistry, with mature local SEO bringing that toward $50–$150 over time. Competitive metros and high-value procedures like implants run higher — we’ll show you real numbers for your market in the audit.',
      },
      {
        q: 'Do you require a minimum ad budget?',
        a: 'We’ll tell you the minimum spend needed to get a statistically meaningful read in your market — usually a few thousand dollars a month in ad spend, separate from our management fee. Below that, we’ll say so rather than take the budget anyway.',
      },
      {
        q: 'Who owns the ad accounts?',
        a: 'You do. Google Ads and Meta accounts are created under your business, not ours. If you ever leave, the accounts, the history, and the data leave with you.',
      },
    ],
    siblingSlugs: ['dental-seo', 'lead-generation'],
  },

  'dental-seo': {
    title: 'Own your market on Google — and in the AI answers.',
    subhead:
      'Local SEO that puts your practice at the top of the map pack, plus the structured content that gets you cited when a patient asks ChatGPT or Google’s AI who the best dentist in town is.',
    metaDescription:
      'Dental SEO and local search optimization: Google Business Profile, map pack rankings, procedure pages, and AI-search (GEO) visibility for dental practices.',
    problem:
      'Rankings compound; ads stop the day you stop paying. A practice that owns the map pack and the procedure searches in its market gets its cheapest patients from search — published benchmarks put mature SEO at roughly a third of the cost per patient of paid ads. Most practices never get there because their agency treats SEO as a line item, not a system.',
    features: [
      {
        title: 'The map pack first — it’s where patients actually click',
        body: 'Google Business Profile optimization, review velocity, categories, services, photos, and the local signals that decide which three practices show on the map. For most dental searches, that box is the whole game.',
      },
      {
        title: 'Procedure pages that match how patients search',
        body: '“Dental implants cost [city],” “emergency dentist near me,” “Invisalign vs braces” — each high-value procedure gets a real page built around real search language, not a paragraph buried on a services list.',
      },
      {
        title: 'Built for AI search, not just ten blue links',
        body: 'Patients increasingly ask ChatGPT, Perplexity, and Google’s AI Overviews for a dentist recommendation. Clean schema markup, consistent NAP data, structured FAQs, and citable content are what those engines pull from — we build all of it in from the start.',
      },
      {
        title: 'Technical foundation, not just blog posts',
        body: 'Site speed, mobile experience, internal linking, and indexation health — the unglamorous work that decides whether the content we publish actually ranks.',
      },
    ],
    included: [
      'Full technical SEO audit and fixes',
      'Google Business Profile optimization and management',
      'Procedure and location page buildout',
      'Schema markup and AI-search (GEO) structuring',
      'Citation and directory consistency cleanup',
      'Monthly content published against a keyword map',
      'Rank, map-pack, and call tracking with monthly reporting',
      'Review strategy coordinated with reputation management',
    ],
    faqs: [
      {
        q: 'How long until SEO produces patients?',
        a: 'Honestly: months, not weeks. Local map-pack improvements often move inside 60–90 days; competitive procedure rankings take longer. That’s why we usually run it alongside ads — paid fills the schedule now, SEO takes over the workload as it matures.',
      },
      {
        q: 'What makes dental SEO different from general SEO?',
        a: 'The searches are local, the intent is high, and the map pack dominates. A national-SEO playbook wastes months on content that never converts. Dental SEO is Google Business Profile, reviews, procedure pages, and local links — in that order.',
      },
      {
        q: 'Do you guarantee #1 rankings?',
        a: 'No, and you should run from anyone who does — Google itself says ranking guarantees are a red flag. We commit to the work, show you the movement monthly, and tie it to calls and bookings, not just positions.',
      },
    ],
    siblingSlugs: ['patient-acquisition', 'website'],
  },

  'lead-generation': {
    title: 'High-intent funnels for the cases that build practices.',
    subhead:
      'Implants, Invisalign, veneers, full-arch — dedicated landing funnels, qualification, and follow-up sequences for the high-value cases where one patient can be worth five figures.',
    metaDescription:
      'Dental lead generation funnels for implants, Invisalign, and cosmetic cases: landing pages, lead qualification, and automated follow-up that books consults.',
    problem:
      'High-value cases don’t book like cleanings. An implant patient researches for weeks, compares three consults, and goes with the practice that followed up best — not first. Sending that patient to your homepage and hoping the front desk catches the form fill is how $20,000 cases quietly go to the competitor down the road.',
    features: [
      {
        title: 'One funnel per procedure, not one site for everything',
        body: 'A dedicated landing experience for each high-value case type — implants, clear aligners, veneers, full-arch — with the specific proof, pricing context, and financing answers that patient is actually weighing.',
      },
      {
        title: 'Qualification built in',
        body: 'Short guided intake — timeline, budget comfort, insurance situation — so your treatment coordinator spends time on consult-ready patients instead of cold form fills.',
      },
      {
        title: 'Speed-to-lead automation',
        body: 'The practice that contacts a lead first usually wins the consult. Every lead gets an instant text and email, and your team gets an alert — so follow-up happens in minutes, not at tomorrow’s huddle.',
      },
      {
        title: 'Nurture for the not-yet-ready',
        body: 'Most high-ticket leads aren’t ready this week. Automated education sequences keep your practice in front of them until they are — without your staff managing a spreadsheet.',
      },
    ],
    included: [
      'Procedure-specific landing funnels (implants, Invisalign, cosmetic, full-arch)',
      'Guided qualification intake forms',
      'Instant speed-to-lead text and email response',
      'Automated nurture sequences for long-cycle cases',
      'Financing and consult-prep content',
      'CRM pipeline setup so no lead falls through',
      'Consult-booked reporting by procedure and source',
    ],
    faqs: [
      {
        q: 'How is this different from the ads service?',
        a: 'Ads drive the traffic; this is everything that happens after the click. They’re built to run together — but if you already have traffic or referrals, the funnel and follow-up system works on its own.',
      },
      {
        q: 'Will my treatment coordinator have to learn new software?',
        a: 'A simple pipeline view and instant alerts — that’s it. We set it up, train your team in one session, and the automation does the repetitive follow-up they never had time for anyway.',
      },
      {
        q: 'What volume should we expect?',
        a: 'It depends on your market, budget, and procedure mix, so we won’t quote a number before the audit. What we’ll commit to: every lead tracked to consult-booked, and honest reporting on what each one cost.',
      },
    ],
    siblingSlugs: ['patient-acquisition', 'ai-automation'],
  },

  /* ── AI & Automation ──────────────────────────────────────────────── */

  'ai-front-desk': {
    title: 'A front desk that never misses a call.',
    subhead:
      'The average practice misses roughly one in five new-patient calls, and most of those callers never call back. Our AI front desk answers every call, texts back every no-show, and books straight into your calendar — 24 hours a day.',
    metaDescription:
      'HIPAA-compliant AI dental receptionist that answers calls, books appointments into your practice software, and recovers missed calls via automated SMS.',
    problem:
      'You can spend a fortune on ads and still lose the patient at the phone. A missed call, a full voicemail box, or a five-minute hold time undoes a month of marketing in about eight seconds.',
    features: [
      {
        title: 'Answers every call, every time',
        body: 'After hours, at lunch, during the rush when your team is chairside with three patients — the AI front desk picks up, sounds like your practice, and either books the appointment or gets the details to a human fast.',
      },
      {
        title: 'Recovers the calls you already paid for',
        body: 'Missed calls trigger an automatic text within seconds: a short, personal message that gets the caller booking by text instead of waiting on hold. This is the highest-leverage fix in dental marketing, because it costs nothing in new ad spend — it just stops losing what you already have.',
      },
      {
        title: 'Books directly into your practice software',
        body: 'Real-time calendar integration with the systems dental practices actually run — not a separate app you have to reconcile by hand.',
      },
      {
        title: 'HIPAA compliant, BAA signed before go-live',
        body: 'The front desk touches protected health information the moment it takes a patient’s name and reason for calling. We sign a Business Associate Agreement before anything goes live — not after you ask.',
      },
    ],
    included: [
      '24/7 call answering, booking, and rescheduling',
      'Missed-call-to-text recovery within seconds',
      'Two-way SMS for confirmations and follow-up questions',
      'Real-time practice management system integration',
      'Automated appointment reminders to reduce no-shows',
      'Patient reactivation sequences for dormant patients',
      'Monthly report: calls answered, calls recovered, patients booked',
      'HIPAA compliance with signed BAA',
    ],
    faqs: [
      {
        q: 'Will this replace my front desk staff?',
        a: 'No — it covers what your team physically can’t: simultaneous calls, after-hours, lunch, and the moment three phones ring while they’re chairside with a patient. Most practices keep their team and simply stop losing calls to capacity limits.',
      },
      {
        q: 'What happens with a complex scheduling question it can’t handle?',
        a: 'It hands off cleanly — takes the caller’s information, explains a team member will follow up, and notifies your staff immediately. It’s built to know its limits rather than guess.',
      },
      {
        q: 'How fast can this be live?',
        a: 'Once we’ve reviewed your practice management system and signed the BAA, a basic version can be live within about a week, with your specific scripts and scheduling rules tuned over the following few weeks.',
      },
    ],
    siblingSlugs: ['ai-chatbot', 'ai-automation'],
  },

  'ai-chatbot': {
    title: 'A concierge on your website, awake at midnight.',
    subhead:
      'Patients research dentists at night, on a phone, in a spare moment. An AI chat concierge trained on your practice answers their questions, checks your real availability, and books the appointment — while your competitors show a contact form.',
    metaDescription:
      'AI website chatbot for dental practices: answers patient questions, pre-qualifies, and books appointments 24/7, trained on your services and policies.',
    problem:
      'Most practice websites end in a contact form that says “we’ll get back to you.” The patient filling it out at 11pm has three tabs open — yours and two competitors’. The practice that responds in the moment usually gets the booking; the form that responds tomorrow morning usually doesn’t.',
    features: [
      {
        title: 'Trained on your practice, not generic dentistry',
        body: 'Your procedures, your insurance participation, your financing options, your hours, your parking situation. It answers like a well-trained team member, and says “let me have the team confirm that” when it shouldn’t guess.',
      },
      {
        title: 'Books real appointments, not just chats',
        body: 'Connected to your scheduling system, it offers actual open slots and books them — the conversation ends with a confirmed appointment, not a promise of a callback.',
      },
      {
        title: 'Pre-qualifies the high-value cases',
        body: 'For implant and cosmetic inquiries it gathers the details your treatment coordinator needs — timeline, history, financing interest — so the consult starts warm.',
      },
      {
        title: 'Escalates to humans gracefully',
        body: 'Clinical questions, emergencies, and upset patients route straight to your team with full context. The bot knows what it’s for — and what it isn’t.',
      },
    ],
    included: [
      'AI chat trained on your services, policies, and FAQs',
      'Live calendar integration and direct booking',
      'High-value case pre-qualification flows',
      'Instant human handoff with conversation context',
      'After-hours emergency routing rules',
      'HIPAA-conscious data handling with signed BAA',
      'Monthly conversation and booking report',
    ],
    faqs: [
      {
        q: 'Will it say something wrong about clinical questions?',
        a: 'It’s scoped not to give clinical advice — it answers logistics, services, insurance, and pricing-context questions, and routes anything clinical to your team. Every response stays inside boundaries we configure with you.',
      },
      {
        q: 'How is this different from the AI front desk?',
        a: 'Same brain, different door. The front desk answers your phone; the chat concierge lives on your website and social. Most practices run both so every channel books.',
      },
      {
        q: 'Does it work with our existing website?',
        a: 'Yes — it installs on any site, including one we didn’t build. If your site is slow or hard to book through, we’ll tell you honestly whether the chat or the site is the bottleneck.',
      },
    ],
    siblingSlugs: ['ai-front-desk', 'website'],
  },

  'ai-automation': {
    title: 'The scheduling work your team does twice a day, done by nobody.',
    subhead:
      'Confirmations, reminders, no-show recovery, waitlist backfill, recall nudges — the repetitive flows that keep a schedule full, running automatically inside the tools your practice already uses.',
    metaDescription:
      'AI automation flows for dental practices: appointment reminders, no-show recovery, waitlist backfill, and scheduling automation integrated with your PMS.',
    problem:
      'Every empty chair costs the same whether it came from a no-show, a cancellation nobody backfilled, or a recall that never went out. Your team knows exactly what should happen in each case — they just don’t have the hands to do it every single time. Automation does it every single time.',
    features: [
      {
        title: 'Reminder sequences that actually reduce no-shows',
        body: 'Multi-touch confirmations by text and email, timed to how patients actually behave — with easy confirm and reschedule actions so a “can’t make it” becomes a rebooking, not a hole in the day.',
      },
      {
        title: 'No-show and cancellation recovery',
        body: 'The moment a slot opens, the flow goes to work: the no-show gets a reschedule text, and your waitlist gets offered the opening — oldest first, automatically, until the chair is filled.',
      },
      {
        title: 'Custom calendars and booking rules',
        body: 'Provider-specific availability, procedure-length rules, new-patient blocks, hygiene vs. doctor time — booking automation that respects how your practice actually schedules, not a generic calendar bolted on.',
      },
      {
        title: 'Built inside your practice management system',
        body: 'Flows read and write your real schedule — Dentrix, Eaglesoft, Open Dental, and the other major systems — so there’s no second calendar to reconcile and no double-booking.',
      },
    ],
    included: [
      'Appointment confirmation and reminder sequences (SMS + email)',
      'No-show recovery and automatic rebooking flows',
      'Cancellation waitlist backfill',
      'Custom calendar and booking-rule configuration',
      'Hygiene recall automation',
      'Post-visit review request flow (paired with reputation management)',
      'PMS integration and testing',
      'Monthly flow performance report',
    ],
    faqs: [
      {
        q: 'We already send reminders. What does this add?',
        a: 'Single reminders help; systems recover. The difference is what happens after the reminder — the no-show text, the waitlist backfill, the recall nudge, the review request. Most practices have the first step and none of the rest.',
      },
      {
        q: 'Will this spam our patients?',
        a: 'No — every flow has frequency caps, quiet hours, and opt-out handling built in. The tone is set with you, and it reads like your front desk wrote it, because they approved it.',
      },
      {
        q: 'What systems do you integrate with?',
        a: 'The major dental PMS platforms — Dentrix, Eaglesoft, Open Dental, Curve, and others. We confirm your exact setup in the audit before promising anything.',
      },
    ],
    siblingSlugs: ['ai-front-desk', 'patient-reactivation'],
  },

  'patient-reactivation': {
    title: 'The cheapest new patient is the one you already have.',
    subhead:
      'Every practice sits on a list of lapsed patients who liked you fine — life just got busy. Automated, personal reactivation campaigns bring them back at a fraction of what a cold new patient costs.',
    metaDescription:
      'Dental patient reactivation and recall campaigns: automated SMS and email outreach that brings lapsed patients back and refills hygiene schedules.',
    problem:
      'Practices spend hundreds acquiring a new patient while thousands of past patients sit dormant in the PMS — people who already know the practice, already have a chart, and mostly just need a well-timed nudge. Industry reporting on automated reactivation commonly shows 8–12% of lapsed patients recovered per campaign cycle. On a list of two thousand dormant charts, that’s not a rounding error — that’s production hiding in a database.',
    features: [
      {
        title: 'Segmented, not blasted',
        body: 'Overdue hygiene, unfinished treatment plans, patients who ghosted after a consult, families with kids due — each segment gets outreach that matches why they lapsed, not one generic “we miss you.”',
      },
      {
        title: 'Text-first, because that’s what gets read',
        body: 'SMS open rates dwarf email. Campaigns lead with short, personal texts with a direct booking link — email supports, the phone follows for high-value unfinished treatment.',
      },
      {
        title: 'Unfinished treatment follow-up',
        body: 'The crown that never got scheduled, the implant consult that stalled — flagged from your PMS and followed up with the specific next step, not a newsletter.',
      },
      {
        title: 'Runs continuously, not as a one-off blast',
        body: 'Patients cross the lapse threshold every week. The campaign catches them as they do, every month, without anyone at the desk remembering to run a report.',
      },
    ],
    included: [
      'PMS list analysis and lapse segmentation',
      'Automated SMS and email reactivation sequences',
      'Unfinished-treatment follow-up flows',
      'Direct booking links tied to your real calendar',
      'Monthly recovered-patient and production reporting',
      'Compliance handling: opt-outs, quiet hours, consent',
    ],
    faqs: [
      {
        q: 'How many patients will come back?',
        a: 'Depends entirely on your list size, how long patients have lapsed, and your booking capacity — we won’t promise a number before seeing the data. We report recovered patients and their production monthly, so the return is never a mystery.',
      },
      {
        q: 'Is this safe with patient data?',
        a: 'Yes — we sign a BAA, outreach lives inside HIPAA-conscious tooling, and messages never include clinical details. “You’re due for a visit” is the depth of it.',
      },
      {
        q: 'Our recall is handled by the front desk already.',
        a: 'When the desk has time, they’re great at it — that’s the problem. Automation makes the calls-they-never-got-to happen every day, and your team keeps the conversations that need a human.',
      },
    ],
    siblingSlugs: ['ai-automation', 'email-sms-marketing'],
  },

  /* ── Creative & Content ───────────────────────────────────────────── */

  'practice-media': {
    title: 'We shoot in your office. No stock photography.',
    subhead:
      'Patients choose a dentist by looking at one. Our crew spends a day on-site — your team, your space, your equipment — and cuts it into a full quarter of ads, social, and website imagery.',
    metaDescription:
      'Professional on-site dental practice photography and video production. Real footage of your team and office, not stock imagery, cut into ads and social content.',
    problem:
      "Nearly every dental marketing site online uses the same handful of stock photo models. Patients have seen that smile a hundred times, on a hundred different practices' websites, and it reads as generic before they've even read a word.",
    features: [
      {
        title: 'One day, a full quarter of content',
        body: 'Our crew comes to you — team portraits, office and operatory footage, patient-experience b-roll, and short interview clips with the doctor. That single shoot day becomes the raw material for months of ads, social posts, and website imagery.',
      },
      {
        title: 'Shot for how it will actually be used',
        body: 'We frame and light for vertical social, horizontal ads, and web hero banners in the same session — rather than a single portrait sitting stretched into every format.',
      },
      {
        title: 'Edited in-house, not outsourced to a freelancer marketplace',
        body: 'The same team that shoots it cuts it, so the final footage matches what we pitched — not a lottery on whoever picked up the job on a freelance platform.',
      },
      {
        title: 'Compliant with healthcare ad policy from the start',
        body: 'Before/after imagery and patient likeness have specific consent and platform-policy requirements in healthcare marketing. We handle release forms and platform compliance as part of the shoot, not as a scramble afterward.',
      },
    ],
    included: [
      'Full-day on-site photo and video shoot',
      'Team and doctor portraits',
      'Office, operatory, and patient-experience footage',
      'Short doctor interview / brand story clips',
      'Vertical cuts for social, horizontal cuts for ads and web',
      'Patient release and consent documentation',
      'A full library delivered for your ongoing use',
      'Semi-annual re-shoots to keep content current',
    ],
    faqs: [
      {
        q: 'How long does a shoot take?',
        a: 'Most practices need a single full day on-site. We’ll send a shot list in advance so your team knows what to expect and there’s no lost chair time waiting around.',
      },
      {
        q: 'Do we own the footage?',
        a: 'Yes. The full library is delivered to you and is yours to use anywhere — your website, your own social accounts, print, signage — whether or not you continue with us.',
      },
      {
        q: 'Can this be bundled with the ads and social services?',
        a: 'That’s the intended use — the footage from one shoot directly feeds the ad creative and the social content calendar, so nothing sits unused.',
      },
    ],
    siblingSlugs: ['video-content', 'brand-design'],
  },

  'video-content': {
    title: 'A month of video, edited, captioned, and scheduled — from one shoot.',
    subhead:
      'Short-form video is how patients discover a practice in 2026. We turn your practice footage into a steady stream of edited, captioned clips — with a posting schedule and descriptions written for every service you offer.',
    metaDescription:
      'Custom dental video content: short-form clips edited from your practice footage with captions, descriptions, and a managed posting schedule for social.',
    problem:
      'Everyone tells dentists to “post more video.” Nobody mentions that a single usable clip takes shooting, cutting, captioning, a hook, a description, and a decision about when and where to post it. That’s a part-time job — which is why most practices post twice and quit.',
    features: [
      {
        title: 'Batch-shot, edited into a pipeline',
        body: 'One shoot day becomes a bank of raw footage; our editors cut it into procedure explainers, meet-the-doctor moments, office tours, and FAQ answers — a queue of ready clips, not a scramble for this week’s post.',
      },
      {
        title: 'Descriptions and captions for every service',
        body: 'Each clip ships with an on-screen caption track, a hook, and a written description tuned to the procedure it covers — implants, whitening, Invisalign — so the content works for viewers, search, and the algorithm at once.',
      },
      {
        title: 'A real posting schedule, managed',
        body: 'A monthly calendar mapped across Instagram Reels, TikTok, Facebook, and YouTube Shorts — planned, scheduled, and posted for you. Your presence stays consistent when the practice gets busy, which is exactly when it usually goes quiet.',
      },
      {
        title: 'Doctor-light by design',
        body: 'We script and structure shoots so an hour of the doctor’s time yields a month of clips. Your associates and hygienists can carry segments too — the practice becomes the star, not one exhausted owner.',
      },
    ],
    included: [
      'Monthly batch of edited short-form clips from your footage',
      'Hooks, captions, and service-specific descriptions',
      'Posting calendar across Reels, TikTok, Shorts, and Facebook',
      'Scheduling and publishing, managed',
      'Procedure-aligned content mapped to your highest-value services',
      'Optional: a consented, disclosed AI avatar of your doctor — trained from your real footage — for scaling clips without more camera time',
      'Monthly performance recap: views, saves, profile visits, booking clicks',
    ],
    faqs: [
      {
        q: 'How much of the doctor’s time does this take?',
        a: 'About an hour of on-camera time per shoot cycle, scripted in advance so nothing is wasted. If you hate being on camera, we lean on the team, the space, and voiceover formats instead.',
      },
      {
        q: 'Is this the same as the social media service?',
        a: 'They’re siblings. This is the video production engine; social media management is the strategy, community, and posting layer around it. Together they’re a complete content operation — separately, each still stands.',
      },
      {
        q: 'Do you use AI to generate the videos?',
        a: 'In the edit, always — captions, cut selection, versioning. For on-camera content there are two honest paths: your real footage, or a consented AI avatar of your actual doctor, trained from a proper shoot and clearly disclosed. What we never make is generic synthetic “AI doctor” content — fake presenters read as fake to patients and to platforms.',
      },
    ],
    siblingSlugs: ['practice-media', 'social-content'],
  },

  'social-content': {
    title: 'Educational content that makes you the authority patients already trust.',
    subhead:
      "A consistent posting calendar built from your own practice media — not a generic content mill — designed to build the kind of trust that gets a patient to book before they've even called.",
    metaDescription:
      'Dental social media content strategy and management. Educational video and posts built from your own practice footage, tailored to your procedures and market.',
    problem:
      'A practice that posts three stock-photo graphics a month and a practice that shows real patients, real explanations, and a real doctor are competing for the same new patient — and only one of them looks trustworthy scrolling on a phone.',
    features: [
      {
        title: 'Built from your own footage, not a template library',
        body: 'Content comes from your practice media shoot and your doctor’s own explanations — recognizable, specific, and much harder for a competing practice to copy than a stock graphic with your logo swapped in.',
      },
      {
        title: 'Educational, not just promotional',
        body: 'Content explaining procedures, answering the questions patients actually search for, and showing the office builds the kind of trust that shortens the decision from "interesting" to "booked."',
      },
      {
        title: 'Positioned for how patients search now',
        body: 'Patients increasingly ask ChatGPT, Google’s AI Overviews, and voice assistants to recommend a dentist — not just Google search. Well-structured, consistently published content is part of how a practice becomes an answer those tools surface, not just a listing they ignore.',
      },
      {
        title: 'A calendar, not a scramble',
        body: 'Consistent scheduled posting across platforms, planned a month at a time, so your presence doesn’t go quiet the moment things get busy at the practice.',
      },
    ],
    included: [
      'Monthly content calendar across Instagram, Facebook, and TikTok/Reels',
      'Educational video scripting and editing from practice footage',
      'Procedure-specific content aligned to your highest-value services',
      'Caption writing and posting management',
      'Community management: comments and DM routing',
      'Quarterly content performance report',
    ],
    faqs: [
      {
        q: 'Do we need the practice media shoot first?',
        a: 'It helps enormously — content built from your own footage outperforms generic content, and it’s the more efficient path since one shoot feeds months of posts. We can also work with existing footage you already have.',
      },
      {
        q: 'Who’s actually posting and responding to comments?',
        a: 'Your strategist and the content team manage scheduling and posting. For a practice that wants the doctor personally responding to comments and DMs, we’ll set up the workflow so that’s easy without eating your day.',
      },
      {
        q: 'What is "AI Search" and why does it matter?',
        a: 'It refers to whether your practice gets recommended when someone asks a tool like ChatGPT or Google’s AI Overview "who’s the best dentist near me." It’s now a mainstream channel alongside traditional local SEO — some agencies sell it as a separate retainer. We build content and structured practice information for it by default, because where patients look next shouldn’t cost extra.',
      },
    ],
    siblingSlugs: ['video-content', 'practice-media'],
  },

  'brand-design': {
    title: 'A brand that looks like the practice you actually run.',
    subhead:
      'Logo, identity system, and every piece of collateral a patient touches — designed once, applied everywhere, so the practice that does immaculate work stops looking like it bought its brand from a template site.',
    metaDescription:
      'Dental practice branding and graphic design: logo and identity systems, patient collateral, signage, and social templates designed for high-end practices.',
    problem:
      'A cosmetic dentist charging premium fees with a clip-art tooth logo is sending mixed signals — and patients notice before they can articulate it. Design is the fastest proxy patients have for clinical quality. It should be working for you, not quietly against you.',
    features: [
      {
        title: 'Identity built for a premium practice',
        body: 'Logo, type, color, and the usage system that keeps it consistent — designed to hold up on a sign, an operatory wall, an Instagram grid, and an invoice alike.',
      },
      {
        title: 'The patient-facing paper trail, designed',
        body: 'Welcome packets, treatment-plan presentation folders, financing one-pagers, referral cards, review cards — the physical moments where a premium case decision gets made deserve better than a Word doc.',
      },
      {
        title: 'Social and ad templates your content team can run with',
        body: 'A branded template kit for posts, stories, and ads — so everything published stays on-brand without a designer touching every asset.',
      },
      {
        title: 'Environmental and signage design',
        body: 'Exterior signage, interior wall graphics, and wayfinding that make the office feel like the brand — because the practice tour is part of the case acceptance conversation.',
      },
    ],
    included: [
      'Logo and full identity system with usage guide',
      'Patient collateral: welcome packets, treatment folders, one-pagers',
      'Social and ad template kit',
      'Signage and environmental graphics design',
      'Business cards, letterhead, and email signature system',
      'Brand asset library delivered in every needed format',
    ],
    faqs: [
      {
        q: 'We already have a logo. Do we start over?',
        a: 'Not necessarily — sometimes the logo is fine and the system around it is missing. We audit what you have first, and tell you honestly whether it needs a refresh, a rebuild, or just consistent application.',
      },
      {
        q: 'Do we own the brand files?',
        a: 'Completely. Every source file, every format, delivered to you. Your brand should never be hostage to any agency — including us.',
      },
      {
        q: 'How does this connect to the marketing services?',
        a: 'It’s the foundation they stand on — the ads, the website, the social templates, and the video end-cards all pull from the same identity system, which is why practices usually run this first or alongside a website build.',
      },
    ],
    siblingSlugs: ['website', 'practice-media'],
  },

  /* ── Web & Reputation ─────────────────────────────────────────────── */

  website: {
    title: 'Fast, immaculate, and built to turn a visit into an appointment.',
    subhead:
      'Most practices already have a website. Ours is judged on whether it converts — load speed, mobile experience, and a clear path from a Google search to a booked appointment.',
    metaDescription:
      'High-performance dental practice website design. Fast load times, mobile-first, SEO-structured, and built to convert visits into booked appointments.',
    problem:
      "A beautiful website that loads slowly or buries the phone number and booking link below three scrolls isn't a marketing asset — it's a leak the ad budget has to overcome every single month.",
    features: [
      {
        title: 'Engineered for speed, not just design',
        body: 'Modern static architecture, image optimization, and minimal third-party scripts — the technical fundamentals that determine whether a mobile visitor waits for your site to load or bounces back to the search results.',
      },
      {
        title: 'Structured to be found — in Google and in AI answers',
        body: 'Patients increasingly ask ChatGPT, Google’s AI Overviews, and Perplexity “who’s a good dentist near me” before they ever see a search results page. We build the schema markup, Google Business Profile connection, and cleanly structured content those answer engines actually cite — so you show up where the next generation of patients is looking, not just in the ten blue links.',
      },
      {
        title: 'Built around one job: getting the appointment booked',
        body: 'Every page is designed around a clear next step — call, book online, or start a chat — rather than trusting a visitor to find the contact page on their own.',
      },
      {
        title: 'Owned by you, hosted securely, monitored',
        body: 'Your domain sits in an account you control, on infrastructure built to avoid the DNS hijacks and shared-vendor vulnerabilities that have hit other practices in this exact market.',
      },
    ],
    included: [
      'Custom design — not a recycled template',
      'Mobile-first, sub-2-second load time target',
      'Local + AI-search structure: schema markup, Google Business Profile, answer-engine optimization',
      'Integrated online booking and click-to-call',
      'SSL, security hardening, and uptime monitoring',
      'You retain ownership of the domain and hosting account',
      'Analytics dashboard tied to actual booked appointments',
    ],
    faqs: [
      {
        q: 'We already have a website. Do we need a new one?',
        a: 'Not necessarily — we’ll audit your current site’s speed, mobile experience, and conversion path first. Sometimes the right move is optimization, not a rebuild. We’ll tell you honestly which one your site needs.',
      },
      {
        q: 'Who owns the website and domain?',
        a: 'You do, from day one. The domain sits in an account you control and the site is built on infrastructure that doesn’t depend on staying our client to keep working.',
      },
      {
        q: 'How is this different from a template builder?',
        a: 'Template builders optimize for speed of setup. We optimize for load time, conversion path, and search structure — the things that determine whether the ad spend you’re putting behind the site actually turns into booked patients.',
      },
    ],
    siblingSlugs: ['dental-seo', 'brand-design'],
  },

  'reputation-management': {
    title: 'Your rating is your first impression. Manage it like one.',
    subhead:
      'Patients read reviews before they read your website. A systematic review engine — asked at the right moment, responded to professionally, monitored everywhere — turns your happiest patients into your best marketing.',
    metaDescription:
      'Dental reputation management: automated review requests, professional response handling, and rating monitoring across Google, Yelp, and Healthgrades.',
    problem:
      'A practice can do beautiful work for years and still sit at 4.2 stars because only the unhappy patients felt moved to write — while the delighted majority walked out and said nothing. Reviews don’t reflect quality by default; they reflect who was asked.',
    features: [
      {
        title: 'The ask, automated at the right moment',
        body: 'A post-visit text with a direct review link, timed when the patient is happiest — automatically, after every qualifying visit, so review volume reflects the actual patient experience instead of the loudest complaints.',
      },
      {
        title: 'Every review answered, professionally',
        body: 'Positive reviews get warm, specific responses. Negative ones get calm, HIPAA-safe replies that take the conversation offline — because prospective patients judge the response more than the complaint.',
      },
      {
        title: 'Monitored everywhere patients look',
        body: 'Google first — it feeds the map pack — plus Yelp, Facebook, and Healthgrades, with alerts the moment something needs attention.',
      },
      {
        title: 'Review content that feeds SEO',
        body: 'Review velocity, recency, and keyword mentions are local-ranking signals. The review engine and the SEO program are wired together on purpose.',
      },
    ],
    included: [
      'Automated post-visit review requests (SMS + email)',
      'Direct links to Google, with platform rotation strategy',
      'Professional response handling — every review, every platform',
      'HIPAA-safe negative review protocols',
      'Multi-platform monitoring and alerts',
      'Monthly rating, volume, and velocity reporting',
    ],
    faqs: [
      {
        q: 'Can you remove bad reviews?',
        a: 'Nobody can, and anyone promising to is selling something dishonest. What works: flagging policy-violating reviews for platform removal, responding well to the rest, and burying outliers under a steady stream of genuine five-stars.',
      },
      {
        q: 'Is asking for reviews allowed?',
        a: 'Yes — asking patients for honest reviews is fine. What’s not allowed is paying for reviews, gating (only asking happy patients), or writing fake ones. We run it clean, because a manufactured rating is a liability, not an asset.',
      },
      {
        q: 'Who writes the responses?',
        a: 'We draft them; you approve the tone and any tricky ones. Clinical details never appear in a response — even confirming someone is a patient can be a HIPAA violation, which is exactly why this shouldn’t be improvised at the front desk.',
      },
    ],
    siblingSlugs: ['dental-seo', 'ai-automation'],
  },

  'email-sms-marketing': {
    title: 'The channel where your patient list becomes production.',
    subhead:
      'Your patient list is the only marketing audience you own outright. Email and SMS programs — newsletters, whitening promos, financing pushes, recall support — that keep the schedule full without buying another click.',
    metaDescription:
      'Email and SMS marketing for dental practices: patient newsletters, treatment promotions, and campaign automation that drives production from your list.',
    problem:
      'Most practices email their patients once a year — a holiday card and maybe an insurance-deadline reminder. Meanwhile the list quietly holds every whitening candidate, every aligner case, every family that hasn’t scheduled the kids. Owned channels cost almost nothing per send; ignoring them is leaving the cheapest production on the table.',
    features: [
      {
        title: 'Campaigns tied to production, not opens',
        body: 'Year-end benefits pushes, whitening promotions, aligner-case campaigns, referral programs — each one tracked through to booked appointments, so you know what a campaign produced, not just who clicked it.',
      },
      {
        title: 'SMS used sparingly and well',
        body: 'Text messages get read — open rates run as high as 98%, against roughly 20% for email — which is exactly why they must be rationed. Time-sensitive and high-relevance only: openings this week, benefits expiring, an offer with a real deadline.',
      },
      {
        title: 'A newsletter patients don’t delete',
        body: 'Short, genuinely useful, and recognizably from your practice — new team members, real answers to common questions, one clear call to action. It keeps you familiar so the recall text doesn’t come from a stranger.',
      },
      {
        title: 'Compliance handled properly',
        body: 'Consent records, opt-out handling, TCPA-conscious SMS practices, and HIPAA-safe content standards — the unglamorous plumbing that keeps an owned-channel program an asset instead of a risk.',
      },
    ],
    included: [
      'Monthly patient newsletter, written and sent',
      'Seasonal campaign calendar (benefits deadlines, whitening, back-to-school)',
      'Treatment-specific promotional campaigns',
      'SMS campaigns for time-sensitive offers',
      'List hygiene, segmentation, and consent management',
      'Campaign-to-booking tracking and monthly reporting',
    ],
    faqs: [
      {
        q: 'Isn’t email dead?',
        a: 'For practices that send nothing but promos, yes. For a short, useful monthly note to people who already trust you with their teeth — it quietly outperforms almost everything on cost. The list is an asset; it just needs consistent, respectful use.',
      },
      {
        q: 'How is this different from reactivation?',
        a: 'Reactivation targets lapsed patients with a specific “come back” mission. This is the ongoing relationship with your whole list — the reason patients stay warm enough that reactivation is rarely needed.',
      },
      {
        q: 'Will patients get annoyed?',
        a: 'Volume is capped and content is held to a simple bar: would a reasonable patient find this useful? One newsletter a month, campaigns only when genuinely relevant, and SMS reserved for things worth interrupting someone for.',
      },
    ],
    siblingSlugs: ['patient-reactivation', 'ai-automation'],
  },
}
