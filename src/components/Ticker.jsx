import { SERVICES } from '../data/content.js'

const ITEMS = SERVICES.map((s) => s.name)

export default function Ticker() {
  const loop = [...ITEMS, ...ITEMS]
  return (
    <div className="bg-ink text-cream overflow-hidden relative [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className="flex w-max py-[11px] animate-marquee motion-reduce:animate-none">
        {loop.map((item, i) => (
          <span
            key={i}
            className="text-xs tracking-[.16em] uppercase font-semibold flex items-center text-cream/85 px-6 after:content-['✦'] after:text-gold-light after:text-[9px] after:ml-12"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
