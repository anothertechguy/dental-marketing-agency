import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import Reveal from '../components/Reveal.jsx'
import { MARKET_BENCHMARKS as MB, FAQS } from '../data/content.js'

const TIERS = [
  {
    name: 'Core',
    price: '$1,500',
    per: '/mo',
    desc: 'For a practice that needs the leak fixed before it spends another dollar on ads.',
    features: ['AI front desk (24/7 answering + missed-call recovery)', 'Call tracking and monthly reporting', 'Google Business Profile & local SEO foundation', 'Month-to-month, no contract'],
  },
  {
    name: 'Scale',
    price: '$2,500',
    per: '/mo',
    desc: 'Core, plus active patient acquisition and content running every month.',
    features: ['Everything in Core', 'Google & Meta ads management (ad spend billed separately)', 'Monthly social content calendar', 'Dedicated strategist, monthly review call'],
    highlight: true,
  },
  {
    name: 'Elevate',
    price: '$5,000',
    per: '/mo',
    desc: 'The full stack — including the on-site production crew that makes everything else convert better.',
    features: ['Everything in Scale', 'Semi-annual on-site photo & video shoot', 'Website build or full conversion optimization', 'Priority strategist access'],
  },
]

export default function Pricing() {
  return (
    <>
      <Seo title="Pricing" description="Transparent, month-to-month pricing for dental and medical practice marketing. No long-term contracts. Ad spend billed separately from management fees." />

      <section className="py-16 md:py-22">
        <div className="max-w-[1200px] mx-auto px-6 md:px-11">
          <Reveal>
            <div className="eyebrow flex items-center gap-3 text-[11.5px] tracking-[.24em] uppercase font-bold text-gold after:content-[''] after:h-px after:w-[54px] after:bg-gold-light">
              Pricing
            </div>
            <h1 className="font-serif text-4xl md:text-[52px] font-semibold tracking-tight mt-5 mb-6 max-w-[18ch]">
              No hype. Just the math.
            </h1>
            <p className="text-mut text-lg leading-relaxed max-w-[64ch]">
              Almost no agency in this market will show you a price before a sales call. We will. Typical 2026
              dental marketing retainers run $1,500 to $10,000+ a month depending on scope, and most serious
              multi-channel programs land between ${MB.retainerTypicalLow.toLocaleString()} and $
              {MB.retainerTypicalHigh.toLocaleString()}. Ours are below — ad spend and any production travel are
              billed separately and transparently, never buried in the retainer.
            </p>
          </Reveal>

          {/* THE MATH */}
          <div className="grid grid-cols-1 md:grid-cols-3 border border-hairline mt-14">
            <MathCard stat={`$${MB.cpaLow}–${MB.cpaHigh}`} title="Cost per new patient" body={`Well-run Google Ads for general dentistry. Mature local SEO brings it toward $${MB.cpaSeoLow}–${MB.cpaSeoHigh}.`} />
            <MathCard stat={`$${MB.ltvFloor.toLocaleString()}+`} title="Patient lifetime value" body="What a retained patient is worth over 8–10 years. We model on the low end." gold />
            <MathCard stat={MB.minHealthyRatio} title="The ratio that matters" body="Lifetime value to acquisition cost. Below this, growth stops paying for itself." />
          </div>
          <Reveal delay={80}>
            <p className="mt-6 text-sm text-mut leading-relaxed max-w-[80ch]">
              <b className="text-ink font-bold">On return:</b> a new patient typically returns roughly{' '}
              {MB.year1MultipleLow}–{MB.year1MultipleHigh}× your acquisition cost in year one, and{' '}
              {MB.lifetimeMultiple} across their lifetime. The smarter number to judge any agency on isn&rsquo;t
              retainer size — it&rsquo;s cost per accepted case.
            </p>
          </Reveal>

          {/* TIERS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            {TIERS.map((t, i) => (
              <Reveal
                key={t.name}
                delay={i * 60}
                className={`card-lux rounded-md p-8 flex flex-col border ${
                  t.highlight ? 'border-gold bg-white shadow-gold-glow md:-translate-y-2' : 'border-hairline bg-white'
                }`}
              >
                {t.highlight && (
                  <span className="self-start mb-4 text-[10.5px] tracking-[.12em] uppercase font-bold text-gold bg-cream px-3 py-1.5 rounded-full">
                    Most popular
                  </span>
                )}
                <h3 className="font-serif text-2xl font-semibold mb-1">{t.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="font-serif text-4xl font-semibold foil">{t.price}</span>
                  <span className="text-mut text-sm">{t.per}</span>
                </div>
                <p className="text-sm text-mut leading-relaxed mb-6">{t.desc}</p>
                <ul className="flex flex-col gap-3 mb-8 flex-1">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-espresso">
                      <span className="text-gold font-bold mt-0.5">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`text-center px-6 py-3.5 text-[13px] tracking-[.09em] uppercase font-semibold rounded-sm btn-lux ${
                    t.highlight ? 'bg-ink text-ivory hover:bg-gold hover:text-ink' : 'border border-ink text-ink hover:bg-ink hover:text-ivory'
                  }`}
                >
                  Book a Growth Call
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal delay={220}>
            <p className="text-center text-sm text-mut mt-8">
              Ad spend is billed separately and directly to your accounts, which you own. Every tier is month-to-month.
              Any of our <Link to="/services" className="text-gold font-semibold hover:text-gold-light transition-colors">fourteen systems</Link>{' '}
              — SEO, reactivation, reputation, brand design, and the rest — can be added to any tier; we&rsquo;ll scope it on the call.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-cream border-t border-hairline">
        <div className="max-w-[760px] mx-auto px-6 md:px-11">
          <Reveal>
            <h2 className="font-serif text-3xl font-semibold tracking-tight mb-8">Contract & ownership questions</h2>
            <div className="border-t border-hairline">
              {FAQS.filter((f) => f.q.toLowerCase().includes('contract') || f.q.toLowerCase().includes('own')).map((f) => (
                <details key={f.q} className="border-b border-hairline">
                  <summary className="list-none cursor-pointer py-5 font-serif text-lg font-semibold tracking-tight flex justify-between items-center gap-5">
                    {f.q}
                    <span className="caret text-2xl font-normal text-gold flex-none transition-transform">+</span>
                  </summary>
                  <p className="pb-6 pr-10 text-[15.5px] text-mut leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

function MathCard({ stat, title, body, gold }) {
  return (
    <div className="p-8 border-r border-hairline last:border-r-0 bg-white border-b md:border-b-0">
      <b className={`block font-serif text-4xl font-semibold tracking-tight leading-none ${gold ? 'foil' : 'text-ink'}`}>{stat}</b>
      <h3 className="text-[15px] font-bold mt-4 mb-2 tracking-wide">{title}</h3>
      <p className="text-sm text-mut leading-relaxed">{body}</p>
    </div>
  )
}
