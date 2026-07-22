import { Link } from 'react-router-dom'
import Seo from './Seo.jsx'
import Reveal from './Reveal.jsx'
import { SERVICES } from '../data/content.js'

export default function ServicePageLayout({
  slug,
  eyebrow,
  title,
  subhead,
  metaDescription,
  problem,
  features, // [{title, body}]
  included, // [string]
  faqs, // [{q,a}]
  siblingSlugs = [],
}) {
  const siblings = SERVICES.filter((s) => siblingSlugs.includes(s.slug))
  const icon = SERVICES.find((s) => s.slug === slug)?.icon

  return (
    <>
      <Seo title={title} description={metaDescription} />

      {/* HERO */}
      <section className="py-16 md:py-22 border-b border-hairline section-glow relative overflow-hidden">
        {icon && (
          <span className="watermark not-italic text-[200px] md:text-[300px] top-2 right-[4%]" aria-hidden="true">
            {icon}
          </span>
        )}
        <div className="relative max-w-[900px] mx-auto px-6 md:px-11">
          <Reveal>
            <div className="eyebrow flex items-center gap-3 text-[11.5px] tracking-[.24em] uppercase font-bold text-gold after:content-[''] after:h-px after:w-[54px] after:bg-gold-light">
              {eyebrow}
            </div>
            <h1 className="font-serif text-4xl md:text-[54px] font-semibold tracking-tight mt-5 mb-6 leading-[1.05]">
              {title}
            </h1>
            <p className="text-mut text-lg md:text-xl leading-relaxed max-w-[54ch]">{subhead}</p>
            <div className="flex gap-3.5 mt-8 flex-wrap">
              <Link to="/contact" className="bg-ink text-ivory px-8 py-4 text-[13px] tracking-[.09em] uppercase font-semibold rounded-sm btn-lux hover:bg-gold hover:text-ink">
                Book a Growth Call
              </Link>
              <Link to="/services" className="text-ink px-2 py-4 text-[13px] tracking-[.09em] uppercase font-bold border-b-2 border-gold">
                All services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROBLEM — dark band, mirrors the homepage hero */}
      {problem && (
        <section className="relative overflow-hidden bg-ink text-ivory py-16 md:py-20">
          <div className="hero-aurora" aria-hidden="true" />
          <div className="hero-grain" aria-hidden="true" />
          <span
            aria-hidden="true"
            className="absolute -top-8 left-1/2 -translate-x-[430px] font-serif foil text-[220px] leading-none opacity-40 select-none hidden md:block"
          >
            &ldquo;
          </span>
          <Reveal className="relative max-w-[760px] mx-auto px-6 md:px-11">
            <div className="text-[11px] tracking-[.22em] uppercase font-bold text-gold-light/80 mb-5">
              The problem we solve
            </div>
            <p className="text-xl md:text-2xl font-serif leading-relaxed text-ivory/90">{problem}</p>
            <div className="gold-rule mt-8 w-24" />
          </Reveal>
        </section>
      )}

      {/* FEATURES */}
      <section className="py-16 md:py-22">
        <div className="max-w-[1000px] mx-auto px-6 md:px-11 flex flex-col gap-14">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 60}>
              <div className="flex gap-6 items-start">
                <span className="font-serif italic text-3xl foil flex-none w-12">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-serif text-2xl font-semibold mb-3">{f.title}</h3>
                  <p className="text-mut leading-relaxed text-base max-w-[68ch]">{f.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      {included && included.length > 0 && (
        <section className="py-16 md:py-20 bg-cream border-y border-hairline">
          <div className="max-w-[900px] mx-auto px-6 md:px-11">
            <Reveal>
              <h2 className="font-serif text-3xl font-semibold tracking-tight mb-8">What&rsquo;s included</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-espresso">
                    <span className="text-gold font-bold mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      )}

      {/* FAQ */}
      {faqs && faqs.length > 0 && (
        <section className="py-16 md:py-20">
          <div className="max-w-[760px] mx-auto px-6 md:px-11">
            <Reveal>
              <h2 className="font-serif text-3xl font-semibold tracking-tight mb-6">Questions about this service</h2>
              <div className="border-t border-hairline">
                {faqs.map((f) => (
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
      )}

      {/* CROSS-LINKS */}
      {siblings.length > 0 && (
        <section className="py-14 bg-cream border-t border-hairline">
          <div className="max-w-[1000px] mx-auto px-6 md:px-11">
            <Reveal>
              <h2 className="font-serif text-2xl font-semibold tracking-tight mb-6">Pairs well with</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {siblings.map((s) => (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    className="card-lux border border-hairline rounded-md p-6 bg-white"
                  >
                    <h3 className="font-serif text-lg font-semibold mb-1.5">{s.name}</h3>
                    <p className="text-sm text-mut">{s.short}</p>
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* CTA — dark bookend */}
      <section className="relative overflow-hidden bg-ink text-ivory border-t border-gold/20 py-16 md:py-20">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-grain" aria-hidden="true" />
        <Reveal className="relative max-w-[1200px] mx-auto px-6 md:px-11 text-center">
          <h2 className="font-serif text-3xl md:text-[38px] font-semibold tracking-tight mb-4">
            Ready to see <em className="italic foil">your</em> numbers?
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
