import { useCallback, useEffect, useState, type RefObject } from 'react'
import { scrollToY } from '../utils/smoothScroll'

const pageTop = (element: HTMLElement) => element.getBoundingClientRect().top + window.scrollY

const pinnedQuery = '(min-width: 901px) and (prefers-reduced-motion: no-preference)'

/**
 * Maps scroll progress through a tall section to one of `count` steps.
 * Only active where the section is pinned; elsewhere the steps simply stack.
 */
export function useScrollStep(sectionRef: RefObject<HTMLElement>, count: number) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    const pinned = window.matchMedia(pinnedQuery)
    if (!section) return

    const update = () => {
      if (!pinned.matches) return
      const travel = section.offsetHeight - window.innerHeight
      const progress = Math.min(Math.max((window.scrollY - pageTop(section)) / travel, 0), 0.999)
      setActive(Math.floor(progress * count))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    pinned.addEventListener('change', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      pinned.removeEventListener('change', update)
    }
  }, [sectionRef, count])

  const goTo = useCallback((step: number) => {
    const section = sectionRef.current
    if (!section) return
    const travel = section.offsetHeight - window.innerHeight
    scrollToY(pageTop(section) + travel * ((step + 0.5) / count))
  }, [sectionRef, count])

  return { active, goTo }
}
