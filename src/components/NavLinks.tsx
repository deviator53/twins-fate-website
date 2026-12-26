'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const isActive = (href: string) => {
    const path = href.split('?')[0]
    if (href.includes('?')) return false // "Developments" shares the /properties path
    return path === '/' ? pathname === '/' : pathname.startsWith(path)
  }

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:flex gap-10 justify-center text-sm font-medium" aria-label="Main">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`text-navy py-1 hover:text-blue transition-colors ${
              isActive(l.href) ? 'text-blue font-bold' : ''
            }`}
          >
            {l.label}
          </Link>
        ))}
      </nav>

      {/* Mobile Menu Button */}
      <button
        className="lg:hidden text-navy p-2 ml-auto"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle menu"
        aria-expanded={mobileMenuOpen}
      >
        <svg
          className="w-6 h-6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          {mobileMenuOpen ? (
            <path d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <nav
          className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-200 py-4"
          aria-label="Mobile"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`block px-6 py-3 text-sm font-medium hover:bg-gray-50 transition-colors ${
                isActive(l.href) ? 'text-blue font-bold bg-blue-50' : 'text-navy'
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </>
  )
}
