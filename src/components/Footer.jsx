import { Link } from 'react-router-dom'
import { SERVICE_CATEGORIES } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="bg-ivory border-t border-hairline pt-14 pb-8">
      <div className="max-w-[1200px] mx-auto px-6 md:px-11">
        <div className="grid grid-cols-1 md:grid-cols-[1.3fr_2.4fr] gap-10 lg:gap-14">
          <div>
            <Link to="/" className="flex items-center gap-3 font-serif font-semibold text-lg text-ink">
              <span className="w-8 h-8 rounded-lg flex-none grid place-items-center bg-gradient-to-br from-espresso to-ink text-gold-light font-serif text-base border border-gold">
                M
              </span>
              Million Dollar Practice
            </Link>
            <p className="text-sm text-mut leading-relaxed mt-4 max-w-[34ch]">
              The growth team for dental and medical practices. Fourteen systems — ads, SEO, AI, automation,
              production, and web — under one roof. No long-term contracts.
            </p>
            <ul className="flex flex-col gap-2.5 text-sm text-mut mt-6">
              <li><Link to="/case-study" className="hover:text-gold transition-colors">Case study</Link></li>
              <li><Link to="/pricing" className="hover:text-gold transition-colors">Pricing</Link></li>
              <li><Link to="/blog" className="hover:text-gold transition-colors">Insights</Link></li>
              <li><Link to="/team" className="hover:text-gold transition-colors">The team</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Free practice audit</Link></li>
            </ul>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICE_CATEGORIES.map((cat) => (
              <div key={cat.slug}>
                <h4 className="text-[11px] font-bold tracking-[.14em] uppercase text-espresso mb-4">{cat.name}</h4>
                <ul className="flex flex-col gap-2.5 text-[13.5px] text-mut">
                  {cat.items.map((s) => (
                    <li key={s.slug}>
                      <Link to={`/services/${s.slug}`} className="hover:text-gold transition-colors">
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-11 pt-6 border-t border-hairline flex flex-col md:flex-row justify-between gap-5">
          <p className="text-xs text-[#9A9082] max-w-[66ch] leading-relaxed">
            © {new Date().getFullYear()} My Million Dollar Practice. Benchmark figures cited throughout this site
            are published dental industry averages and are not a projection of your results. Nothing here is a
            guarantee of revenue or patient volume. Client work shown with permission.
          </p>
          <p className="text-xs text-mut whitespace-nowrap">
            <Link to="/contact" className="hover:text-gold">Privacy</Link> · <Link to="/contact" className="hover:text-gold">Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
