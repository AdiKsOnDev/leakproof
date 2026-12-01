import { ArrowUpRight } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { FooterMark } from './FooterMark'

const links = [
  { label: 'Services', path: '/services' },
  { label: 'Our work', path: '/work' },
  { label: 'Blog', path: '/blog' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <p className="site-footer__pitch">We build memorable websites consistent with your brand that people remember</p>
          <nav className="site-footer__column" aria-label="Footer">
            <span className="site-footer__label">Explore</span>
            {links.map(({ label, path }) => <NavLink className="bracket-link" to={path} key={path}>{label}</NavLink>)}
          </nav>
          <div className="site-footer__column">
            <span className="site-footer__label">Based in</span>
            <p>Dubai, UAE</p>
            <a className="site-footer__email bracket-link" href="mailto:hello@leakproof.me">
              hello@leakproof.me <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} Leakproof</span>
          <span>Web design and development in Dubai.</span>
        </div>
        <FooterMark />
      </div>
    </footer>
  )
}
