import Link from 'next/link'
import { getSettings } from '@/lib/settings'
import { SITE_NAME } from '@/lib/format'

export async function Footer() {
  const settings = await getSettings()

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-brand">TWINS-FATE</p>
          <p className="footer-sub">CONCEPT LIMITED</p>
          <p className="footer-tag">Real Estate • Property Development • Investment</p>
          {(settings.phone || settings.email) && (
            <p className="footer-contact">{[settings.phone, settings.email].filter(Boolean).join(' · ')}</p>
          )}
        </div>
        <div className="footer-right">
          <nav className="footer-nav" aria-label="Footer">
            <Link href="/properties">Properties</Link>
            <Link href="/properties?development=1">Developments</Link>
            <Link href="/about">About</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/admin">Staff</Link>
          </nav>
          <p className="footer-copy">
            © {new Date().getFullYear()} {SITE_NAME}
          </p>
        </div>
      </div>
    </footer>
  )
}
