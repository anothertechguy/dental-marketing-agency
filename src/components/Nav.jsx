import { useState, useRef, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { SERVICE_CATEGORIES } from '../data/content.js'

const LINKS = [
  { to: '/case-study', label: 'Case Study' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/blog', label: 'Insights' },
  { to: '/team', label: 'Team' },
]

export default function Nav() {
  const [open, setOpen] = useState(false) // mobile menu
  const [megaOpen, setMegaOpen] = useState(false) // desktop services dropdown
  const [mobileSvcOpen, setMobileSvcOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const closeTimer = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close everything on navigation
  useEffect(() => {
    setOpen(false)
    setMegaOpen(false)
    setMobileSvcOpen(false)
  }, [pathname])

  const enterMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setMegaOpen(true)
  }
  const leaveMega = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 140)
  }

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-md border-b transition-all duration-500 ease-luxe ${
        scrolled ? 'bg-ivory/95 border-gold/25 shadow-luxe' : 'bg-ivory/90 border-hairline'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-11 h-[74px] flex items-center justify-between gap-4">
        <Link to="/" className="flex-none whitespace-nowrap flex items-center gap-3 font-serif font-semibold text-xl tracking-tight text-ink">
          <span className="w-8 h-8 rounded-lg flex-none grid place-items-center bg-gradient-to-br from-espresso to-ink text-gold-light font-serif text-base border border-gold">
            M
          </span>
          Million Dollar Practice
        </Link>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 whitespace-nowrap text-[13px] tracking-[.06em] uppercase font-semibold text-mut">
          {/* SERVICES MEGA DROPDOWN */}
          <div className="relative" onMouseEnter={enterMega} onMouseLeave={leaveMega}>
            <NavLink
              to="/services"
              aria-expanded={megaOpen}
              className={({ isActive }) =>
                `link-lux inline-flex items-center gap-1.5 py-6 hover:text-gold transition-colors duration-300 ${
                  isActive || pathname.startsWith('/services') ? 'text-gold' : ''
                }`
              }
            >
              Services
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className={`transition-transform duration-300 ${megaOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              >
                <path d="M2 3.5l3 3 3-3" />
              </svg>
            </NavLink>

            {megaOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full w-[880px] max-w-[calc(100vw-32px)] pt-1">
                <div className="bg-ivory border border-hairline rounded-md shadow-luxe-lg overflow-hidden animate-dropIn">
                  <div className="gold-rule" />
                  <div className="grid grid-cols-4 gap-0 p-8">
                    {SERVICE_CATEGORIES.map((cat, ci) => (
                      <div
                        key={cat.slug}
                        className={`px-5 ${ci > 0 ? 'border-l border-hairline' : ''}`}
                      >
                        <div className="text-[10.5px] tracking-[.18em] uppercase font-bold text-gold mb-1.5 normal-nums">
                          {cat.name}
                        </div>
                        <p className="text-[11.5px] text-mut leading-snug mb-4 normal-case tracking-normal font-medium">
                          {cat.tagline}
                        </p>
                        <ul className="flex flex-col gap-2.5">
                          {cat.items.map((s) => (
                            <li key={s.slug}>
                              <Link
                                to={`/services/${s.slug}`}
                                className="group flex items-start gap-2.5 normal-case tracking-normal"
                              >
                                <span className="text-gold text-[13px] leading-[1.4] transition-transform duration-300 ease-luxe group-hover:-translate-y-px" aria-hidden="true">
                                  {s.icon}
                                </span>
                                <span>
                                  <span className="block text-[13.5px] font-semibold text-ink group-hover:text-gold transition-colors duration-300 leading-tight">
                                    {s.name}
                                  </span>
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-hairline bg-cream/60 px-8 py-4 flex items-center justify-between">
                    <span className="text-[12px] text-mut normal-case tracking-normal font-medium">
                      Fourteen systems. One team. One number that matters.
                    </span>
                    <Link
                      to="/services"
                      className="text-[11.5px] tracking-[.1em] uppercase font-bold text-ink hover:text-gold transition-colors inline-flex items-center gap-1.5"
                    >
                      All services <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `link-lux py-6 hover:text-gold transition-colors duration-300 ${isActive ? 'text-gold' : ''}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex flex-none items-center gap-5 whitespace-nowrap">
          <Link to="/contact" className="text-xs tracking-[.06em] uppercase font-semibold text-mut hover:text-ink">
            Client Login
          </Link>
          <Link
            to="/contact"
            className="bg-ink text-ivory px-5 py-3 text-xs tracking-[.09em] uppercase font-semibold rounded-sm btn-lux hover:bg-gold hover:text-ink"
          >
            Book a Call
          </Link>
        </div>

        <button
          className="lg:hidden text-ink"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="lg:hidden border-t border-hairline bg-ivory px-6 py-5 flex flex-col gap-4 max-h-[calc(100vh-74px)] overflow-y-auto animate-dropIn">
          <button
            onClick={() => setMobileSvcOpen((v) => !v)}
            aria-expanded={mobileSvcOpen}
            className="flex items-center justify-between text-sm font-semibold text-ink"
          >
            Services
            <span className={`text-gold text-xl leading-none transition-transform duration-300 ${mobileSvcOpen ? 'rotate-45' : ''}`}>+</span>
          </button>
          {mobileSvcOpen && (
            <div className="flex flex-col gap-5 pl-1 animate-dropIn">
              {SERVICE_CATEGORIES.map((cat) => (
                <div key={cat.slug}>
                  <div className="text-[10.5px] tracking-[.16em] uppercase font-bold text-gold mb-2.5">{cat.name}</div>
                  <ul className="flex flex-col gap-2.5 border-l border-hairline pl-4">
                    {cat.items.map((s) => (
                      <li key={s.slug}>
                        <Link to={`/services/${s.slug}`} className="text-[13.5px] text-espresso font-medium">
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <Link to="/services" className="text-[12px] tracking-[.08em] uppercase font-bold text-gold">
                All services →
              </Link>
            </div>
          )}
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} className="text-sm font-semibold text-ink">
              {l.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="mt-2 bg-ink text-ivory px-5 py-3 text-xs tracking-[.09em] uppercase font-semibold rounded-sm btn-lux text-center"
          >
            Book a Growth Call
          </Link>
        </div>
      )}
    </header>
  )
}
