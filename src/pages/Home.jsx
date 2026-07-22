import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import Reveal from '../components/Reveal.jsx'
import Tilt from '../components/Tilt.jsx'
import useParallax from '../hooks/useParallax.js'
import RoiCalculator from '../components/RoiCalculator.jsx'
import { DashboardMockup, TranscriptMockup, ViewfinderMockup, VideoCallMockup } from '../components/Mockups.jsx'
import { SERVICE_CATEGORIES, TEAM_ROLES, CREDENTIALS, APPROACH_PILLARS, FAQS, MARKET_BENCHMARKS as MB } from '../data/content.js'

const MOCKUP_MAP = {
  dashboard: DashboardMockup,
  transcript: TranscriptMockup,
  viewfinder: ViewfinderMockup,
  videocall: VideoCallMockup,
}

export default function Home() {
  const calcParallax = useParallax(0.06)
  return (
    <>
      <Seo
        title="Growth for Dental & Medical Practices"
        description="Patient acquisition, an AI front desk, on-site production, and websites for dental and medical practices. Featured work: SmilesByDrHeavenly.com."
      />

      {/* HERO — dark luxe */}
      <section className="relative overflow-hidden bg-ink text-ivory pt-[76px] pb-[72px]">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="orb orb-1" aria-hidden="true" />
        <div className="orb orb-2" aria-hidden="true" />
        <div className="hero-grain" aria-hidden="true" />

        <div className="relative max-w-[1200px] mx-auto px-6 md:px-11 grid grid-cols-1 md:grid-cols-[1.08fr_.92fr] gap-10 md:gap-13 items-center">
          <div className="hero-stagger">
            <div className="eyebrow flex items-center gap-3 text-[11.5px] tracking-[.24em] uppercase font-bold text-gold-light after:content-[''] after:h-px after:w-[54px] after:bg-gold-light/60">
              Now accepting a limited number of practices
            </div>
            <h1 className="font-serif font-medium text-[42px] md:text-[64px] leading-[1.03] tracking-tight mt-5 mb-5">
              The growth partner your <em className="italic foil">practice</em> deserves.
            </h1>
            <p className="text-[17.5px] leading-relaxed text-ivory/70 max-w-[45ch]">
              Ads that fill the schedule. A front desk that never misses a call. A film crew in your office. One
              team runs it all — quietly, precisely — and answers when you call.
            </p>
            <div className="flex gap-3.5 mt-8 flex-wrap items-center">
              <Link
                to="/contact"
                className="bg-gradient-to-br from-gold-light to-gold text-ink px-8 py-4 text-[13px] tracking-[.09em] uppercase font-semibold rounded-sm btn-lux hover:brightness-110"
              >
                Book a Growth Call
              </Link>
              <Link
                to="/contact"
                className="link-lux text-ivory px-2 py-4 text-[13px] tracking-[.09em] uppercase font-bold border-b-2 border-gold-light/70"
              >
                Free Practice Audit
              </Link>
            </div>
            <Link
              to="/case-study"
              className="group inline-flex items-center gap-2.5 mt-9 text-[12px] tracking-[.14em] uppercase font-bold text-gold-light/75 hover:text-gold-light transition-colors duration-300"
            >
              <span className="text-gold-light" aria-hidden="true">✦</span>
              Featured work: Smiles by Dr.&nbsp;Heavenly
              <span aria-hidden="true" className="transition-transform duration-500 ease-luxe group-hover:translate-x-1.5">→</span>
            </Link>
          </div>

          <div ref={calcParallax}>
            <Tilt maxTilt={3} className="aura aura-dark rounded-md">
              <RoiCalculator />
            </Tilt>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-t border-b border-hairline bg-cream section-glow">
        <StripItem strong={<><em className="italic">In</em>-house</>} label="Production crew" />
        <StripItem strong="HIPAA" label="Compliant front desk" />
        <StripItem strong={<><em className="italic">One</em> number</>} label="Booked patients" />
        <StripItem strong={<>1<em className="italic">:</em>1</>} label="Dedicated strategist" />
      </div>

      {/* THE MATH */}
      <section className="py-16 md:py-22 section-glow relative overflow-hidden">
        <span className="watermark text-[150px] md:text-[220px] -top-4 right-[4%]" aria-hidden="true">01</span>
        <div className="relative max-w-[1200px] mx-auto px-6 md:px-11">
          <Reveal>
            <SectionHead
              title={<>No hype. Just the <em className="italic foil">math.</em></>}
              sub="What dental marketing actually costs and returns, at the conservative end."
            />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 border border-hairline">
            <MathCard
              stat={`$${MB.cpaLow}–${MB.cpaHigh}`}
              title="Cost per new patient"
              body={`What a well-run Google Ads program costs per patient in the chair for general dentistry. Mature local SEO brings it toward $${MB.cpaSeoLow}–${MB.cpaSeoHigh}.`}
            />
            <MathCard
              stat={`$${MB.ltvFloor.toLocaleString()}+`}
              title="Patient lifetime value"
              body="What a retained patient is worth over 8–10 years across hygiene, restorative, and specialty work. We model on the low end."
            />
            <MathCard
              stat={MB.minHealthyRatio}
              title="The ratio that matters"
              body="Lifetime value to acquisition cost. Below 5:1, growth stops paying for itself. This is what we manage against — not clicks."
            />
          </div>
          <Reveal delay={100}>
            <p className="mt-7 text-sm text-mut leading-relaxed max-w-[80ch]">
              <b className="text-ink font-bold">On return:</b> a new patient typically returns roughly{' '}
              {MB.year1MultipleLow}–{MB.year1MultipleHigh}× your acquisition cost in year one, and {MB.lifetimeMultiple}{' '}
              across their lifetime with the practice. Any agency leading with the lifetime multiple is selling you
              the flattering number. We show you both — and we tell you which months were bad.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FLAGSHIP CASE STUDY */}
      <section className="bg-ink text-ivory relative overflow-hidden">
        <div className="pointer-events-none absolute top-0 right-0 w-2/5 h-full [background:radial-gradient(ellipse_at_80%_30%,rgba(216,180,94,.14),transparent_60%)]" />
        <div className="relative max-w-[1200px] mx-auto px-6 md:px-11 grid grid-cols-1 md:grid-cols-[.82fr_1.18fr] gap-10 md:gap-14 items-center py-16 md:py-24">
          <Reveal>
            <Tilt maxTilt={3} className="aura aura-dark rounded-xl">
              <div className="aspect-[4/5] rounded-xl bg-gradient-to-br from-[#241E1A] to-[#15110E] border border-gold-light/40 relative p-5 text-center grid place-items-center overflow-hidden shadow-luxe-lg">
                <div className="absolute inset-2 border border-gold-light/25 rounded-lg" />
                <span className="text-[11px] tracking-[.14em] uppercase font-bold text-gold-light/80 leading-loose">
                  Dr. Heavenly portrait
                  <br />
                  from our on-site shoot
                </span>
              </div>
            </Tilt>
          </Reveal>
          <Reveal delay={100}>
            <div className="eyebrow flex items-center gap-3 text-[11.5px] tracking-[.24em] uppercase font-bold text-gold-light after:content-[''] after:h-px after:w-[54px] after:bg-gold-light/50">
              Featured work
            </div>
            <h2 className="font-serif text-3xl md:text-[44px] font-semibold tracking-tight mt-4 mb-5">
              Smiles by <em className="italic foil">Dr. Heavenly.</em>
            </h2>
            <p className="text-[17px] leading-relaxed text-ivory/80 max-w-[52ch]">
              Dr. Heavenly Kimes runs one of the most visible dental practices in the country. When it needed a
              digital home to match, we designed and built SmilesByDrHeavenly.com — engineered to the same
              standard we hold for every practice we take on.
            </p>
            <p className="mt-3.5 text-[17px] text-ivory/80">
              It&rsquo;s the first engagement we showcase — and the bar everything after it has to clear.
            </p>
            <div className="flex gap-9 mt-8 flex-wrap">
              <Stat value="[ 0.0s ]" label="Mobile load time" />
              <Stat value="[ +00% ]" label="Booking-path conversion" />
              <Stat value="[ 00 ]" label="Weeks, brief to live" />
            </div>
            <Link
              to="/case-study"
              className="inline-block mt-8 bg-gradient-to-br from-gold-light to-gold text-ink px-7 py-3.5 text-[13px] tracking-[.09em] uppercase font-semibold rounded-sm btn-lux hover:brightness-110"
            >
              Read the Full Case Study
            </Link>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-16 md:py-22 section-glow relative overflow-hidden">
        <span className="watermark text-[150px] md:text-[220px] top-2 right-[4%]" aria-hidden="true">02</span>
        <div className="relative max-w-[1200px] mx-auto px-6 md:px-11">
          <Reveal>
            <SectionHead
              title={<>Fourteen systems. <em className="italic foil">One</em> team.</>}
              sub="Every lever a dominant practice pulls — under one roof, reported against one number."
            />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICE_CATEGORIES.map((cat, ci) => (
              <Reveal key={cat.slug} delay={ci * 70}>
                <div className="card-lux corner-frame pearl-sheen h-full border border-hairline rounded-md bg-white p-8 flex flex-col">
                  <div className="flex items-center gap-4 pb-4 border-b border-hairline mb-5">
                    <span className="gilded font-serif italic text-[17px] font-semibold" aria-hidden="true">
                      {String(ci + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-serif text-[22px] font-semibold tracking-tight">{cat.name}</h3>
                  </div>
                  <p className="text-[13.5px] text-mut leading-relaxed mb-5">{cat.tagline}</p>
                  <ul className="flex flex-col gap-3 mb-6 flex-1">
                    {cat.items.map((s) => (
                      <li key={s.slug}>
                        <Link to={`/services/${s.slug}`} className="group flex items-center gap-3">
                          <span className="text-gold text-[15px] w-5 text-center transition-transform duration-500 ease-luxe group-hover:scale-110" aria-hidden="true">
                            {s.icon}
                          </span>
                          <span className="text-[14.5px] font-semibold text-espresso group-hover:text-gold transition-colors duration-300">
                            {s.name}
                          </span>
                          <span aria-hidden="true" className="ml-auto text-gold/0 group-hover:text-gold transition-all duration-300 -translate-x-1 group-hover:translate-x-0 text-sm">
                            →
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/services"
                    className="text-[11.5px] tracking-[.1em] uppercase font-bold text-gold link-lux self-start"
                  >
                    Explore {cat.name}
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-16 md:py-22 bg-cream section-glow relative overflow-hidden">
        <span className="watermark text-[150px] md:text-[220px] top-2 right-[4%]" aria-hidden="true">03</span>
        <div className="relative max-w-[1200px] mx-auto px-6 md:px-11">
          <Reveal>
            <SectionHead
              title={<>Who <em className="italic foil">actually</em> does the work.</>}
              sub="Four disciplines, in-house. You'll know each by name."
            />
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 border border-hairline">
            {TEAM_ROLES.map((t, i) => (
              <div
                key={t.name}
                className={`p-7 bg-white hover:bg-cream transition-colors border-hairline ${
                  i < TEAM_ROLES.length - 1 ? 'md:border-r' : ''
                } border-b md:border-b-0`}
              >
                <h3 className="font-serif text-lg font-semibold mb-2.5">{t.name}</h3>
                <p className="text-sm text-mut leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2.5 mt-8">
            {CREDENTIALS.map((c) => (
              <span key={c} className="border border-hairline bg-cream rounded-sm px-4 py-2.5 text-xs tracking-[.04em] uppercase font-semibold text-espresso">
                {c}
              </span>
            ))}
          </div>
          <p className="mt-7 text-[14.5px] text-mut leading-relaxed max-w-[74ch]">
            The people running your account came out of enterprise technology and risk, not a marketing bootcamp.
            That&rsquo;s why we&rsquo;d rather fix the phone before spending a dollar of your ad budget — and why we
            put the ugly months in the report alongside the good ones.
          </p>
        </div>
      </section>

      {/* APPROACH */}
      <section className="py-16 md:py-22 section-glow relative overflow-hidden">
        <span className="watermark text-[150px] md:text-[220px] top-2 right-[4%]" aria-hidden="true">04</span>
        <div className="relative max-w-[1200px] mx-auto px-6 md:px-11">
          <Reveal>
            <SectionHead
              title={<>How we <em className="italic foil">actually</em> work.</>}
              sub="Four things we do differently from the agency that burned you last."
            />
          </Reveal>
          {APPROACH_PILLARS.map((p, i) => {
            const Mockup = MOCKUP_MAP[p.mockup]
            return (
              <div
                key={p.numeral}
                className={`grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center py-10 ${
                  i < APPROACH_PILLARS.length - 1 ? 'border-b border-hairline' : ''
                }`}
              >
                <Reveal className={i % 2 === 1 ? 'md:order-2' : ''}>
                  <Tilt className="aura rounded-2xl">
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-gold/20 shadow-luxe-lg bg-white">
                      <Mockup className="block w-full h-full" />
                    </div>
                  </Tilt>
                </Reveal>
                <Reveal delay={80}>
                  <div className="font-serif italic text-xl text-gold">
                    {p.numeral} — {p.tag}
                  </div>
                  <h3 className="font-serif text-2xl md:text-[30px] font-semibold tracking-tight mt-2.5 mb-3 leading-tight">
                    {p.title}
                  </h3>
                  <p className="text-base text-mut leading-relaxed">{p.body}</p>
                </Reveal>
              </div>
            )
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-22 bg-cream section-glow relative overflow-hidden">
        <span className="watermark text-[170px] md:text-[260px] -top-8 right-[3%]" aria-hidden="true">Q.</span>
        <div className="relative max-w-[1200px] mx-auto px-6 md:px-11 grid grid-cols-1 md:grid-cols-[.8fr_1.2fr] gap-10 md:gap-14 items-start">
          <Reveal>
            <div className="eyebrow flex items-center gap-3 text-[11.5px] tracking-[.24em] uppercase font-bold text-gold after:content-[''] after:h-px after:w-[54px] after:bg-gold-light">
              Questions
            </div>
            <h2 className="font-serif text-3xl md:text-[36px] font-semibold tracking-tight mt-4 mb-4">
              We have <em className="italic foil">answers.</em>
            </h2>
            <p className="text-mut text-base leading-relaxed mb-6">
              Still not sure? Start with a free audit — no pitch, just your numbers.
            </p>
            <Link to="/contact" className="inline-block bg-ink text-ivory px-8 py-4 text-[13px] tracking-[.09em] uppercase font-semibold rounded-sm btn-lux hover:bg-gold hover:text-ink">
              Book a Growth Call
            </Link>
          </Reveal>
          <Reveal delay={80}>
            <div className="border-t border-hairline">
              {FAQS.slice(0, 5).map((f) => (
                <FaqItem key={f.q} q={f.q} a={f.a} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA — dark bookend, mirrors the hero */}
      <section className="relative overflow-hidden bg-ink text-ivory border-t border-gold/20">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-grain" aria-hidden="true" />
        <Reveal className="relative max-w-[1200px] mx-auto px-6 md:px-11 text-center py-16 md:py-24">
          <h2 className="font-serif text-3xl md:text-[42px] font-semibold tracking-tight mb-4">
            Let&rsquo;s go find your <em className="italic foil">missing patients.</em>
          </h2>
          <p className="text-ivory/70 text-[16.5px] max-w-[52ch] mx-auto mb-7">
            A free audit of your ads, your phones, and your website. You get the findings whether or not you hire us.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-gradient-to-br from-gold-light to-gold text-ink px-8 py-4 text-[13px] tracking-[.09em] uppercase font-semibold rounded-sm btn-lux hover:brightness-110"
          >
            Book a Growth Call
          </Link>
        </Reveal>
      </section>
    </>
  )
}

function StripItem({ strong, label }) {
  return (
    <Reveal className="group p-7 text-center border-r border-hairline last:border-r-0 [&:nth-child(2)]:border-r md:[&:nth-child(2)]:border-r transition-colors duration-500 hover:bg-white">
      <b className="font-serif text-2xl md:text-[30px] font-semibold tracking-tight block foil transition-transform duration-500 ease-luxe group-hover:-translate-y-0.5">{strong}</b>
      <span className="block text-[11px] tracking-[.12em] uppercase text-mut font-semibold mt-2">{label}</span>
    </Reveal>
  )
}

function SectionHead({ title, sub }) {
  return (
    <div className="flex flex-col md:flex-row justify-between items-baseline gap-6 mb-9 pb-5 border-b border-hairline">
      <h2 className="font-serif text-3xl md:text-[42px] font-semibold tracking-tight leading-tight">{title}</h2>
      <p className="text-mut text-[15px] max-w-[34ch] leading-relaxed">{sub}</p>
    </div>
  )
}

function MathCard({ stat, title, body }) {
  return (
    <div className="group pearl-sheen p-8 border-r border-hairline last:border-r-0 bg-white border-b md:border-b-0 transition-colors duration-500 hover:bg-ivory">
      <b className="block font-serif text-4xl font-semibold tracking-tight foil leading-none">{stat}</b>
      <h3 className="text-[15px] font-bold mt-4 mb-2 tracking-wide">{title}</h3>
      <p className="text-sm text-mut leading-relaxed">{body}</p>
    </div>
  )
}

function Stat({ value, label }) {
  return (
    <div>
      <b className="block font-serif text-3xl font-semibold text-gold-light tracking-tight">{value}</b>
      <span className="block text-xs tracking-wide uppercase text-ivory/55 font-medium mt-1">{label}</span>
    </div>
  )
}

function FaqItem({ q, a }) {
  return (
    <details className="border-b border-hairline group" open={q === 'Who do you work best with?'}>
      <summary className="list-none cursor-pointer py-5 font-serif text-lg font-semibold tracking-tight flex justify-between items-center gap-5">
        {q}
        <span className="caret text-2xl font-normal text-gold flex-none transition-transform">+</span>
      </summary>
      <p className="pb-6 pr-10 text-[15.5px] text-mut leading-relaxed">{a}</p>
    </details>
  )
}
