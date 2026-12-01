export const reducedMotionQuery = '(prefers-reduced-motion: reduce)'
export const prefersReducedMotion = () => window.matchMedia(reducedMotionQuery).matches
export const isTouch = () => window.matchMedia('(hover: none), (pointer: coarse)').matches

/** The site's easing vocabulary: entrances, travel, and the bracket snap */
export const ease = {
  out: 'expo.out',
  travel: 'power3.inOut',
  close: 'power3.in',
  snap: 'back.out(1.7)',
} as const

export const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount
