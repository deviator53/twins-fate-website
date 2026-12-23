import type { CollectionConfig } from 'payload'
import { isLoggedIn } from '../lib/access'

/** Messages sent from the "Enquire about this property" form. */
export const Inquiries: CollectionConfig = {
  slug: 'inquiries',
  labels: { singular: 'Inquiry', plural: 'Inquiries' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'property', 'createdAt'],
  },
  access: {
    create: () => true, // anyone can send an inquiry
    read: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text' },
    { name: 'message', type: 'textarea', required: true },
    { name: 'property', type: 'relationship', relationTo: 'properties' },
  ],
}
