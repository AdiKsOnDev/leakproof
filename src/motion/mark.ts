import { gsap } from 'gsap'
import { lerp } from '../utils/motion'

/** The bracket mark's shape: bracket edges, arm length, stroke width, dot radius and centre */
export interface Frame { l: number; r: number; t: number; b: number; arm: number; stroke: number; dot: number; x: number; y: number }

interface Box { left: number; top: number; width: number; height: number }

// The logo's proportions, as fractions of the bracket height measured between stroke centres
const proportions = { halfWidth: 0.461, arm: 0.216, stroke: 0.105, dot: 0.19 }
const clamp = gsap.utils.clamp
const svgNamespace = 'http://www.w3.org/2000/svg'

export const markSize = () => (window.innerWidth < 800 ? 26 : 34)

/** The closed mark, as in the logo, centred on x, y */
export function markFrame(x: number, y: number, size = markSize()): Frame {
  return {
    l: x - proportions.halfWidth * size,
    r: x + proportions.halfWidth * size,
    t: y - size / 2,
    b: y + size / 2,
    arm: proportions.arm * size,
    stroke: proportions.stroke * size,
    dot: proportions.dot * size,
    x,
    y,
  }
}

/** The open brackets around `box`; `room` caps the side padding so they stay on screen */
export function openFrame(box: Box, room = Infinity): Frame {
  const padX = clamp(4, 30, Math.min(room, box.height * 0.32))
  const padY = clamp(5, 14, box.height * 0.18)
  const halfHeight = box.height / 2 + padY
  return {
    l: box.left - padX,
    r: box.left + box.width + padX,
    t: box.top - padY,
    b: box.top + box.height + padY,
    arm: clamp(7, 22, halfHeight * 0.42),
    stroke: window.innerWidth < 800 ? 2.5 : 3,
    dot: 0,
    x: box.left + box.width / 2,
    y: box.top + box.height / 2,
  }
}

/** Space between an element and the nearer side of the screen (scrollbar excluded), less a small margin */
export function roomBeside(rect: DOMRect) {
  return Math.min(rect.left, document.documentElement.clientWidth - rect.right) - 6
}

export function mixFrames(from: Frame, to: Frame, amount: number): Frame {
  const result = { ...to }
  for (const key of Object.keys(to) as (keyof Frame)[]) result[key] = lerp(from[key], to[key], amount)
  return result
}

export const shiftFrame = (frame: Frame, dy: number): Frame => ({ ...frame, t: frame.t + dy, b: frame.b + dy, y: frame.y + dy })

/** Draws frames into `svg`, adding its two brackets and dot if it has none yet */
export function createMark(svg: SVGSVGElement) {
  while (svg.children.length < 3) svg.append(document.createElementNS(svgNamespace, svg.children.length < 2 ? 'path' : 'circle'))
  const [left, right, dot] = Array.from(svg.children)

  return (frame: Frame | null, presence: number) => {
    svg.style.opacity = frame ? String(presence) : '0'
    if (!frame) return
    left.setAttribute('d', `M${frame.l + frame.arm} ${frame.t}H${frame.l}V${frame.b}H${frame.l + frame.arm}`)
    right.setAttribute('d', `M${frame.r - frame.arm} ${frame.t}H${frame.r}V${frame.b}H${frame.r - frame.arm}`)
    left.setAttribute('stroke-width', String(frame.stroke))
    right.setAttribute('stroke-width', String(frame.stroke))
    dot.setAttribute('cx', String(frame.x))
    dot.setAttribute('cy', String(frame.y))
    dot.setAttribute('r', String(Math.max(frame.dot, 0)))
  }
}
