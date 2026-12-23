'use server'

import { getClient } from '@/lib/payload'

export type InquiryState = { ok: boolean; message: string }

/** Used by the property enquiry form and the Contact / Request a quote form. */
export async function sendInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const phone = String(formData.get('phone') ?? '').trim()
  const interest = String(formData.get('interest') ?? '').trim()
  const rawMessage = String(formData.get('message') ?? '').trim()
  const propertyId = Number(formData.get('propertyId') ?? 0)

  // Honeypot: real people leave this empty.
  if (formData.get('website')) return { ok: true, message: 'Thank you. We will be in touch.' }

  if (!name || !email || !rawMessage) {
    return { ok: false, message: 'Please fill in your name, email and message.' }
  }

  const message = interest ? `[${interest}] ${rawMessage}` : rawMessage

  try {
    const payload = await getClient()
    await payload.create({
      collection: 'inquiries',
      data: {
        name,
        email,
        phone: phone || undefined,
        message,
        property: propertyId > 0 ? propertyId : undefined,
      },
    })
    return { ok: true, message: 'Thank you. We have received your message and will be in touch shortly.' }
  } catch {
    return { ok: false, message: 'Something went wrong. Please try again or call us.' }
  }
}
