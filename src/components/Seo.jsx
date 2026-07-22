import { useEffect } from 'react'

/**
 * Per-route <title> and meta description.
 *
 * On the client it updates document.head after mount. During the build-time
 * prerender (scripts/prerender.js) there is no document, so instead each Seo
 * records its props into `serverMeta` as it renders — the server entry reads
 * that after renderToString to bake real <title>/<meta> into the static HTML.
 * This keeps page files the single source of truth for their own titles.
 */
export const serverMeta = { title: null, description: null }

export function resetServerMeta() {
  serverMeta.title = null
  serverMeta.description = null
}

export default function Seo({ title, description }) {
  // Runs during render on the server (no effects fire there) so the prerender
  // can capture it. Harmless on the client — the effect below does the real work.
  if (typeof document === 'undefined') {
    serverMeta.title = title ?? null
    serverMeta.description = description ?? null
  }

  useEffect(() => {
    if (title) document.title = `${title} — My Million Dollar Practice`
    if (description) {
      let tag = document.querySelector('meta[name="description"]')
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('name', 'description')
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', description)
    }
  }, [title, description])
  return null
}
