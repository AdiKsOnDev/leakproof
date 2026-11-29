import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToY } from '../utils/smoothScroll'

export function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    scrollToY(0, true)
  }, [pathname])

  return null
}
