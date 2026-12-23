/** Short sky-blue banner used at the top of inner pages (the header floats over it). */
export function PageBanner({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
}) {
  return (
    <section className="hero-frame page-banner">
      <div className="hero-content">
        {eyebrow && <p className="eyebrow eyebrow-on-sky">{eyebrow}</p>}
        <h1>{title}</h1>
        {subtitle && <p className="hero-sub">{subtitle}</p>}
      </div>
    </section>
  )
}
