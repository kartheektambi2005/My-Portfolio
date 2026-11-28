import Lenis from 'lenis'
import { useEffect } from 'react'

/** Lenis smooth scrolling, including smooth jumps for #anchor links. Off when the visitor prefers reduced motion. */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ autoRaf: true, anchors: true })
    return () => lenis.destroy()
  }, [])
}
