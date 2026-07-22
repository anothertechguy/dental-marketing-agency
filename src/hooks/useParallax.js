import { useEffect, useRef } from 'react'

/**
 * Subtle scroll parallax: translates the element vertically as it moves
 * through the viewport. `speed` is the fraction of scroll distance applied
 * (0.06–0.12 reads as depth; more reads as seasickness). Disabled under
 * prefers-reduced-motion.
 */
export default function useParallax(speed = 0.08) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = null
    const update = () => {
      raf = null
      const r = el.getBoundingClientRect()
      const mid = r.top + r.height / 2 - window.innerHeight / 2
      el.style.transform = `translate3d(0, ${(-mid * speed).toFixed(1)}px, 0)`
    }
    const onScroll = () => {
      if (raf == null) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [speed])

  return ref
}
