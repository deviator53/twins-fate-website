import type { CollectionConfig } from 'payload'
import { isLoggedIn, publishedOrStaff } from '../lib/access'
import { formatSlug } from '../lib/slug'

export const Properties: CollectionConfig = {
  slug: 'properties',
  labels: { singular: 'Property', plural: 'Properties' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'listingType', 'price', 'city', '_status'],
  },
  access: {
    read: publishedOrStaff,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  // Drafts give you a Save Draft / Publish workflow in the admin panel.
  versions: { drafts: true },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: { position: 'sidebar', description: 'Auto-generated from the title if left empty.' },
      hooks: { beforeValidate: [formatSlug] },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'listingType',
          type: 'select',
          required: true,
          defaultValue: 'sale',
          options: [
            { label: 'For Sale', value: 'sale' },
            { label: 'For Rent', value: 'rent' },
          ],
          admin: { width: '50%' },
        },
        {
          name: 'availability',
          type: 'select',
          required: true,
          defaultValue: 'available',
          options: [
            { label: 'Available', value: 'available' },
            { label: 'Under Offer', value: 'under-offer' },
            { label: 'Sold / Let', value: 'closed' },
          ],
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'propertyType',
      type: 'select',
      required: true,
      defaultValue: 'house',
      options: [
        { label: 'House', value: 'house' },
        { label: 'Apartment', value: 'apartment' },
        { label: 'Duplex', value: 'duplex' },
        { label: 'Land', value: 'land' },
        { label: 'Commercial', value: 'commercial' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'price', type: 'number', required: true, min: 0, admin: { width: '50%', description: 'In Naira (NGN)' } },
        {
          name: 'rentPeriod',
          type: 'select',
          defaultValue: 'year',
          options: [
            { label: 'Per year', value: 'year' },
            { label: 'Per month', value: 'month' },
          ],
          admin: { width: '50%', condition: (data) => data?.listingType === 'rent' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'bedrooms', type: 'number', min: 0, admin: { width: '20%' } },
        {
          name: 'bedroomsMax',
          type: 'number',
          min: 0,
          label: 'Bedrooms (up to)',
          admin: { width: '20%', description: 'Optional. For "3–4 Beds" enter 3 and 4.' },
        },
        { name: 'bathrooms', type: 'number', min: 0, admin: { width: '20%' } },
        { name: 'toilets', type: 'number', min: 0, admin: { width: '20%' } },
        { name: 'parking', type: 'number', min: 0, label: 'Parking spaces', admin: { width: '20%' } },
      ],
    },
    { name: 'areaSqm', type: 'number', min: 0, label: 'Size (sqm)' },
    {
      type: 'row',
      fields: [
        { name: 'area', type: 'text', label: 'Area / neighbourhood', admin: { width: '34%', description: 'e.g. Gwarinpa, Maitama' } },
        { name: 'city', type: 'text', required: true, index: true, admin: { width: '33%' } },
        { name: 'state', type: 'text', required: true, admin: { width: '33%' } },
      ],
    },
    { name: 'address', type: 'text', admin: { description: 'Street or estate. Shown on the listing page.' } },
    { name: 'description', type: 'richText', required: true },
    {
      name: 'features',
      type: 'array',
      labels: { singular: 'Feature', plural: 'Features' },
      admin: { description: 'e.g. Swimming pool, 24/7 security, Boys quarters' },
      fields: [{ name: 'label', type: 'text', required: true }],
    },
    {
      name: 'gallery',
      type: 'array',
      minRows: 1,
      admin: { description: 'The first image is used as the cover photo.' },
      fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Show on the homepage.' },
    },
    {
      name: 'newDevelopment',
      type: 'checkbox',
      defaultValue: false,
      label: 'New development',
      admin: { position: 'sidebar', description: 'Shows under the "New Development" tab and in Developments.' },
    },
    {
      name: 'agent',
      type: 'relationship',
      relationTo: 'users',
      admin: { position: 'sidebar' },
    },
  ],
}
