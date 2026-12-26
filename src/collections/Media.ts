import type { CollectionConfig } from 'payload'

const isProduction = process.env.NODE_ENV === 'production'

export const Media: CollectionConfig = {
  slug: 'media',
  access: { read: () => true },
  upload: {
    mimeTypes: ['image/*'],
    imageSizes: [
      { name: 'thumbnail', width: 400, height: 300, position: 'centre' },
      { name: 'card', width: 800, height: 600, position: 'centre' },
      { name: 'hero', width: 1600, height: undefined },
    ],
    adminThumbnail: 'thumbnail',
    // In production, files should be stored using Vercel Blob
    // In development, use local filesystem
    staticDir: isProduction ? undefined : 'public/media',
  },
  fields: [
    { name: 'alt', type: 'text', required: true },
    ...(isProduction
      ? [
          {
            name: 'blobUrl',
            type: 'text' as const,
            admin: {
              readOnly: true,
            },
          },
        ]
      : []),
  ],
}
