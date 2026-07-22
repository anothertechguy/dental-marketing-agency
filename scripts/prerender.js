// Build-time prerender: turns the client-rendered SPA into static HTML per
// route so crawlers and social scrapers get real content, correct <title>/meta,
// canonical URLs, and JSON-LD — not a JS shell. Also emits sitemap.xml +
// robots.txt. Runs after `vite build` (client) and `vite build --ssr` (server).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { ROUTES, SITE_URL, structuredData } from '../src/data/seo.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const distDir = path.join(root, 'dist')
const serverEntry = path.join(root, 'dist-server', 'entry-server.js')

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8')
const { render } = await import(pathToFileURL(serverEntry).href)

const OG_IMAGE = `${SITE_URL}/og-default.png`
const SITE_NAME = 'My Million Dollar Practice'

const esc = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const canonicalFor = (pathname) => (pathname === '/' ? `${SITE_URL}/` : `${SITE_URL}${pathname}`)

function headFor(pathname, meta) {
  const fullTitle = meta.title ? `${meta.title} — ${SITE_NAME}` : `${SITE_NAME} — Growth for Dental & Medical Practices`
  const desc = meta.description || ''
  const canonical = canonicalFor(pathname)
  const ld = JSON.stringify(structuredData(pathname))
  return [
    `<title>${esc(fullTitle)}</title>`,
    `<meta name="description" content="${esc(desc)}" />`,
    `<link rel="canonical" href="${esc(canonical)}" />`,
    `<meta property="og:title" content="${esc(fullTitle)}" />`,
    `<meta property="og:description" content="${esc(desc)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${esc(canonical)}" />`,
    `<meta property="og:image" content="${esc(OG_IMAGE)}" />`,
    `<meta property="og:site_name" content="${esc(SITE_NAME)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(fullTitle)}" />`,
    `<meta name="twitter:description" content="${esc(desc)}" />`,
    `<meta name="twitter:image" content="${esc(OG_IMAGE)}" />`,
    `<script type="application/ld+json">${ld}</script>`,
  ].join('\n  ')
}

// Remove the template's static SEO tags so per-route ones don't duplicate.
const stripStaticSeo = (html) =>
  html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+name="description"[^>]*>\s*/i, '')
    .replace(/<meta\s+property="og:[^>]*>\s*/gi, '')

for (const route of ROUTES) {
  const { html, meta } = render(route.path)
  let page = stripStaticSeo(template)
  page = page.replace('</head>', `  ${headFor(route.path, meta)}\n</head>`)
  page = page.replace('<div id="root"></div>', `<div id="root">${html}</div>`)

  const outPath =
    route.path === '/' ? path.join(distDir, 'index.html') : path.join(distDir, route.path, 'index.html')
  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  fs.writeFileSync(outPath, page)
  console.log('prerendered', route.path)
}

// 404.html — static hosts (Netlify/Vercel/Cloudflare Pages) serve this for
// unmatched paths. It renders the styled NotFound page AND boots the SPA, so a
// deep link that isn't prerendered still lands somewhere real. Do NOT configure
// a blanket rewrite of all paths to /index.html — that would serve the home
// page's markup for every route and defeat the prerender.
{
  const { html, meta } = render('/404-not-found')
  let page = stripStaticSeo(template)
  page = page.replace('</head>', `  ${headFor('/404', meta)}\n</head>`)
  page = page.replace('<div id="root"></div>', `<div id="root">${html}</div>`)
  fs.writeFileSync(path.join(distDir, '404.html'), page)
  console.log('prerendered 404.html')
}

// sitemap.xml
const today = new Date().toISOString().slice(0, 10)
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  ROUTES.map(
    (r) =>
      `  <url>\n    <loc>${canonicalFor(r.path)}</loc>\n    <lastmod>${r.lastmod || today}</lastmod>\n` +
      `    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
  ).join('\n') +
  `\n</urlset>\n`
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap)

// robots.txt
fs.writeFileSync(
  path.join(distDir, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
)

console.log(`\n✓ prerendered ${ROUTES.length} routes + sitemap.xml + robots.txt`)
