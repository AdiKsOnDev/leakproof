import { useLayoutEffect, useRef, useState } from 'react'
import { playHeroIntro } from '../utils/heroIntro'

// The typed intro plays once per visit, and only when the visit starts on the home page
const openedOnHome = window.location.pathname === '/'
let introPlayed = false

export function SiteIntro() {
  const [running, setRunning] = useState(() => openedOnHome && !introPlayed)
  const rootRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    const hero = root?.closest<HTMLElement>('.stack-hero')
    if (!root || !hero || !running) return

    root.hidden = false
    const playback = playHeroIntro(hero, root, () => {
      introPlayed = true
      setRunning(false)
    })
    return playback.cancel
  }, [])

  return <div className="site-intro" ref={rootRef} aria-hidden="true" hidden={!running} />
}
