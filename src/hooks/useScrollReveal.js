import { useEffect } from 'react'

/**
 * Lightweight IntersectionObserver reveal. Any element with the `.reveal`
 * class inside the document gets `.is-in` when it scrolls into view.
 * Supports `data-reveal-delay` (ms) for staggering. No GSAP cost.
 * Re-runs on `key` so it re-scans after route changes.
 */
export function useScrollReveal(key) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal:not(.is-in)'))
    if (els.length === 0) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target
          const delay = el.dataset.revealDelay
          if (delay) el.style.transitionDelay = `${delay}ms`
          el.classList.add('is-in')
          io.unobserve(el)
        })
      },
      { threshold: 0.16, rootMargin: '0px 0px -8% 0px' },
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [key])
}
