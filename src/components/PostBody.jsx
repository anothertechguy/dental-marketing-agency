// Renders a post's typed content blocks (see data/posts.js) with the site's
// editorial type scale. Pure/deterministic so it prerenders cleanly.
export default function PostBody({ blocks }) {
  return (
    <div className="flex flex-col gap-6">
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'h2':
            return (
              <h2 key={i} className="font-serif text-2xl md:text-3xl font-semibold tracking-tight mt-6">
                {b.text}
              </h2>
            )
          case 'quote':
            return (
              <blockquote
                key={i}
                className="border-l-2 border-gold pl-6 my-2 font-serif text-xl md:text-2xl italic leading-relaxed text-espresso"
              >
                {b.text}
              </blockquote>
            )
          case 'ul':
            return (
              <ul key={i} className="flex flex-col gap-3 my-1">
                {b.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 text-[17px] leading-relaxed text-espresso">
                    <span className="text-gold font-bold mt-1 flex-none">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )
          case 'p':
          default:
            return (
              <p key={i} className="text-[17px] leading-relaxed text-espresso/90">
                {b.text}
              </p>
            )
        }
      })}
    </div>
  )
}
