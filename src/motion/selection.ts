import { gsap } from 'gsap'
import { createMark, markFrame, markSize, mixFrames, openFrame, roomBeside, shiftFrame, type Frame } from './mark'
import { ease, prefersReducedMotion } from '../utils/motion'

/*
 * The one Leakproof mark that moves down the page, drawn in viewport coordinates on a fixed
 * overlay. It opens around one element at a time and follows it as the page scrolls:
 *   holdSelection   opens and stays (the hero heading as it types)
 *   visitSelection  opens around a section while it loads, or the hero button, then closes and blinks out there
 * To move on, it closes into the logo, travels, and snaps open around the next element. After
 * a visit, the next move starts from where it blinked out.
 */

type Source = { element: HTMLElement } | { pageFrame: Frame }
interface Move { stay: boolean; openDuration: number; holdFor?: number; onOpen?: () => void }

const state = { open: 0, travel: 1, presence: 0, size: 34 }
let source: Source | null = null
let target: HTMLElement | null = null
// The closed mark a visit leaves behind, in page coordinates
let parked: Frame | null = null
let timeline: gsap.core.Timeline | null = null
let overlay: SVGSVGElement | null = null
let draw: ReturnType<typeof createMark> | null = null
let toneSection: Element | null = null
// A visit's onOpen that has not fired yet; a newer move fires it at once so its content still loads
let pendingOpen: (() => void) | null = null
let reduced = false
let reserved = false
let grip = 0

// Space kept from the top and bottom of the screen
const screenMargin = 20

/** The open frame around the part of `element` on screen, so a block taller than the screen stays held */
function frameAround(element: HTMLElement) {
  const rect = element.getBoundingClientRect()
  const top = Math.max(rect.top, screenMargin)
  const bottom = Math.max(top, Math.min(rect.bottom, window.innerHeight - screenMargin))
  return openFrame({ left: rect.left, width: rect.width, top, height: bottom - top }, roomBeside(rect))
}

function currentFrame(): Frame | null {
  if (!target) return null
  const destination = frameAround(target)
  const from = !source ? destination : 'element' in source ? frameAround(source.element) : shiftFrame(source.pageFrame, -window.scrollY)
  const rest = mixFrames(from, destination, state.travel)
  return mixFrames(markFrame(rest.x, rest.y, state.size), rest, state.open)
}

function firePendingOpen() {
  const open = pendingOpen
  pendingOpen = null
  open?.()
}

function moveTo(next: HTMLElement, move: Move) {
  firePendingOpen()
  pendingOpen = move.onOpen ?? null
  const previous = target
  const visible = state.presence > 0 ? currentFrame() : null
  const midway = timeline?.isActive() ?? false
  timeline?.kill()
  target = next
  source = null
  state.travel = 1

  if (visible && midway) {
    // Start from exactly what is on screen, pinned to the page so it scrolls with it
    source = { pageFrame: shiftFrame(visible, window.scrollY) }
    state.open = 1
  } else if (visible && previous) {
    source = { element: previous }
  } else if (parked) {
    source = { pageFrame: parked }
    state.open = 0
    state.presence = 0
  } else {
    state.open = 0
  }
  parked = null

  if (reduced) {
    Object.assign(state, { travel: 1, open: 1, presence: 1 })
    firePendingOpen()
    return
  }

  const motion = gsap.timeline()
  timeline = motion
  let openAt = 0.3
  if (!source) {
    motion.to(state, { presence: 1, duration: 0.3, ease: ease.snap }, 0)
  } else if ('pageFrame' in source && !midway) {
    state.travel = 0
    motion
      .to(state, { presence: 1, duration: 0.15, ease: ease.snap }, 0)
      .to(state, { travel: 1, duration: 0.5, ease: ease.travel }, 0.1)
    openAt = 0.6
  } else {
    state.travel = 0
    motion
      .to(state, { open: 0, duration: 0.25, ease: ease.close }, 0)
      // Cut off while fading in or out, it comes back in full
      .to(state, { presence: 1, duration: 0.25 }, 0)
      .to(state, { travel: 1, duration: 0.5, ease: ease.travel }, 0.25)
    openAt = 0.75
  }
  motion.to(state, { open: 1, size: markSize(), duration: move.openDuration, ease: ease.snap }, openAt)
  motion.call(firePendingOpen, [], Math.max(0, openAt - 0.35))
  if (move.stay) return

  const closeAt = openAt + (move.holdFor ?? 1)
  motion
    .to(state, { open: 0, duration: 0.2, ease: ease.close }, closeAt)
    // Fades faster than it shrinks, so the brackets never sweep solid across the text they uncovered
    .to(state, { presence: 0, duration: 0.12 }, closeAt)
    .call(() => {
      const left = currentFrame()
      parked = left && shiftFrame(left, window.scrollY)
      target = null
    }, [], closeAt + 0.2)
}

// The mark tightens its grip for a moment every few seconds while it holds something
function squeeze(time: number) {
  if (reduced || state.open < 1 || timeline?.isActive()) return 0
  const phase = (time % 4) / 4
  return phase < 0.12 ? Math.sin((phase / 0.12) * Math.PI) * 3 : 0
}

// Takes the colours of the band under the mark, so it reads on ink, paper and blue alike
function matchTone(frame: Frame) {
  const under = document.elementFromPoint(frame.x, frame.y)?.closest('section, header, footer')
  if (!overlay || !under || under === toneSection) return
  toneSection = under
  const style = getComputedStyle(under)
  overlay.style.color = style.color
  overlay.style.setProperty('--mark-dot', style.getPropertyValue('--mark-dot') || null)
}

function tick(time: number) {
  if (reserved || !draw) return
  grip = squeeze(time)
  const frame = currentFrame()
  if (frame) {
    // Stays on screen, even when its snap overshoots around something as wide as the screen
    const edge = frame.stroke
    Object.assign(frame, {
      l: Math.max(frame.l + grip, edge),
      r: Math.min(frame.r - grip, document.documentElement.clientWidth - edge),
      dot: frame.dot * (0.6 + 0.4 * state.presence),
    })
    matchTone(frame)
  }
  draw(frame, state.presence)
}

/** Draws the mark over the page until the returned function is called */
export function startSelection(svg: SVGSVGElement) {
  overlay = svg
  draw = createMark(svg)
  reduced = prefersReducedMotion()
  Object.assign(state, { open: 0, travel: 1, presence: 0, size: markSize() })
  source = null
  target = null
  parked = null
  toneSection = null
  reserved = false
  gsap.ticker.add(tick)

  return () => {
    gsap.ticker.remove(tick)
    timeline?.kill()
    overlay = null
    draw = null
  }
}

/** Keeps the mark hidden until the next holdSelection */
export function reserveSelection() {
  reserved = true
}

/** Holds `element`, appearing at `size` when nothing is held yet and opening over `openDuration` */
export function holdSelection(element: HTMLElement, { size = markSize(), openDuration = 0.45 } = {}) {
  reserved = false
  if (element === target) return
  if (!target) state.size = size
  moveTo(element, { stay: true, openDuration })
}

/** Opens around `element`, calls `onOpen` as it arrives, then closes and blinks out `holdFor` seconds after opening */
export function visitSelection(element: HTMLElement, { holdFor, onOpen }: { holdFor: number; onOpen?: () => void }) {
  if (element === target) return
  if (!draw || reserved || reduced) {
    onOpen?.()
    return
  }
  moveTo(element, { stay: false, openDuration: 0.35, holdFor, onOpen })
}
