import { useEffect, useRef, useState } from 'react'

/**
 * Flips `in` to true the first time the element enters the viewport.
 *
 * Deliberately NOT IntersectionObserver-based: a threshold observer never
 * fires for elements taller than (viewport / threshold), which left whole
 * sections permanently invisible (the "white screen" bug). A plain
 * rAF-throttled scroll check is deterministic in every environment, and the
 * listener detaches as soon as the element has revealed.
 */
export default function useReveal(offset = 0.92) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let pending = null
    let done = false

    const vh = () => window.innerHeight || document.documentElement.clientHeight || 800

    const check = () => {
      pending = null
      if (done) return
      const r = el.getBoundingClientRect()
      // Reveal once the element's top crosses `offset` of the viewport.
      // No lower bound: anything at or ABOVE that line (including content
      // already scrolled past via anchor jumps) must be visible.
      if (r.top < vh() * offset) {
        done = true
        setInView(true)
        detach()
      }
    }
    // Timer-based throttle, NOT requestAnimationFrame: rAF is starved in
    // throttled/background/zero-height viewports, and content visibility
    // must never wait on the compositor.
    const onScroll = () => {
      if (pending == null) pending = setTimeout(check, 60)
    }
    const detach = () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (pending) clearTimeout(pending)
    }

    check()
    if (!done) {
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onScroll, { passive: true })
      // one-shot recheck after webfonts/images settle layout
      const settle = setTimeout(check, 600)
      const outerDetach = detach
      return () => {
        clearTimeout(settle)
        outerDetach()
      }
    }
    return detach
  }, [offset])

  return [ref, inView]
}
