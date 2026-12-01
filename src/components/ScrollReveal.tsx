import { useLocation } from 'react-router-dom'
import { afterHeroIntro } from '../utils/heroIntro'
import { prefersReducedMotion } from '../utils/motion'
import { useIsomorphicLayoutEffect } from '../hooks/useIsomorphicLayoutEffect'

export function ScrollReveal() {
  const { pathname } = useLocation()

  useIsomorphicLayoutEffect(() => {
    const cleanupTimers: number[] = []
    let observer: IntersectionObserver | undefined
    let cancelled = false

    document.documentElement.classList.add('reveal-ready')

    const startReveals = () => {
      if (cancelled) {
        return
      }

      const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
      if (prefersReducedMotion()) {
        elements.forEach((element) => {
          element.removeAttribute('data-reveal')
          element.removeAttribute('data-reveal-delay')
        })
        return
      }

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) {
              return
            }

            entry.target.classList.add('is-revealed')
            observer?.unobserve(entry.target)

            const element = entry.target as HTMLElement
            const delay = Number(element.dataset.revealDelay ?? 0)
            const cleanupTimer = window.setTimeout(() => {
              element.removeAttribute('data-reveal')
              element.removeAttribute('data-reveal-delay')
              element.classList.remove('is-revealed')
              element.style.removeProperty('--reveal-delay')
            }, delay + 900)

            cleanupTimers.push(cleanupTimer)
          })
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
      )

      elements.forEach((element) => {
        const delay = element.dataset.revealDelay

        if (delay) {
          element.style.setProperty('--reveal-delay', `${delay}ms`)
        }

        observer?.observe(element)
      })
    }

    const stopWaiting = afterHeroIntro(startReveals)

    return () => {
      cancelled = true
      stopWaiting()
      observer?.disconnect()
      cleanupTimers.forEach((timer) => window.clearTimeout(timer))
    }
  }, [pathname])

  return null
}
