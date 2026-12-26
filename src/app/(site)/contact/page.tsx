import type { Metadata } from 'next'
import { getSettings } from '@/lib/settings'
import { InquiryForm } from '@/components/InquiryForm'
import { PageBanner } from '@/components/PageBanner'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Contact and request a quote' }

export default async function ContactPage() {
  const settings = await getSettings()
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP

  return (
    <>
      <PageBanner
        eyebrow="CONTACT"
        title="Request a quote"
        subtitle="Tell us what you are looking for and our team will get back to you."
      />
      <div className="container mx-auto px-6 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          <div>
            <h2 className="text-3xl font-bold text-navy mb-4">Talk to us</h2>
            <p className="text-gray-600 mb-8">
              Whether you are buying a home, looking for land or exploring a development
              opportunity, we are happy to help.
            </p>
            <ul className="space-y-6">
              {settings.phone && (
                <li>
                  <strong className="block text-xs font-bold tracking-wider uppercase text-blue mb-1">
                    Phone
                  </strong>
                  <a
                    href={`tel:${settings.phone}`}
                    className="text-navy hover:text-blue transition-colors"
                  >
                    {settings.phone}
                  </a>
                </li>
              )}
              {settings.email && (
                <li>
                  <strong className="block text-xs font-bold tracking-wider uppercase text-blue mb-1">
                    Email
                  </strong>
                  <a
                    href={`mailto:${settings.email}`}
                    className="text-navy hover:text-blue transition-colors"
                  >
                    {settings.email}
                  </a>
                </li>
              )}
              {settings.officeAddress && (
                <li>
                  <strong className="block text-xs font-bold tracking-wider uppercase text-blue mb-1">
                    Office
                  </strong>
                  <span className="text-navy">{settings.officeAddress}</span>
                </li>
              )}
              {whatsapp && (
                <li>
                  <strong className="block text-xs font-bold tracking-wider uppercase text-blue mb-1">
                    WhatsApp
                  </strong>
                  <a
                    href={`https://wa.me/${whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-navy hover:text-blue transition-colors"
                  >
                    Chat with us
                  </a>
                </li>
              )}
            </ul>
            {!settings.phone && !settings.email && !settings.officeAddress && (
              <p className="text-muted text-sm mt-4">
                Add phone, email and office address in Admin → Site Settings.
              </p>
            )}
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <InquiryForm heading="Send us a message" showInterest submitLabel="Request a quote" />
          </div>
        </div>
      </div>
    </>
  )
}
