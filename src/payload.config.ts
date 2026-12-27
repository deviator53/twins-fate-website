import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Properties } from './collections/Properties'
import { Posts } from './collections/Posts'
import { Inquiries } from './collections/Inquiries'
import { SiteSettings } from './globals/SiteSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// PostgreSQL (Neon) in production, SQLite in development.
// The `payload migrate` commands in package.json set NODE_ENV=production on purpose,
// so they always target Postgres.
const isProduction = process.env.NODE_ENV === 'production'

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections: [Properties, Posts, Media, Inquiries, Users],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: isProduction
    ? postgresAdapter({
        pool: {
          // Vercel's Neon integration sets DATABASE_URL (and POSTGRES_URL).
          connectionString: process.env.DATABASE_URL || process.env.POSTGRES_URL,
        },
        // Payload does NOT create tables automatically in production.
        // They come from the files in src/migrations, applied by `payload migrate` at build time.
        migrationDir: path.resolve(dirname, 'migrations'),
      })
    : sqliteAdapter({
        client: { url: process.env.DATABASE_URI || 'file:./realestate.db' },
      }),
  plugins: [
    // Stores uploaded images in Vercel Blob. With no BLOB_READ_WRITE_TOKEN (local dev)
    // it switches itself off and files are saved to public/media instead.
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      token: process.env.BLOB_READ_WRITE_TOKEN,
      collections: {
        // Media is public, so serve images straight from the Blob CDN instead of
        // routing every image request through a serverless function.
        media: { disablePayloadAccessControl: true },
      },
      // Browser uploads straight to Blob, which avoids Vercel's 4.5 MB request limit
      // (phone photos are often bigger than that).
      clientUploads: true,
      // Keeps the database schema identical whether or not the plugin is on,
      // so migrations made locally match what runs in production.
      alwaysInsertFields: true,
    }),
  ],
  sharp,
})
