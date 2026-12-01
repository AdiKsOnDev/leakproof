import { BookOpen, BriefcaseBusiness, Menu, PanelsTopLeft, Users, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import logo from '../../../assets/logo.svg'
import { lockScroll, onScroll } from '../../utils/smoothScroll'

const navigation = [
  { label: 'Services', path: '/services', icon: PanelsTopLeft },
  { label: 'Our work', path: '/work', icon: BriefcaseBusiness },
  { label: 'Blog', path: '/blog', icon: BookOpen },
  { label: 'About', path: '/about', icon: Users },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isAway, setIsAway] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    let lastY = window.scrollY
    // Steps aside while scrolling down, comes back on any scroll up
    const updateHeader = (y: number) => {
      setIsScrolled(y > 0)
      if (Math.abs(y - lastY) < 6) return
      setIsAway(y > 160 && y > lastY)
      lastY = y
    }

    updateHeader(window.scrollY)
    return onScroll(updateHeader)
  }, [])

  useEffect(() => {
    closeMenu()
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) {
      return
    }
    const unlockScroll = lockScroll()
    const dismissOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuButtonRef.current?.focus()
    }
    const desktop = window.matchMedia('(min-width: 801px)')
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false)
    }
    document.addEventListener('keydown', dismissOnEscape)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      unlockScroll()
      document.removeEventListener('keydown', dismissOnEscape)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [menuOpen])

  const headerClassName = [
    'site-header',
    isScrolled ? 'site-header--scrolled' : '',
    menuOpen ? 'site-header--menu-open' : '',
    isAway && !menuOpen ? 'site-header--away' : '',
  ].filter(Boolean).join(' ')

  return (
    <header className={headerClassName}>
      <div className="container site-header__inner">
        <Link className="brand" to="/" aria-label="Leakproof home" onClick={closeMenu}>
          <img src={logo} alt="Leakproof" width="175" height="41" />
        </Link>

        <button
          ref={menuButtonRef}
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav data-lenis-prevent id="site-navigation" className={`site-nav ${menuOpen ? 'site-nav--open' : ''}`} aria-label="Main navigation">
          <div className="site-nav__links site-nav__links--desktop">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                className="site-nav__link bracket-link"
                to={item.path}
                onClick={closeMenu}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="site-nav__mobile">
            <div className="mobile-nav__links">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink key={item.path} to={item.path} onClick={closeMenu}>
                    <Icon aria-hidden="true" size={20} strokeWidth={1.7} />{item.label}
                  </NavLink>
                )
              })}
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}
