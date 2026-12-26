'use client'

import { useActionState } from 'react'
import { sendInquiry, type InquiryState } from '@/app/(site)/actions'

const initial: InquiryState = { ok: false, message: '' }

export function InquiryForm({
  heading,
  propertyId,
  defaultMessage = '',
  showInterest = false,
  submitLabel = 'Submit',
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
    <form action={action} className="space-y-4">
      {heading && <h3 className="text-xl font-bold text-navy mb-4">{heading}</h3>}
      {propertyId != null && <input type="hidden" name="propertyId" value={propertyId} />}
      {/* Honeypot field, hidden from people */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hp"
        aria-hidden="true"
      />

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
        <input
          name="name"
          required
          autoComplete="name"
          placeholder="Enter full name"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Mail</label>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="name@bluebase.com"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+1(888) 262-0523"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
        />
      </div>

      {showInterest && (
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            I am interested in
          </label>
          <select
            name="interest"
            defaultValue="Residential"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
          >
            <option>Residential</option>
            <option>Land &amp; Development</option>
            <option>Commercial</option>
            <option>New development</option>
          </select>
        </div>
      )}

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
        <textarea
          name="message"
          rows={4}
          required
          defaultValue={defaultMessage}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all resize-none"
        />
      </div>

      {state.message && <p className="notice notice-error">{state.message}</p>}

      <button
        type="submit"
        className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={pending}
      >
        {pending ? 'Sending…' : submitLabel}
      </button>
    </form>
  )
}
