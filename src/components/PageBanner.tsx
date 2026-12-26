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
    <section className="page-banner">
      <div className="page-banner-content">
        {eyebrow && (
          <p className="text-[0.72rem] font-bold tracking-wider text-blue mb-2.5 uppercase">
            {eyebrow}
          </p>
        )}
        <h1 className="text-white mb-2 text-[clamp(1.8rem,4vw,2.7rem)] font-bold leading-tight tracking-tight">
          {title}
        </h1>
        {subtitle && <p className="page-banner-sub text-[1.05rem] text-white mb-0">{subtitle}</p>}
      </div>
    </section>
  )
}
