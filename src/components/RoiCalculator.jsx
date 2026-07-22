import { useEffect, useRef, useState } from 'react'

// Published dental-industry benchmarks (see /pricing "The Math" for sources).
const MISS_RATE = 0.2 // ~20% of new-patient calls go unanswered
const NO_RETURN = 0.78 // 78% of voicemail callers never call back
const BOOK_RATE = 0.7 // a healthy front desk books ~70% of answered calls

function money(n) {
  return '$' + Math.round(n).toLocaleString('en-US')
}

export default function RoiCalculator({ id = 'calculator' }) {
  const [calls, setCalls] = useState(80)
  const [ltv, setLtv] = useState(5000)
  const [display, setDisplay] = useState(0)
  const rafRef = useRef(null)
  const currentRef = useRef(0)
  const firedRef = useRef(false)
  const panelRef = useRef(null)

  const lostPatients = calls * 12 * MISS_RATE * NO_RETURN * BOOK_RATE
  const lostRevenue = lostPatients * ltv

  const animateTo = (target) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    if (reduce) {
      currentRef.current = target
      setDisplay(target)
      return
    }
    const start = currentRef.current
    const t0 = performance.now()
    const dur = 650
    const step = (ts) => {
      const p = Math.min((ts - t0) / dur, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      const val = start + (target - start) * eased
      currentRef.current = val
      setDisplay(val)
      if (p < 1) rafRef.current = requestAnimationFrame(step)
    }
    rafRef.current = requestAnimationFrame(step)
  }

  useEffect(() => {
    animateTo(lostRevenue)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [calls, ltv])

  useEffect(() => {
    const el = panelRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !firedRef.current) {
            firedRef.current = true
            currentRef.current = 0
            setDisplay(0)
            animateTo(lostRevenue)
          }
        })
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      id={id}
      ref={panelRef}
      className="relative bg-white text-ink border border-hairline rounded-md p-7 shadow-card before:content-[''] before:absolute before:inset-[9px] before:border before:border-gold/35 before:rounded-sm before:pointer-events-none"
    >
      <div className="relative flex justify-between items-center pb-4 border-b border-hairline">
        <strong className="font-serif text-lg font-semibold">The cost of a missed call</strong>
        <span className="flex items-center gap-2 text-[10.5px] tracking-[.14em] uppercase font-bold text-gold">
          <i className="w-1.5 h-1.5 rounded-full bg-gold animate-pulseDot" aria-hidden="true" />
          Live
        </span>
      </div>

      <div className="relative pt-5">
        <div className="flex justify-between items-baseline mb-2.5">
          <label htmlFor="calls" className="text-xs tracking-[.06em] uppercase text-mut font-semibold">
            New-patient calls / month
          </label>
          <output htmlFor="calls" className="font-serif text-lg font-semibold tabular-nums">
            {calls}
          </output>
        </div>
        <input
          id="calls"
          type="range"
          min={20}
          max={200}
          step={5}
          value={calls}
          onChange={(e) => setCalls(Number(e.target.value))}
        />
      </div>

      <div className="relative pt-5">
        <div className="flex justify-between items-baseline mb-2.5">
          <label htmlFor="ltv" className="text-xs tracking-[.06em] uppercase text-mut font-semibold">
            Patient lifetime value
          </label>
          <output htmlFor="ltv" className="font-serif text-lg font-semibold tabular-nums">
            {money(ltv)}
          </output>
        </div>
        <input
          id="ltv"
          type="range"
          min={2000}
          max={10000}
          step={500}
          value={ltv}
          onChange={(e) => setLtv(Number(e.target.value))}
        />
      </div>

      <div className="relative pt-6 pb-1 border-t border-hairline mt-6 text-center">
        <em className="not-italic text-[11px] tracking-[.16em] uppercase text-mut font-bold">
          Lifetime revenue lost each year
        </em>
        <b className="block font-serif text-5xl font-semibold tracking-tight mt-2.5 tabular-nums text-ink">
          <span className="text-gold">$</span>
          {Math.max(0, Math.round(display)).toLocaleString('en-US')}
        </b>
      </div>

      <div className="relative border-t border-hairline mt-5 pt-4 flex flex-col gap-2.5">
        <Row label="Calls the average practice misses" value="20%" />
        <Row label="Voicemail callers who never call back" value="78%" />
        <Row label="Patients lost per year" value={`${Math.round(lostPatients)} patients`} highlight />
      </div>

      <p className="relative text-[11px] text-[#9A9082] mt-4 leading-relaxed text-center">
        Published dental industry benchmarks — not a projection of your results.
      </p>
    </div>
  )
}

function Row({ label, value, highlight }) {
  return (
    <div className="flex justify-between text-[13.5px]">
      <span className="text-mut">{label}</span>
      <b className={`font-bold tabular-nums ${highlight ? 'text-gold' : ''}`}>{value}</b>
    </div>
  )
}
