'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Home' },
  { href: '/properties', label: 'Properties' },
  { href: '/properties?development=1', label: 'Developments' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

/** Client component only because it needs usePathname() to highlight the current page. */
export function NavLinks() {
  const pathname = usePathname()
  const isActive = (href: string) => {
    const path = href.split('?')[0]
    if (href.includes('?')) return false // "Developments" shares the /properties path
    return path === '/' ? pathname === '/' : pathname.startsWith(path)
  }

  return (
    <nav className="nav" aria-label="Main">
      {links.map((l) => (
        <Link key={l.href} href={l.href} className={isActive(l.href) ? 'active' : undefined}>
          {l.label}
        </Link>
      ))}
    </nav>
  )
}
