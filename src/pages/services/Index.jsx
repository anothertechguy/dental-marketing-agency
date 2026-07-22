import { Link } from 'react-router-dom'
import Seo from '../../components/Seo.jsx'
import Reveal from '../../components/Reveal.jsx'
import { SERVICE_CATEGORIES } from '../../data/content.js'

export default function ServicesIndex() {
  return (
    <>
      <Seo
        title="Services"
        description="Fourteen growth systems for dental practices: ads, SEO, lead gen, AI front desk and chat, automation, reactivation, media, video, social, brand, websites, reviews, and email."
      />
      <section className="py-16 md:py-24 section-glow relative overflow-hidden">
        <span className="watermark text-[150px] md:text-[230px] top-6 right-[3%]" aria-hidden="true">14</span>
        <div className="relative max-w-[1200px] mx-auto px-6 md:px-11">
          <Reveal>
            <div className="eyebrow flex items-center gap-3 text-[11.5px] tracking-[.24em] uppercase font-bold text-gold after:content-[''] after:h-px after:w-[54px] after:bg-gold-light">
              What we run for you
            </div>
            <h1 className="font-serif text-4xl md:text-[52px] font-semibold tracking-tight mt-5 mb-5 max-w-[22ch]">
              Fourteen systems. <em className="italic foil">One</em> team.
            </h1>
            <p className="text-mut text-lg max-w-[58ch] leading-relaxed">
              Everything a practice needs to dominate its market, under one roof — each system stands alone, or
              runs together as one growth engine. No junior account manager you&rsquo;ve never met. No invoice you
              can&rsquo;t decode.
            </p>
          </Reveal>

          {SERVICE_CATEGORIES.map((cat, ci) => (
            <div key={cat.slug} className="mt-16">
              <Reveal>
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 pb-4 border-b border-hairline mb-7">
                  <h2 className="font-serif text-2xl md:text-[30px] font-semibold tracking-tight">
                    <span className="foil italic mr-3">{String(ci + 1).padStart(2, '0')}</span>
                    {cat.name}
                  </h2>
                  <p className="text-mut text-[14.5px]">{cat.tagline}</p>
                </div>
              </Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {cat.items.map((s, i) => (
                  <Reveal key={s.slug} delay={i * 70}>
                    <Link
                      to={`/services/${s.slug}`}
                      className="group card-lux corner-frame pearl-sheen flex flex-col h-full border border-hairline rounded-md p-7 bg-white"
                    >
                      <div className="gilded text-[19px] mb-5" aria-hidden="true">
                        {s.icon}
                      </div>
                      <h3 className="font-serif text-lg font-semibold leading-snug mb-2 group-hover:text-gold transition-colors duration-500">
                        {s.name}
                      </h3>
                      <p className="text-[13px] text-mut leading-relaxed mb-5 flex-1">{s.short}</p>
                      <span className="text-[11.5px] tracking-[.1em] uppercase font-bold text-gold inline-flex items-center gap-1.5">
                        Explore
                        <span aria-hidden="true" className="transition-transform duration-500 ease-luxe group-hover:translate-x-1">→</span>
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}

          <Reveal delay={120}>
            <div className="mt-20 border border-hairline rounded-md bg-ink text-ivory relative overflow-hidden p-10 md:p-14 text-center">
              <div className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_at_50%_-20%,rgba(216,180,94,.16),transparent_60%)]" />
              <h2 className="relative font-serif text-3xl md:text-[38px] font-semibold tracking-tight mb-4">
                Not sure where the leak is? <em className="italic foil">We&rsquo;ll find it.</em>
              </h2>
              <p className="relative text-ivory/75 text-[16px] max-w-[54ch] mx-auto mb-8">
                The free audit looks at your ads, your phones, your website, and your reviews — and tells you which
                of these systems would move your number first. No pitch, just findings.
              </p>
              <Link
                to="/contact"
                className="relative inline-block bg-gradient-to-br from-gold-light to-gold text-ink px-8 py-4 text-[13px] tracking-[.09em] uppercase font-semibold rounded-sm btn-lux hover:brightness-110"
              >
                Book a Growth Call
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
