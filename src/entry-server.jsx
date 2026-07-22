import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App.jsx'
import { serverMeta, resetServerMeta } from './components/Seo.jsx'

// Must match the client BrowserRouter basename (Vite's base). The prerender
// passes bare route paths ('/services'); we prepend the basename so links in
// the static HTML carry the subpath prefix and StaticRouter matches.
const BASENAME = import.meta.env.BASE_URL === '/' ? '' : import.meta.env.BASE_URL.replace(/\/$/, '')

// Called once per route by scripts/prerender.js to produce static markup plus
// the per-route <title>/description that the page's <Seo> recorded during render.
export function render(routePath) {
  resetServerMeta()
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={BASENAME + routePath} basename={BASENAME || undefined}>
        <App />
      </StaticRouter>
    </StrictMode>
  )
  return { html, meta: { ...serverMeta } }
}
