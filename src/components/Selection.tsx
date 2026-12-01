import { useRef } from 'react'
import { startSelection } from '../motion/selection'
import { useIsomorphicLayoutEffect } from '../hooks/useIsomorphicLayoutEffect'

/** The overlay the site's travelling mark is drawn on (src/motion/selection.ts); one per page */
export function Selection() {
  const overlayRef = useRef<SVGSVGElement>(null)

  useIsomorphicLayoutEffect(() => (overlayRef.current ? startSelection(overlayRef.current) : undefined), [])

  // No viewBox: drawing in the overlay's own CSS pixels keeps it aligned with the page even when
  // the scrollbar gutter makes the overlay narrower than the window
  return (
    <svg className="selection" ref={overlayRef} aria-hidden="true" focusable="false">
      <path />
      <path />
      <circle />
    </svg>
  )
}
