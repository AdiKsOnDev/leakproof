import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'lenis/dist/lenis.css'
import App from './App'
import './styles/main.scss'
import { migrateLegacyHashRoute } from './utils/migrateLegacyHashRoute'
import { startSmoothScroll } from './utils/smoothScroll'

migrateLegacyHashRoute()
// Started before the first render so the home intro can pause it
startSmoothScroll()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
