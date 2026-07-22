import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import Reveal from '../components/Reveal.jsx'
import { POSTS, formatPostDate } from '../data/posts.js'

export default function Blog() {
  return (
    <>
      <Seo
        title="Insights"
        description="Straight talk on dental practice growth: what a new patient really costs, the missed-call leak, and what to ask before you sign with any marketing agency."
      />
      <section className="py-16 md:py-24">
        <div className="max-w-[900px] mx-auto px-6 md:px-11">
          <Reveal>
            <div className="eyebrow flex items-center gap-3 text-[11.5px] tracking-[.24em] uppercase font-bold text-gold after:content-[''] after:h-px after:w-[54px] after:bg-gold-light">
              Insights
            </div>
            <h1 className="font-serif text-4xl md:text-[52px] font-semibold tracking-tight mt-5 mb-6">
              Straight talk on practice growth.
            </h1>
            <p className="text-mut text-lg leading-relaxed max-w-[60ch]">
              No fluff, no vanity metrics. The numbers, the leaks, and the questions worth asking before you spend
              another dollar on marketing.
            </p>
          </Reveal>

          <div className="mt-14 border-t border-hairline">
            {POSTS.map((post, i) => (
              <Reveal key={post.slug} delay={i * 60}>
                <Link
                  to={`/blog/${post.slug}`}
                  className="group block border-b border-hairline py-8 md:py-10 transition-colors"
                >
                  <div className="flex flex-wrap items-center gap-3 text-[11px] tracking-[.14em] uppercase font-bold text-gold mb-3">
                    <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                    <span className="text-hairline">/</span>
                    <span className="text-mut">{post.readMin} min read</span>
                  </div>
                  <h2 className="font-serif text-2xl md:text-[28px] font-semibold tracking-tight leading-snug group-hover:text-gold transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-mut leading-relaxed mt-3 max-w-[68ch]">{post.description}</p>
                  <span className="inline-flex items-center gap-2 mt-4 text-[13px] tracking-[.06em] uppercase font-semibold text-ink border-b-2 border-gold pb-0.5">
                    Read
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
