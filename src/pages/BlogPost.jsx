import { useParams, Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import Reveal from '../components/Reveal.jsx'
import PostBody from '../components/PostBody.jsx'
import NotFound from './NotFound.jsx'
import { getPost, POSTS, formatPostDate } from '../data/posts.js'

export default function BlogPost() {
  const { slug } = useParams()
  const post = getPost(slug)

  if (!post) return <NotFound />

  const more = POSTS.filter((p) => p.slug !== post.slug).slice(0, 2)

  return (
    <>
      <Seo title={post.title} description={post.description} />

      <article className="py-14 md:py-20">
        <div className="max-w-[760px] mx-auto px-6 md:px-11">
          <Reveal>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-[12px] tracking-[.1em] uppercase font-bold text-mut hover:text-gold transition-colors"
            >
              <span aria-hidden="true">←</span> Insights
            </Link>

            <div className="flex flex-wrap items-center gap-3 text-[11px] tracking-[.14em] uppercase font-bold text-gold mt-8 mb-4">
              {post.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>

            <h1 className="font-serif text-4xl md:text-[46px] font-semibold tracking-tight leading-[1.08] mb-6">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-sm text-mut border-b border-hairline pb-8">
              <span className="font-semibold text-espresso">{post.author}</span>
              <span className="text-hairline">/</span>
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span className="text-hairline">/</span>
              <span>{post.readMin} min read</span>
            </div>
          </Reveal>

          <Reveal delay={80} className="mt-10">
            <PostBody blocks={post.body} />
          </Reveal>

          {/* CTA */}
          <Reveal delay={120}>
            <div className="mt-14 border border-hairline rounded-md bg-cream p-8 md:p-10 text-center">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold tracking-tight mb-3">
                Want these numbers for your practice?
              </h2>
              <p className="text-mut leading-relaxed max-w-[52ch] mx-auto mb-6">
                Book a free growth call and we&rsquo;ll show you real benchmarks for your market — and where the
                leaks are before you spend a dollar on ads.
              </p>
              <Link
                to="/contact"
                className="inline-block bg-ink text-ivory px-8 py-4 text-[13px] tracking-[.09em] uppercase font-semibold rounded-sm btn-lux hover:bg-gold hover:text-ink"
              >
                Book a Growth Call
              </Link>
            </div>
          </Reveal>
        </div>

        {/* More posts */}
        {more.length > 0 && (
          <div className="max-w-[900px] mx-auto px-6 md:px-11 mt-16">
            <Reveal>
              <h2 className="font-serif text-2xl font-semibold tracking-tight mb-6">Keep reading</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {more.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/blog/${p.slug}`}
                    className="group card-lux border border-hairline rounded-md p-6 bg-white"
                  >
                    <div className="text-[11px] tracking-[.14em] uppercase font-bold text-gold mb-2">
                      {formatPostDate(p.date)}
                    </div>
                    <h3 className="font-serif text-lg font-semibold leading-snug group-hover:text-gold transition-colors">
                      {p.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        )}
      </article>
    </>
  )
}
