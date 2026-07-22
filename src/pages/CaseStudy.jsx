import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import Reveal from '../components/Reveal.jsx'

export default function CaseStudy() {
  return (
    <>
      <Seo
        title="Featured Work: Smiles by Dr. Heavenly"
        description="How My Million Dollar Practice designed and built SmilesByDrHeavenly.com — the digital home of one of the most visible dental practices in the country."
      />

      <section className="bg-ink text-ivory relative overflow-hidden">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-grain" aria-hidden="true" />
        <div className="relative max-w-[1000px] mx-auto px-6 md:px-11 py-20 md:py-28">
          <Reveal>
            <div className="eyebrow flex items-center gap-3 text-[11.5px] tracking-[.24em] uppercase font-bold text-gold-light after:content-[''] after:h-px after:w-[54px] after:bg-gold-light/50">
              Featured work
            </div>
            <h1 className="font-serif text-4xl md:text-6xl font-semibold tracking-tight mt-5 mb-6 leading-[1.05]">
              Smiles by <em className="italic foil">Dr. Heavenly.</em>
            </h1>
            <p className="text-xl text-ivory/80 leading-relaxed max-w-[60ch]">
              Dr. Heavenly Kimes runs one of the most visible dental practices in the country. When it needed a
              digital home to match, we designed and built{' '}
              <span className="text-gold-light font-semibold">SmilesByDrHeavenly.com</span> — and she&rsquo;s
              allowed us to showcase the work here as our featured engagement.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-22 section-glow">
        <div className="max-w-[760px] mx-auto px-6 md:px-11">
          <Reveal>
            <div className="border-2 border-dashed border-gold/40 rounded-md p-8 bg-cream">
              <h2 className="font-serif text-2xl font-semibold mb-3">Results are being finalized</h2>
              <p className="text-mut leading-relaxed">
                We don&rsquo;t publish a number until it&rsquo;s real. The site is live and being measured on the
                things that matter for a practice website — load time, mobile experience, and how cleanly a
                visitor gets from landing to booking. Full before/after performance figures will be published here
                once the measurement window closes.
              </p>
              <p className="text-mut leading-relaxed mt-4">
                If you want the current numbers ahead of publication, ask for them directly on a growth call —
                we&rsquo;ll show the real dashboard.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100} className="mt-14">
            <h2 className="font-serif text-2xl font-semibold mb-5">What we built</h2>
            <ul className="flex flex-col gap-4">
              {[
                ['Design worthy of the name', 'A custom design built around her brand — not a dental template with a logo swapped in.'],
                ['Performance engineering', 'Fast, mobile-first architecture, because a slow site quietly taxes every dollar of marketing behind it.'],
                ['Search & AI-answer structure', 'Schema markup and content structured so the practice surfaces in local search and in the AI answers patients increasingly ask.'],
                ['A clear path to booked', 'Every page built around one job: getting the visitor from looking to booking.'],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-4 items-start border-b border-hairline pb-4">
                  <span className="text-gold font-bold mt-1">✓</span>
                  <div>
                    <span className="font-semibold">{t}.</span> <span className="text-mut">{d}</span>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={140} className="mt-10">
            <p className="text-mut leading-relaxed text-[15px]">
              This is our first showcased engagement, and it set the bar: every system we offer — from the AI
              front desk to on-site production — is delivered to the standard this build established. As more
              client work completes its measurement window, it will be published here alongside it.
            </p>
          </Reveal>

          <Reveal delay={180} className="mt-14 text-center">
            <Link
              to="/contact"
              className="inline-block bg-ink text-ivory px-8 py-4 text-[13px] tracking-[.09em] uppercase font-semibold rounded-sm btn-lux hover:bg-gold hover:text-ink"
            >
              Ask for the current numbers
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
