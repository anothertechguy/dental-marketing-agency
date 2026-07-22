import { useRef, useCallback } from 'react'

/**
 * Wraps children in a mouse-tracking 3D tilt with a gold glare that follows
 * the cursor. Subtle by design (maxTilt ~4deg) — reads as depth, not a gimmick.
 * Falls back to static under prefers-reduced-motion (see index.css .tilt rules).
 */
export default function Tilt({ children, maxTilt = 4, className = '' }) {
  const ref = useRef(null)

  const onMove = useCallback(
    (e) => {
      const el = ref.current
      if (!el) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      el.classList.add('tilting')
      el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * maxTilt * 2}deg) rotateY(${(px - 0.5) * maxTilt * 2}deg) translateY(-2px)`
      el.style.setProperty('--glare-x', `${px * 100}%`)
      el.style.setProperty('--glare-y', `${py * 100}%`)
    },
    [maxTilt]
  )

  const onLeave = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.classList.remove('tilting')
    el.style.transform = ''
  }, [])

  return (
    <div ref={ref} className={`tilt relative ${className}`} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
      <div className="tilt-glare rounded-[inherit]" aria-hidden="true" />
    </div>
  )
}
