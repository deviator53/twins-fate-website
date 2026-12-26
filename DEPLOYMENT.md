# Deployment Guide - Vercel

## Prerequisites
- Vercel account
- PostgreSQL database (Vercel Postgres, Supabase, or similar)
- Vercel Blob storage configured

## Setup Steps

### 1. Database Setup
Your app uses PostgreSQL in production. Options:
- **Vercel Postgres**: Go to Vercel Dashboard → Storage → Create Database
- **Supabase**: Create a project and get connection string
- **Other**: Any PostgreSQL provider

### 2. Vercel Blob Storage Setup
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Navigate to your project → Storage tab
3. Click "Create Database" → Select "Blob"
4. Copy the `BLOB_READ_WRITE_TOKEN` from the generated credentials

### 3. Environment Variables
In your Vercel project settings, add these environment variables:

```bash
# Required
DATABASE_URL=postgres://user:password@host:5432/database
PAYLOAD_SECRET=your-secret-key-minimum-32-characters
BLOB_READ_WRITE_TOKEN=vercel_blob_rw_xxxxx

# Optional
NEXT_PUBLIC_WHATSAPP=your-whatsapp-number
```

### 4. Deploy
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Or push to your connected Git repository and Vercel will auto-deploy.

### 5. First Admin User
After deployment:
1. Visit `https://your-domain.vercel.app/admin`
2. Create your first admin user
3. Start uploading media and creating content

## File Upload Behavior

### Development (Local)
- Files stored in `public/media/`
- Served directly by Next.js
- No external storage needed

### Production (Vercel)
- Files uploaded to Vercel Blob storage
- Automatically distributed via CDN
- Persistent across deployments
- Served from: `https://[hash].public.blob.vercel-storage.com/`

## Important Notes

1. **Database Migrations**: Run `npm run payload migrate` if you have pending migrations
2. **Build Configuration**: The app uses Turbopack for faster builds
3. **Image Optimization**: Sharp is configured for image processing
4. **Local Development**: SQLite is used locally (see `payload.config.ts`)

## Troubleshooting

### Upload Errors in Production
- Verify `BLOB_READ_WRITE_TOKEN` is set correctly
- Check Vercel Blob storage is created and active
- Review deployment logs for specific errors

### Database Connection Issues
- Ensure `DATABASE_URL` is correct
- Check if database accepts connections from Vercel IPs
- Verify SSL settings if required

### Build Failures
- Clear `.next` folder locally and retry
- Check for TypeScript errors: `npm run build`
- Review Vercel build logs

## Support
- [Vercel Documentation](https://vercel.com/docs)
- [Payload CMS Documentation](https://payloadcms.com/docs)
- [Vercel Blob Documentation](https://vercel.com/docs/storage/vercel-blob)
