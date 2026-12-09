import { gsap } from 'gsap'
import { holdSelection, reserveSelection, visitSelection } from '../motion/selection'
import { lockScroll } from './smoothScroll'
import { ease, prefersReducedMotion, reducedMotionQuery } from './motion'

let running = false
/** True while the opening intro owns the screen */
export const heroIntroRunning = () => running

/** Calls `callback` once the opening intro has finished, or at once if none is running; returns a cancel */
export function afterHeroIntro(callback: () => void) {
  if (!running) {
    callback()
    return () => {}
  }
  window.addEventListener('site-intro-complete', callback, { once: true })
  return () => window.removeEventListener('site-intro-complete', callback)
}

/** Frames the hero's button for a moment, then the mark blinks out */
export function frameHeroAction(hero: HTMLElement) {
  const action = hero.querySelector<HTMLElement>('.stack-hero__actions .button')
  if (action) visitSelection(action, { holdFor: 1 })
}

/**
 * The mark opens around the heading as it types, then travels to the button and blinks out
 * while the scene and the header come in. Escape, a resize or leaving the tab skips to the end.
 */
export function playHeroIntro(hero: HTMLElement, onComplete: () => void) {
  const heading = hero.querySelector<HTMLElement>('h1')
  const characters = Array.from(hero.querySelectorAll<HTMLElement>('.stack-hero__character'))
  const entering = Array.from(hero.querySelectorAll<HTMLElement>('.stack-hero__actions'))
  const header = document.querySelector<HTMLElement>('.site-header')
  const lockedElements = Array.from(document.querySelectorAll<HTMLElement>('.site-header, .site-footer, main > section:not(.stack-hero), .stack-hero__actions'))
  const inertStates = lockedElements.map((element) => element.inert)
  const preference = window.matchMedia(reducedMotionQuery)
  let timeline: gsap.core.Timeline | null = null
  let fontWait = 0
  let unlockScroll = () => {}
  let stopped = false

  function release() {
    stopped = true
    running = false
    window.clearTimeout(fontWait)
    timeline?.progress(1).kill()
    gsap.set([...characters, ...entering, header], { clearProps: 'opacity,visibility,transform' })
    hero.classList.remove('stack-hero--intro-preparing', 'stack-hero--intro-holding')
    document.documentElement.classList.remove('intro-pending')
    document.body.classList.remove('intro-running')
    unlockScroll()
    lockedElements.forEach((element, index) => { element.inert = inertStates[index] })
    frameHeroAction(hero)
    window.removeEventListener('resize', finish)
    window.removeEventListener('keydown', onKeyDown)
    preference.removeEventListener('change', finish)
    document.removeEventListener('visibilitychange', onVisibilityChange)
    window.dispatchEvent(new Event('site-intro-complete'))
  }

  function finish() {
    if (stopped) return
    release()
    onComplete()
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape') finish()
  }

  function onVisibilityChange() {
    if (document.hidden) finish()
  }

  if (!heading || !header || !characters.length || window.scrollY > 10 || document.hidden || prefersReducedMotion()) {
    finish()
    return { cancel: release }
  }

  running = true
  hero.classList.add('stack-hero--intro-preparing', 'stack-hero--intro-holding')
  document.body.classList.add('intro-running')
  unlockScroll = lockScroll()
  lockedElements.forEach((element) => { element.inert = true })
  window.addEventListener('resize', finish)
  window.addEventListener('keydown', onKeyDown)
  preference.addEventListener('change', finish)
  document.addEventListener('visibilitychange', onVisibilityChange)

  const textAt = 1.05
  reserveSelection()

  const play = () => {
    if (stopped) return
    gsap.set(characters, { visibility: 'hidden' })
    gsap.set(entering, { autoAlpha: 0, y: 18 })
    gsap.set(header, { autoAlpha: 0 })
    hero.classList.remove('stack-hero--intro-preparing')
    document.documentElement.classList.remove('intro-pending')
    holdSelection(heading, { size: window.innerWidth < 800 ? 54 : 92, openDuration: 0.6 })

    timeline = gsap.timeline({ onComplete: finish })
    timeline
      .to(characters, { visibility: 'visible', duration: 0.01, stagger: 0.02 }, 0.45)
      .call(() => hero.classList.remove('stack-hero--intro-holding'), [], textAt)
      .to(entering, { autoAlpha: 1, y: 0, duration: 0.7, ease: ease.out, stagger: 0.07 }, textAt + 0.05)
      .call(() => {
        frameHeroAction(hero)
        unlockScroll()
        unlockScroll = () => {}
      }, [], textAt + 0.25)
      .to(header, { autoAlpha: 1, duration: 0.5 }, textAt + 0.5)
  }

  // Wait briefly for the display font so the heading does not reflow while it types
  Promise.race([document.fonts.ready, new Promise<void>((resolve) => { fontWait = window.setTimeout(resolve, 400) })])
    .then(play)
    .catch(finish)

  return { cancel: () => { if (!stopped) release() } }
}
