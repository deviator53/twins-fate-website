import Link from 'next/link'
import { getSettings } from '@/lib/settings'
import { SITE_NAME } from '@/lib/format'

export async function Footer() {
  const settings = await getSettings()

  return (
    <footer className="bg-navy text-[#c4d0df] mt-0 py-14">
      <div className="container mx-auto px-6 flex justify-between gap-8 flex-wrap">
        <div>
          <p className="text-2xl font-extrabold text-white mb-0 tracking-tight">TWINS-FATE</p>
          <p className="text-[0.6rem] font-bold tracking-widest text-sky mb-5">CONCEPT LIMITED</p>
          <p className="text-sm mb-2">Real Estate • Property Development • Investment</p>
          {(settings.phone || settings.email) && (
            <p className="text-sm mb-2">
              {[settings.phone, settings.email].filter(Boolean).join(' · ')}
            </p>
          )}
        </div>
        <div className="text-right max-md:text-left">
          <nav
            className="flex gap-5 flex-wrap justify-end text-sm mb-6 max-md:justify-start"
            aria-label="Footer"
          >
            <Link href="/properties" className="hover:text-white transition-colors">
              Properties
            </Link>
            <Link href="/properties?development=1" className="hover:text-white transition-colors">
              Developments
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              About
            </Link>
            <Link href="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <Link href="/admin" className="hover:text-white transition-colors">
              Staff
            </Link>
          </nav>
          <p className="text-xs text-[#8396ad] m-0">
            © {new Date().getFullYear()} {SITE_NAME}
          </p>
        </div>
      </div>
    </footer>
  )
}
