import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

/**
 * Lenis smooth-scroll provider.
 * Provides RAF-driven inertia scrolling, disabled for reduced-motion users.
 */
export function useLenis() {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
      wheelMultiplier: 1,
    })
    lenisRef.current = lenis

    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    // Expose for anchor-scroll helpers
    ;(window as any).__lenis = lenis

    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      ;(window as any).__lenis = null
    }
  }, [])

  return lenisRef
}

/** Smooth-scroll to a section id */
export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const lenis = (window as any).__lenis as Lenis | null
  if (lenis) {
    lenis.scrollTo(el, { offset: -10, duration: 1.4 })
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
