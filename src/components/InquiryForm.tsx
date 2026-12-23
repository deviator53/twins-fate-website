'use client'

import { useActionState } from 'react'
import { sendInquiry, type InquiryState } from '@/app/(site)/actions'

const initial: InquiryState = { ok: false, message: '' }

export function InquiryForm({
  heading,
  propertyId,
  defaultMessage = '',
  showInterest = false,
  submitLabel = 'Send message',
}: {
  heading: string
  propertyId?: number
  defaultMessage?: string
  showInterest?: boolean
  submitLabel?: string
}) {
  const [state, action, pending] = useActionState(sendInquiry, initial)

  if (state.ok) return <p className="notice notice-ok">{state.message}</p>

  return (
    <form action={action} className="inquiry-form">
      <h3>{heading}</h3>
      {propertyId != null && <input type="hidden" name="propertyId" value={propertyId} />}
      {/* Honeypot field, hidden from people */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <label>
        Name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        Phone
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      {showInterest && (
        <label>
          I am interested in
          <select name="interest" defaultValue="Residential">
            <option>Residential</option>
            <option>Land &amp; Development</option>
            <option>Commercial</option>
            <option>New development</option>
          </select>
        </label>
      )}
      <label>
        Message
        <textarea name="message" rows={4} required defaultValue={defaultMessage} />
      </label>
      {state.message && <p className="notice notice-error">{state.message}</p>}
      <button type="submit" className="btn btn-primary" disabled={pending}>
        {pending ? 'Sending…' : submitLabel}
      </button>
    </form>
  )
}
