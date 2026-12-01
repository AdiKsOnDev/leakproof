import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'lenis/dist/lenis.css'
import App from './App'
import './styles/main.scss'
import { migrateLegacyHashRoute } from './utils/migrateLegacyHashRoute'
import { startSmoothScroll } from './utils/smoothScroll'

const migrated = migrateLegacyHashRoute()
// Started before the first render so the home intro can pause it
startSmoothScroll()

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Pages are prerendered at build time; a migrated legacy URL was served another page's HTML
if (root.hasChildNodes() && !migrated) {
  hydrateRoot(root, app)
} else {
  root.replaceChildren()
  createRoot(root).render(app)
}
