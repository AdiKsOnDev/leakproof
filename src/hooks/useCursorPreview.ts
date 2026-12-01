import { gsap } from 'gsap'
import { useEffect, type RefObject } from 'react'
import { onScroll } from '../utils/smoothScroll'
import { ease, isTouch, prefersReducedMotion } from '../utils/motion'

/**
 * Shows the screenshot of the hovered or focused `[data-preview]` link in `previewRef`,
 * trailing the pointer. Touch and reduced motion rely on the inline thumbnails instead.
 */
export function useCursorPreview(listRef: RefObject<HTMLElement>, previewRef: RefObject<HTMLElement>) {
  useEffect(() => {
    const list = listRef.current
    const preview = previewRef.current
    const image = preview?.querySelector('img')
    if (!list || !preview || !image || isTouch() || prefersReducedMotion()) return

    const moveX = gsap.quickTo(preview, 'x', { duration: 0.6, ease: 'power3.out' })
    const moveY = gsap.quickTo(preview, 'y', { duration: 0.6, ease: 'power3.out' })
    const tilt = gsap.quickTo(preview, 'rotate', { duration: 0.8, ease: 'power3.out' })
    const links = Array.from(list.querySelectorAll<HTMLAnchorElement>('a[data-preview]'))
    let pointerX = 0
    let pointerY = 0

    const follow = (event: PointerEvent) => {
      tilt(gsap.utils.clamp(-8, 8, (event.clientX - pointerX) * 0.5))
      pointerX = event.clientX
      pointerY = event.clientY
      moveX(pointerX)
      moveY(pointerY)
    }
    const show = (event: Event) => {
      const link = event.currentTarget as HTMLAnchorElement
      image.src = link.dataset.preview ?? ''
      if (event.type === 'focus') {
        const rect = link.getBoundingClientRect()
        gsap.set(preview, { x: rect.right - rect.width * 0.3, y: rect.top + rect.height / 2 })
      }
      gsap.to(preview, { autoAlpha: 1, scale: 1, duration: 0.5, ease: ease.out, overwrite: 'auto' })
    }
    const hide = () => gsap.to(preview, { autoAlpha: 0, scale: 0.85, duration: 0.35, ease: ease.out, overwrite: 'auto' })
    // pointerleave never fires when the page scrolls out from under a still pointer
    const hideIfLeft = () => {
      if (!list.contains(document.elementFromPoint(pointerX, pointerY))) hide()
    }

    gsap.set(preview, { autoAlpha: 0, scale: 0.85 })
    links.forEach((link) => {
      link.addEventListener('pointerenter', show)
      link.addEventListener('focus', show)
      link.addEventListener('blur', hide)
    })
    list.addEventListener('pointerleave', hide)
    window.addEventListener('pointermove', follow)
    const stopScrollCheck = onScroll(hideIfLeft)

    return () => {
      links.forEach((link) => {
        link.removeEventListener('pointerenter', show)
        link.removeEventListener('focus', show)
        link.removeEventListener('blur', hide)
      })
      list.removeEventListener('pointerleave', hide)
      window.removeEventListener('pointermove', follow)
      stopScrollCheck()
      gsap.killTweensOf(preview)
    }
  }, [listRef, previewRef])
}
