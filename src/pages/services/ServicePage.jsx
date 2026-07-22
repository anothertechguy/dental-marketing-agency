import { useParams } from 'react-router-dom'
import ServicePageLayout from '../../components/ServicePageLayout.jsx'
import NotFound from '../NotFound.jsx'
import { SERVICES } from '../../data/content.js'
import { SERVICE_DETAILS } from '../../data/serviceDetails.js'

// One dynamic page for every service. Catalog data (name/category) comes from
// content.js; long-form copy from serviceDetails.js. Add a service in those
// two files and this page, the routes, sitemap, and JSON-LD all pick it up.
export default function ServicePage() {
  const { slug } = useParams()
  const svc = SERVICES.find((s) => s.slug === slug)
  const detail = SERVICE_DETAILS[slug]

  if (!svc || !detail) return <NotFound />

  return <ServicePageLayout slug={slug} eyebrow={svc.categoryName} {...detail} />
}
