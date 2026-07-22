import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="This page doesn't exist." />
      <section className="py-32 text-center px-6">
        <h1 className="font-serif text-6xl font-semibold mb-4 foil">404</h1>
        <p className="text-mut mb-8">That page doesn&rsquo;t exist — or moved.</p>
        <Link to="/" className="inline-block bg-ink text-ivory px-8 py-4 text-[13px] tracking-[.09em] uppercase font-semibold rounded-sm btn-lux hover:bg-gold hover:text-ink">
          Back home
        </Link>
      </section>
    </>
  )
}
