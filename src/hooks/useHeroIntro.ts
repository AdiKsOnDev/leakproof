import type { RefObject } from 'react'
import { holdHeroAction, playHeroIntro } from '../utils/heroIntro'
import { useIsomorphicLayoutEffect } from './useIsomorphicLayoutEffect'

// The intro plays once per visit, and only when the visit starts on the home page; otherwise
// the mark simply appears on the button
const openedOnHome = typeof window !== 'undefined' && window.location.pathname === '/'
let introPlayed = false

export function useHeroIntro(heroRef: RefObject<HTMLElement>, enabled: boolean) {
  useIsomorphicLayoutEffect(() => {
    const hero = heroRef.current
    if (!hero || !enabled) return
    if (!openedOnHome || introPlayed) {
      holdHeroAction(hero)
      return
    }

    return playHeroIntro(hero, () => { introPlayed = true }).cancel
  }, [heroRef, enabled])
}
