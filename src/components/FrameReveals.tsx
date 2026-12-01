import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { startFrameReveals } from '../motion/frameReveal'

let firstPage = true

/** Runs the frame reveals for each page; after a page transition they wait for the curtain to open */
export function FrameReveals() {
  const { pathname } = useLocation()

  useEffect(() => {
    const stop = startFrameReveals({ delay: firstPage ? 0 : 0.45 })
    firstPage = false
    return stop
  }, [pathname])

  return null
}
