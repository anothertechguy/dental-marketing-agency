import { useState } from 'react'
import Seo from '../components/Seo.jsx'
import Reveal from '../components/Reveal.jsx'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // NOTE for Claude Code / dev: wire this to your form backend of choice
    // (Netlify Forms, a GoHighLevel webhook, Formspree, etc). See README.
    setSubmitted(true)
  }

  return (
    <>
      <Seo title="Book a Growth Call" description="Book a free practice audit and growth call with My Million Dollar Practice." />
      <section className="py-16 md:py-24">
        <div className="max-w-[1100px] mx-auto px-6 md:px-11 grid grid-cols-1 md:grid-cols-2 gap-14 items-start">
          <Reveal>
            <div className="eyebrow flex items-center gap-3 text-[11.5px] tracking-[.24em] uppercase font-bold text-gold after:content-[''] after:h-px after:w-[54px] after:bg-gold-light">
              Free practice audit
            </div>
            <h1 className="font-serif text-4xl md:text-[48px] font-semibold tracking-tight mt-5 mb-6 leading-[1.08]">
              Let&rsquo;s find your <em className="italic foil">missing patients.</em>
            </h1>
            <p className="text-mut text-lg leading-relaxed max-w-[46ch] mb-8">
              Tell us about your practice. We&rsquo;ll audit your ads, your phones, and your website, and send you
              real numbers — whether or not you become a client.
            </p>
            <ul className="flex flex-col gap-3 text-sm text-espresso">
              <li className="flex gap-2.5"><span className="text-gold font-bold">✓</span> No pitch on the first call — just your numbers</li>
              <li className="flex gap-2.5"><span className="text-gold font-bold">✓</span> Month-to-month if you do become a client</li>
              <li className="flex gap-2.5"><span className="text-gold font-bold">✓</span> Response within one business day</li>
            </ul>
          </Reveal>

          <Reveal delay={80} className="bg-white border border-hairline rounded-md p-8 shadow-card">
            {submitted ? (
              <div className="py-10 text-center">
                <p className="font-serif text-2xl font-semibold mb-2">Thank you.</p>
                <p className="text-mut">We&rsquo;ll be in touch within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <Field label="Full name" id="name" type="text" required />
                <Field label="Practice name" id="practice" type="text" required />
                <Field label="Email" id="email" type="email" required />
                <Field label="Phone" id="phone" type="tel" required />
                <div>
                  <label htmlFor="message" className="block text-xs tracking-[.06em] uppercase text-mut font-semibold mb-2">
                    What&rsquo;s going on with your marketing right now? (optional)
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full border border-hairline rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-ink text-ivory px-8 py-4 text-[13px] tracking-[.09em] uppercase font-semibold rounded-sm btn-lux hover:bg-gold hover:text-ink"
                >
                  Request my free audit
                </button>
                <p className="text-xs text-mut leading-relaxed">
                  By submitting, you agree to be contacted about your practice audit. We don&rsquo;t sell or share
                  your information.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  )
}

function Field({ label, id, type, required }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs tracking-[.06em] uppercase text-mut font-semibold mb-2">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        className="w-full border border-hairline rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-colors"
      />
    </div>
  )
}
