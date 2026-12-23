import Link from 'next/link'
import { NavLinks } from './NavLinks'

/**
 * Sits on top of each page's sky-blue banner (position: absolute in CSS),
 * so every page should start with a .hero-frame or .page-banner.
 */
export async function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="logo-card" aria-label="Home">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/LogoBlock.png" alt="Twins-Fate Concept Limited" className="logo-img" />
      </Link>
      <div className="nav-wrap">
        <NavLinks />
      </div>
      <Link href="/contact" className="btn btn-primary header-cta">
        Request a quote
      </Link>
    </header>
  )
}
