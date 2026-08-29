// SEO configuration: canonical route list, structured data (JSON-LD), and
// sitemap inputs. Consumed at build time by scripts/prerender.js. Page titles
// and meta descriptions are NOT duplicated here — those live in the page
// components and are captured during the prerender via components/Seo.jsx.

import { SERVICES, FAQS, SITE } from './content.js'
import { POSTS } from './posts.js'

export const SITE_URL = `https://${SITE.domain}`
const ORG_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`

// Every crawlable route. `changefreq`/`priority` feed sitemap.xml.
export const ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/services', priority: '0.9', changefreq: 'monthly' },
  ...SERVICES.map((s) => ({
    path: `/services/${s.slug}`,
    priority: '0.8',
    changefreq: 'monthly',
  })),
  { path: '/case-study', priority: '0.7', changefreq: 'monthly' },
  { path: '/team', priority: '0.6', changefreq: 'monthly' },
  { path: '/pricing', priority: '0.8', changefreq: 'monthly' },
  { path: '/contact', priority: '0.7', changefreq: 'monthly' },
  { path: '/privacy', priority: '0.2', changefreq: 'yearly' },
  { path: '/terms', priority: '0.2', changefreq: 'yearly' },
  { path: '/blog', priority: '0.7', changefreq: 'weekly' },
  ...POSTS.map((p) => ({
    path: `/blog/${p.slug}`,
    priority: '0.6',
    changefreq: 'monthly',
    lastmod: p.date,
  })),
]

const SERVICE_DESCRIPTIONS = Object.fromEntries(SERVICES.map((s) => [s.slug, s.short]))

const organizationNode = () => ({
  '@type': ['Organization', 'ProfessionalService'],
  '@id': ORG_ID,
  name: SITE.name,
  url: `${SITE_URL}/`,
  description:
    'Full-service dental marketing: Google and Meta ads, dental SEO, lead generation, AI front desk and chat, practice automation, patient reactivation, media production, video and social content, brand design, websites, reputation management, and email/SMS — measured in booked patients, not clicks.',
  slogan: SITE.tagline,
  areaServed: { '@type': 'Country', name: 'United States' },
  knowsAbout: [
    'Dental marketing',
    'Patient acquisition',
    'Dental SEO and local search',
    'AI front desk automation',
    'Dental practice automation',
    'Patient reactivation and recall',
    'Dental video and social content',
    'Dental practice websites',
    'Reputation management for dentists',
  ],
})

const websiteNode = () => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: SITE.name,
  publisher: { '@id': ORG_ID },
})

const faqNode = () => ({
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/#faq`,
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})

const serviceNode = (slug) => {
  const svc = SERVICES.find((s) => s.slug === slug)
  return {
    '@type': 'Service',
    '@id': `${SITE_URL}/services/${slug}/#service`,
    name: svc.name,
    description: SERVICE_DESCRIPTIONS[slug],
    serviceType: svc.name,
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'Country', name: 'United States' },
    audience: { '@type': 'Audience', audienceType: 'Dental and medical practices' },
  }
}

const blogPostingNode = (post) => ({
  '@type': 'BlogPosting',
  '@id': `${SITE_URL}/blog/${post.slug}/#post`,
  headline: post.title,
  description: post.description,
  datePublished: post.date,
  dateModified: post.date,
  url: `${SITE_URL}/blog/${post.slug}`,
  mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${post.slug}` },
  author: { '@id': ORG_ID },
  publisher: { '@id': ORG_ID },
  keywords: post.tags.join(', '),
  inLanguage: 'en-US',
})

const blogNode = () => ({
  '@type': 'Blog',
  '@id': `${SITE_URL}/blog/#blog`,
  name: `${SITE.name} — Insights`,
  url: `${SITE_URL}/blog`,
  publisher: { '@id': ORG_ID },
  blogPost: POSTS.map((p) => ({ '@id': `${SITE_URL}/blog/${p.slug}/#post` })),
})

const breadcrumb = (trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((t, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: t.name,
    item: `${SITE_URL}${t.path}`,
  })),
})

// Returns the JSON-LD @graph for a given route path.
export function structuredData(path) {
  const graph = [organizationNode(), websiteNode()]

  if (path === '/') {
    graph.push(faqNode())
  } else if (path === '/services') {
    graph.push(breadcrumb([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]))
  } else if (path === '/blog') {
    graph.push(blogNode())
    graph.push(breadcrumb([{ name: 'Home', path: '/' }, { name: 'Insights', path: '/blog' }]))
  } else if (path.startsWith('/blog/')) {
    const slug = path.replace('/blog/', '')
    const post = POSTS.find((p) => p.slug === slug)
    if (post) {
      graph.push(blogPostingNode(post))
      graph.push(
        breadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/blog' },
          { name: post.title, path },
        ])
      )
    }
  } else if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '')
    graph.push(serviceNode(slug))
    graph.push(
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: SERVICES.find((s) => s.slug === slug)?.name ?? slug, path },
      ])
    )
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}
