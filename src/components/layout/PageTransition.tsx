import { gsap } from 'gsap'
import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ease, prefersReducedMotion } from '../../utils/motion'
import { MarkSymbol } from '../ui/MarkSymbol'
import { useIsomorphicLayoutEffect } from '../../hooks/useIsomorphicLayoutEffect'

function internalPath(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null
  const link = (event.target as Element | null)?.closest('a')
  if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return null
  const url = new URL(link.href, window.location.href)
  if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return null
  return url.pathname + url.search + url.hash
}

/** Between pages two ink halves close around the mark like brackets, then open on the new page */
export function PageTransition() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const curtainRef = useRef<HTMLDivElement>(null)
  const covered = useRef(false)

  useEffect(() => {
    const curtain = curtainRef.current
    if (!curtain) return
    const [left, right, mark] = Array.from(curtain.children)
    let leaving: gsap.core.Timeline | null = null

    const onClick = (event: MouseEvent) => {
      const path = internalPath(event)
      if (!path || prefersReducedMotion()) return
      event.preventDefault()
      leaving?.kill()
      leaving = gsap.timeline({ onComplete: () => { covered.current = true; navigate(path) } })
        .set(curtain, { autoAlpha: 1 })
        .fromTo(left, { xPercent: -101 }, { xPercent: 0, duration: 0.5, ease: ease.travel }, 0)
        .fromTo(right, { xPercent: 101 }, { xPercent: 0, duration: 0.5, ease: ease.travel }, 0)
        .fromTo(mark, { scale: 0.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.35, ease: ease.snap }, 0.32)
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [navigate])

  useIsomorphicLayoutEffect(() => {
    const curtain = curtainRef.current
    if (!curtain || !covered.current) return
    covered.current = false
    const [left, right, mark] = Array.from(curtain.children)
    gsap.timeline({ delay: 0.08 })
      .to(mark, { scale: 0.6, autoAlpha: 0, duration: 0.2, ease: ease.close })
      .to(left, { xPercent: -101, duration: 0.6, ease: ease.out }, 0.1)
      .to(right, { xPercent: 101, duration: 0.6, ease: ease.out }, 0.1)
      .set(curtain, { autoAlpha: 0 })
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <div className="curtain" ref={curtainRef} aria-hidden="true">
      <div className="curtain__half" />
      <div className="curtain__half curtain__half--right" />
      <svg className="curtain__mark" viewBox="0 0 684 736"><MarkSymbol /></svg>
    </div>
  )
}
