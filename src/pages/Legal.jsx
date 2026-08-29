import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import Reveal from '../components/Reveal.jsx'

// Shared layout for the legal pages. Content is deliberately plain-spoken and
// scoped to what the site actually does today (a contact form + static
// content). When analytics or ad pixels go live, update the Privacy sections
// marked below — and have counsel review before any paid traffic runs.

const UPDATED = 'July 2026'

function LegalLayout({ title, intro, sections }) {
  return (
    <>
      <Seo title={title} description={`${title} for My Million Dollar Practice.`} />
      <section className="py-16 md:py-22 section-glow">
        <div className="max-w-[760px] mx-auto px-6 md:px-11">
          <Reveal>
            <div className="eyebrow flex items-center gap-3 text-[11.5px] tracking-[.24em] uppercase font-bold text-gold after:content-[''] after:h-px after:w-[54px] after:bg-gold-light">
              Legal
            </div>
            <h1 className="font-serif text-4xl md:text-[48px] font-semibold tracking-tight mt-5 mb-3">{title}</h1>
            <p className="text-sm text-mut mb-8">Last updated: {UPDATED}</p>
            <p className="text-mut text-[16.5px] leading-relaxed mb-10">{intro}</p>
            <div className="flex flex-col gap-8">
              {sections.map((s) => (
                <div key={s.h}>
                  <h2 className="font-serif text-xl font-semibold mb-2.5">{s.h}</h2>
                  {s.p.map((para, i) => (
                    <p key={i} className="text-mut text-[15px] leading-relaxed mb-3">
                      {para}
                    </p>
                  ))}
                </div>
              ))}
            </div>
            <p className="text-mut text-[15px] leading-relaxed mt-10 pt-6 border-t border-hairline">
              Questions about this policy? Reach us through the{' '}
              <Link to="/contact" className="text-gold font-semibold hover:text-gold-light transition-colors">
                contact page
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}

export function Privacy() {
  return (
    <LegalLayout
      title="Privacy Policy"
      intro="This policy describes what information My Million Dollar Practice collects through this website, how it's used, and the choices you have. The short version: we collect what you send us through the contact form, we use it to respond to you, and we don't sell it."
      sections={[
        {
          h: 'Information we collect',
          p: [
            'When you submit our contact form, we collect the information you provide: your name, practice name, email address, phone number, and anything you write in the message field.',
            'Like most websites, our hosting infrastructure may log basic technical information such as IP address, browser type, and pages visited. If we enable website analytics or advertising measurement in the future, those tools may use cookies or similar technologies — this policy will be updated before that happens, and any required consent will be requested.',
          ],
        },
        {
          h: 'How we use it',
          p: [
            'We use contact-form information to respond to your inquiry, prepare the practice audit you requested, and follow up about our services. That’s the purpose you gave it to us for, and that’s what it’s used for.',
          ],
        },
        {
          h: 'What we don’t do',
          p: [
            'We do not sell your personal information, and we do not share it with third parties for their own marketing.',
            'This website is a marketing site for our agency. It does not collect patient health information, and nothing you submit here should include patient records or protected health information.',
          ],
        },
        {
          h: 'Service providers',
          p: [
            'We use reputable third-party providers to operate this site and our business — such as website hosting, form processing, scheduling, and customer-relationship tools. These providers process information on our behalf and are not permitted to use it for their own purposes.',
          ],
        },
        {
          h: 'Your choices and rights',
          p: [
            'You can ask us to correct or delete the information you’ve submitted at any time via the contact page, and we’ll honor the request unless we’re required to retain it. Depending on where you live, you may have additional rights under state privacy laws; requests can be made the same way.',
          ],
        },
        {
          h: 'Changes',
          p: [
            'If our practices change — for example, when analytics or advertising tools are added — we’ll update this policy and revise the date at the top before those changes take effect.',
          ],
        },
      ]}
    />
  )
}

export function Terms() {
  return (
    <LegalLayout
      title="Terms of Use"
      intro="These terms cover your use of this website. Client engagements are governed by their own written agreements — nothing on this site creates a client relationship by itself."
      sections={[
        {
          h: 'Informational content',
          p: [
            'The content on this site — including benchmark figures, calculators, and articles — is provided for general information. Benchmark numbers are published dental-industry averages, not measurements of your practice and not a projection or guarantee of your results. The missed-call calculator is an illustration built on those published averages.',
          ],
        },
        {
          h: 'No guarantees',
          p: [
            'Marketing outcomes depend on factors outside any agency’s control — your market, your capacity, your team, and your follow-through. Nothing on this site is a guarantee of revenue, patient volume, rankings, or return on ad spend.',
          ],
        },
        {
          h: 'Client work and trademarks',
          p: [
            'Client work is shown with permission. Client names and practice names belong to their respective owners; showcasing an engagement does not imply a client endorses every service we offer.',
            'The My Million Dollar Practice name, logo, and site content belong to us. Don’t reproduce site content commercially without permission.',
          ],
        },
        {
          h: 'Acceptable use',
          p: [
            'Don’t misuse the site: no scraping at abusive volumes, no attempting to breach or probe our infrastructure, and no submitting false or deceptive information through our forms.',
          ],
        },
        {
          h: 'Limitation of liability',
          p: [
            'To the fullest extent permitted by law, we are not liable for damages arising from your use of this website or reliance on its informational content. Your sole remedy for dissatisfaction with the site is to stop using it.',
          ],
        },
        {
          h: 'Governing law',
          p: [
            'These terms are governed by the laws of the United States and the state in which My Million Dollar Practice operates, without regard to conflict-of-law rules.',
          ],
        },
      ]}
    />
  )
}
