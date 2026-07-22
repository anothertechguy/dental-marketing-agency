import Seo from '../components/Seo.jsx'
import Reveal from '../components/Reveal.jsx'
import { TEAM_ROLES, CREDENTIALS } from '../data/content.js'

export default function Team() {
  return (
    <>
      <Seo title="Team" description="The team behind My Million Dollar Practice: strategy, media buying, production, and systems, in-house." />
      <section className="py-16 md:py-24">
        <div className="max-w-[900px] mx-auto px-6 md:px-11">
          <Reveal>
            <div className="eyebrow flex items-center gap-3 text-[11.5px] tracking-[.24em] uppercase font-bold text-gold after:content-[''] after:h-px after:w-[54px] after:bg-gold-light">
              Who runs your account
            </div>
            <h1 className="font-serif text-4xl md:text-[52px] font-semibold tracking-tight mt-5 mb-6">
              Who actually does the work.
            </h1>
            <p className="text-mut text-lg leading-relaxed max-w-[60ch]">
              Four disciplines, in-house. You&rsquo;ll know every one of them by name once you&rsquo;re a client —
              not a rotating cast from an account-management queue.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-14">
            {TEAM_ROLES.map((t, i) => (
              <Reveal key={t.name} delay={i * 60} className="card-lux border border-hairline rounded-md p-8 bg-white">
                <h3 className="font-serif text-xl font-semibold mb-3">{t.name}</h3>
                <p className="text-mut leading-relaxed">{t.desc}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200} className="mt-14">
            <h2 className="font-serif text-2xl font-semibold mb-5">Background</h2>
            <div className="flex flex-wrap gap-2.5 mb-7">
              {CREDENTIALS.map((c) => (
                <span key={c} className="border border-hairline bg-cream rounded-sm px-4 py-2.5 text-xs tracking-[.04em] uppercase font-semibold text-espresso">
                  {c}
                </span>
              ))}
            </div>
            <p className="text-mut leading-relaxed max-w-[74ch]">
              The people running your account came out of enterprise technology and risk management, not a
              marketing bootcamp. That background shapes how we work: we&rsquo;d rather fix the front desk before
              spending a dollar of your ad budget, and we put the ugly months in the report alongside the good
              ones. Systems that handle patient data are built to HIPAA standards from day one, with a signed
              Business Associate Agreement before anything touches a real patient record.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
