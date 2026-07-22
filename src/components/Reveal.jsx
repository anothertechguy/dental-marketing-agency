import useReveal from '../hooks/useReveal.js'

/**
 * Wrap any block in <Reveal> to fade/slide it in on scroll.
 * Usage: <Reveal><div>...</div></Reveal>  or  <Reveal as="span" className="...">
 */
export default function Reveal({ children, delay = 0, className = '', as: Tag = 'div', ...rest }) {
  const [ref, inView] = useReveal()
  return (
    <Tag
      ref={ref}
      data-reveal
      data-in={inView}
      style={{ transitionDelay: delay ? `${delay}ms` : undefined }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  )
}
