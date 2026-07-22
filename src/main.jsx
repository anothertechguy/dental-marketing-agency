import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

const root = document.getElementById('root')

// Match the router to Vite's base so the app works under a subpath
// (GitHub Pages project page) or at the domain root.
const rawBase = import.meta.env.BASE_URL
const basename = rawBase === '/' ? undefined : rawBase.replace(/\/$/, '')

const app = (
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Scroll-reveal hiding (html.js [data-reveal] in index.css) activates only
// now, at hydration — so prerendered content paints fully visible no matter
// how slow or blocked this script is. useReveal immediately re-reveals
// anything already in the viewport.
document.documentElement.classList.add('js')

// Prerendered routes ship static markup in #root — hydrate it. Direct client
// navigations (or the dev server) start empty — mount fresh.
if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
