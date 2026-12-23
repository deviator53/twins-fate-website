import type { CollectionConfig } from 'payload'
import { isLoggedIn, publishedOrStaff } from '../lib/access'
import { formatSlug } from '../lib/slug'

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Blog Post', plural: 'Blog Posts' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'publishedAt', '_status'],
  },
  access: {
    read: publishedOrStaff,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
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
      name: 'excerpt',
      type: 'textarea',
      required: true,
      maxLength: 300,
      admin: { description: 'Short summary used on the blog list and in search results.' },
    },
    { name: 'heroImage', type: 'upload', relationTo: 'media' },
    { name: 'content', type: 'richText', required: true },
    {
      name: 'category',
      type: 'select',
      defaultValue: 'market-news',
      options: [
        { label: 'Market News', value: 'market-news' },
        { label: 'Buying Guide', value: 'buying-guide' },
        { label: 'Renting Tips', value: 'renting-tips' },
        { label: 'Investment', value: 'investment' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'author', type: 'relationship', relationTo: 'users', admin: { position: 'sidebar' } },
    {
      name: 'publishedAt',
      type: 'date',
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' } },
      hooks: {
        beforeChange: [
          ({ value, siblingData }) => {
            if (!value && siblingData._status === 'published') return new Date().toISOString()
            return value
          },
        ],
      },
    },
  ],
}
