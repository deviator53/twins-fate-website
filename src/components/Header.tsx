import Link from 'next/link'
import { NavLinks } from './NavLinks'

/**
 * Sits on top of each page's sky-blue banner (position: absolute in CSS),
 * so every page should start with a .hero-frame or .page-banner.
 */
export async function Header() {
  return (
    <header className="site-header fixed top-0 left-0 right-0 z-20 flex items-center justify-between gap-3 md:gap-6 px-4 md:px-8 lg:px-14 py-4 md:py-6 lg:py-10 transition-all duration-300">
      <Link
        href="/"
        className="bg-white rounded-xl md:rounded-2xl p-1.5 md:p-2 grid place-items-center min-w-16 md:min-w-20 lg:min-w-24 shadow-lg"
        aria-label="Home"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/LogoBlock.png"
          alt="Twins-Fate Concept Limited"
          className="max-h-10 md:max-h-12 lg:max-h-15 w-auto"
        />
      </Link>
      <div className="absolute left-1/2 -translate-x-1/2 hidden lg:block">
        <NavLinks />
      </div>
      <div className="lg:hidden flex-1 flex justify-end">
        <NavLinks />
      </div>
      <Link href="/contact" className="hidden md:block">
        <button className="bg-[#0b4ea2] hover:bg-[#093f84] text-white text-[10px] md:text-xs font-bold tracking-wider uppercase px-4 py-3 md:px-6 lg:px-7 md:py-4 rounded-lg transition-all hover:-translate-y-0.5 header-cta cursor-pointer">
          Request a quote
        </button>
      </Link>
    </header>
  )
}
