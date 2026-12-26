import type { Metadata } from 'next'
import React from 'react'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ScrollHeader } from '@/components/ScrollHeader'
import { SITE_NAME, SITE_URL } from '@/lib/format'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Homes, land and development opportunities`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Discover quality homes, land and development opportunities designed for modern living and long-term value.',
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body>
        <ScrollHeader />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
