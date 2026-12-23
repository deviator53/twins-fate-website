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
      <div className="container section contact-layout">
        <div>
          <h2 className="mt0">Talk to us</h2>
          <p className="muted">
            Whether you are buying a home, looking for land or exploring a development opportunity, we are
            happy to help.
          </p>
          <ul className="contact-list">
            {settings.phone && (
              <li>
                <strong>Phone</strong>
                <a href={`tel:${settings.phone}`}>{settings.phone}</a>
              </li>
            )}
            {settings.email && (
              <li>
                <strong>Email</strong>
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </li>
            )}
            {settings.officeAddress && (
              <li>
                <strong>Office</strong>
                <span>{settings.officeAddress}</span>
              </li>
            )}
            {whatsapp && (
              <li>
                <strong>WhatsApp</strong>
                <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">
                  Chat with us
                </a>
              </li>
            )}
          </ul>
          {!settings.phone && !settings.email && !settings.officeAddress && (
            <p className="muted small">Add phone, email and office address in Admin → Site Settings.</p>
          )}
        </div>
        <div className="sidebar static">
          <InquiryForm heading="Send us a message" showInterest submitLabel="Request a quote" />
        </div>
      </div>
    </>
  )
}
