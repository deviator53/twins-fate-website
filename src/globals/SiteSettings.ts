import type { GlobalConfig } from 'payload'
import { isLoggedIn } from '../lib/access'

/**
 * A Payload "Global" is a single document (not a list). Perfect for
 * site-wide content like the logo, homepage photos and contact details.
 */
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  access: { read: () => true, update: isLoggedIn },
  fields: [
    { name: 'logo', type: 'upload', relationTo: 'media', admin: { description: 'Company logo (PNG or SVG with transparent background works best).' } },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Large building photo on the right side of the homepage hero.' },
    },
    {
      name: 'developmentImage',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Photo beside the "Building communities with purpose" section.' },
    },
    {
      type: 'row',
      fields: [
        { name: 'phone', type: 'text', admin: { width: '50%' } },
        { name: 'email', type: 'email', admin: { width: '50%' } },
      ],
    },
    { name: 'officeAddress', type: 'text' },
    {
      name: 'stats',
      type: 'array',
      maxRows: 4,
      admin: { description: 'The four numbers in the "Why Twins-Fate" section.' },
      defaultValue: [
        { value: '4+', label: 'Years of experience' },
        { value: '25+', label: 'Properties delivered' },
        { value: '4', label: 'Core property segments' },
        { value: '100%', label: 'Client-focused process' },
      ],
      fields: [
        { name: 'value', type: 'text', required: true },
        { name: 'label', type: 'text', required: true },
      ],
    },
  ],
}
