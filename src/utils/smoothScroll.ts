import { gsap } from 'gsap'
import Lenis from 'lenis'
import { prefersReducedMotion } from './motion'

let lenis: Lenis | null = null
const listeners = new Set<(y: number) => void>()
const publish = () => listeners.forEach((listener) => listener(window.scrollY))

/**
 * Eases wheel and trackpad scrolling on GSAP's ticker, so scrolling and every animation share
 * one clock. Touch keeps native scrolling; reduced motion turns Lenis off.
 */
export function startSmoothScroll() {
  if (prefersReducedMotion()) {
    window.addEventListener('scroll', publish, { passive: true })
    return
  }
  lenis = new Lenis({ autoRaf: false, lerp: 0.09, anchors: true })
  lenis.on('scroll', publish)
  gsap.ticker.add((time) => lenis?.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)
}

/** Calls `listener` with the scroll position on every scroll frame; returns the unsubscribe */
export function onScroll(listener: (y: number) => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export function scrollToY(top: number, immediate = false) {
  if (lenis) {
    lenis.scrollTo(top, { immediate, force: immediate })
    return
  }
  window.scrollTo({ top, behavior: immediate ? 'instant' : 'smooth' })
}

/**
 * Stops page scrolling (under an open menu or the intro) and returns the function that restores it.
 * Locks `html`, not `body`: Lenis clips `html` while stopped, so a hidden `body` would become its
 * own scroll container and carry the sticky header off screen.
 */
export function lockScroll() {
  const { style } = document.documentElement
  const previousOverflow = style.overflow
  style.overflow = 'hidden'
  lenis?.stop()

  return () => {
    style.overflow = previousOverflow
    lenis?.start()
  }
}
