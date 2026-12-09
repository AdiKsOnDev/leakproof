import { gsap } from 'gsap'
import { useEffect, useState, type RefObject } from 'react'
import { prefersReducedMotion } from '../utils/motion'

/** Steps through `count` items every `seconds` while the element is on screen; stays on the first under reduced motion */
export function useCycle(ref: RefObject<HTMLElement>, count: number, seconds: number) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const element = ref.current
    if (!element || prefersReducedMotion()) return
    let step: gsap.core.Tween | null = null
    const advance = () => {
      setIndex((current) => (current + 1) % count)
      step = gsap.delayedCall(seconds, advance)
    }
    const observer = new IntersectionObserver(([entry]) => {
      step?.kill()
      step = entry.isIntersecting ? gsap.delayedCall(seconds, advance) : null
    })
    observer.observe(element)
    return () => {
      observer.disconnect()
      step?.kill()
    }
  }, [ref, count, seconds])

  return index
}
