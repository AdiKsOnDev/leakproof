import Lenis from 'lenis'

let lenis: Lenis | null = null

/** Eases wheel and trackpad scrolling for the whole page. Touch keeps native scrolling; reduced motion turns it off. */
export function startSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  lenis = new Lenis({ autoRaf: true, lerp: 0.09, anchors: true })
}

export function scrollToY(top: number, immediate = false) {
  if (lenis) {
    lenis.scrollTo(top, { immediate })
    return
  }
  window.scrollTo({ top, behavior: immediate ? 'instant' : 'smooth' })
}

/** Stops page scrolling (under an open menu or the intro) and returns the function that restores it */
export function lockScroll() {
  const previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  lenis?.stop()

  return () => {
    document.body.style.overflow = previousOverflow
    lenis?.start()
  }
}
