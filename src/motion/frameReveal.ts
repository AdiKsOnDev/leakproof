import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { onScroll } from '../utils/smoothScroll'
import { afterHeroIntro } from '../utils/heroIntro'
import { pinLineBreaks } from '../utils/lineBreaks'
import { ease, prefersReducedMotion } from '../utils/motion'
import { visitSelection } from './selection'

gsap.registerPlugin(SplitText)

/*
 * "Frame and stagger": when a section's [data-frame-reveal] block comes into view, the site's one
 * mark (src/motion/selection.ts) travels to it and snaps open around the part on screen, the
 * block's lines rise one after another, then the mark closes and blinks out until the next
 * section calls it. Lines further down rise as they scroll into view. When sections come into
 * view faster than the mark can visit them, it heads for the newest and the others load as it
 * passes.
 *   h1, h2, h3, p                 rise line by line
 *   [data-frame-unit], buttons    rise as one piece, in reading order with the lines
 *   a block with neither          rises as one piece
 */

const lineSelector = 'h1, h2, h3, p'
const unitSelector = '[data-frame-unit], .button, .arrow-link'
const stagger = 0.06
// How long the mark stays on a block before a block waiting its turn calls it away
const dwell = 0.7

const inReadingOrder = (first: Element, second: Element) => (first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1)

/** The unit inside `block` (`block` included) that `element` belongs to */
function unitWithin(block: HTMLElement, element: Element | null) {
  const unit = element?.closest(unitSelector)
  return unit && block.contains(unit) ? unit : null
}

/** Hides `block`'s lines and pieces; `play` raises those on screen and `update` the ones scrolled to since */
function prepareReveal(block: HTMLElement) {
  const units = Array.from(block.querySelectorAll<HTMLElement>(unitSelector)).filter((unit) => !unitWithin(block, unit.parentElement))
  const texts = Array.from(block.querySelectorAll<HTMLElement>(lineSelector)).filter((text) => !unitWithin(block, text))
  // SplitText's word boxes would break differently from the page in Firefox, which leaves them out of
  // text-wrap: balance; pinning the page's breaks first keeps the lines the same
  const originals = texts.map((text) => text.innerHTML)
  texts.forEach(pinLineBreaks)
  const split = SplitText.create(texts, { type: 'lines', mask: 'lines', linesClass: 'frame-line' })
  // Only after measuring: as flex items the words would each become a line
  texts.forEach((text) => text.classList.add('is-splitting'))
  const found = [...split.lines, ...units].sort(inReadingOrder)
  const items: Element[] = found.length ? found : [block]
  const isLine = (item: Element) => split.lines.includes(item)
  let waiting = items
  let rising = 0
  let playing = false
  let restored = false

  const restore = () => {
    if (restored) return
    restored = true
    gsap.killTweensOf(items)
    gsap.set(items, { clearProps: 'opacity,transform' })
    split.revert()
    texts.forEach((text, index) => {
      text.innerHTML = originals[index]
      text.classList.remove('is-splitting')
    })
  }

  // Lines are measured by their masks, which stay put while the line inside drops out of sight
  const onScreen = () => waiting.filter((item) => (isLine(item) ? item.parentElement! : item).getBoundingClientRect().top < window.innerHeight * 0.95)

  const update = () => {
    if (!playing) return
    const entering = onScreen()
    waiting = waiting.filter((item) => !entering.includes(item))
    entering.forEach((item, index) => {
      rising += 1
      const shown = isLine(item) ? { yPercent: 0, duration: 0.55 } : { opacity: 1, y: 0, duration: 0.7 }
      gsap.to(item, {
        ...shown,
        ease: ease.out,
        delay: index * stagger,
        onComplete: () => {
          rising -= 1
          if (!waiting.length && !rising) restore()
        },
      })
    })
  }

  items.forEach((item) => gsap.set(item, isLine(item) ? { yPercent: 140 } : { opacity: 0, y: 28 }))

  return {
    holdFor: () => onScreen().length * stagger + 0.45,
    play: () => {
      playing = true
      update()
    },
    update,
    finish: restore,
  }
}

/**
 * Reveals each [data-frame-reveal] block once, as it comes into view; blocks already scrolled
 * past appear at once. Waits for the opening intro, which holds the mark, and `delay` holds the
 * first check (behind a page transition).
 */
export function startFrameReveals({ delay = 0 } = {}) {
  if (prefersReducedMotion()) return () => {}
  document.documentElement.classList.add('frames-ready')

  const pending = new Set(document.querySelectorAll<HTMLElement>('[data-frame-reveal]:not(.is-framed)'))
  const waiting = new Set<HTMLElement>()
  const reveals = new Map<HTMLElement, ReturnType<typeof prepareReveal>>()
  let markBusy = false
  let nextCall: gsap.core.Tween | null = null
  let ready = false
  let stopped = false

  // Blocks off the screen appear at once
  const reveal = (block: HTMLElement) => {
    block.classList.add('is-framed')
    const { top, bottom } = block.getBoundingClientRect()
    if (bottom <= 0 || top >= window.innerHeight) return null
    const prepared = prepareReveal(block)
    reveals.set(block, prepared)
    return prepared
  }

  const callMark = () => {
    const blocks = [...waiting]
    waiting.clear()
    const destination = blocks.pop()
    blocks.forEach((block) => reveal(block)?.play())
    markBusy = false
    if (!destination) return
    const prepared = reveal(destination)
    if (!prepared) return
    markBusy = true
    visitSelection(destination, {
      holdFor: prepared.holdFor(),
      onOpen: () => {
        prepared.play()
        nextCall = gsap.delayedCall(dwell, callMark)
      },
    })
  }

  // A block starts once a good part of it is on screen, or all of it
  const check = () => {
    if (!ready) return
    reveals.forEach((prepared) => prepared.update())
    for (const block of pending) {
      const { top, bottom } = block.getBoundingClientRect()
      if (top > window.innerHeight * 0.75 && bottom > window.innerHeight) continue
      pending.delete(block)
      waiting.add(block)
    }
    if (!markBusy) callMark()
  }

  // Splitting waits briefly for the display font, so the lines are measured in it
  const fonts = Promise.race([document.fonts.ready, new Promise((resolve) => window.setTimeout(resolve, 300))])
  let timer = 0
  const stopWaiting = afterHeroIntro(() => {
    timer = window.setTimeout(() => fonts.then(() => {
      ready = !stopped
      check()
    }), delay * 1000)
  })
  const stopScrollChecks = onScroll(check)
  // Tabbing into a block that has not finished loading shows it at once
  const showFocused = (event: FocusEvent) => {
    const block = (event.target as Element).closest<HTMLElement>('[data-frame-reveal]')
    if (!block) return
    pending.delete(block)
    waiting.delete(block)
    block.classList.add('is-framed')
    reveals.get(block)?.finish()
  }
  document.addEventListener('focusin', showFocused)

  return () => {
    stopWaiting()
    window.clearTimeout(timer)
    nextCall?.kill()
    stopped = true
    ready = false
    stopScrollChecks()
    document.removeEventListener('focusin', showFocused)
    reveals.forEach((prepared) => prepared.finish())
  }
}
