import { Outlet, useLocation } from 'react-router-dom'
import { FrameReveals } from '../FrameReveals'
import { PageTitle } from '../PageTitle'
import { ScrollReveal } from '../ScrollReveal'
import { Selection } from '../Selection'
import { Footer } from './Footer'
import { Header } from './Header'
import { PageTransition } from './PageTransition'

const focusMain = () => document.getElementById('main')?.focus()

export function SiteLayout() {
  const { pathname } = useLocation()

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main" onClick={focusMain}>Skip to content</a>
      <PageTitle />
      <ScrollReveal />
      <FrameReveals />
      <Header />
      <Selection key={pathname} />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <PageTransition />
    </div>
  )
}
