# Production Setup Checklist

## ✅ What's Configured

### Database
- [x] SQLite for local development (`realestate.db`)
- [x] PostgreSQL for production (configured in `.env`)
- [x] Automatic environment detection in `payload.config.ts`

### File Uploads & Storage
- [x] Local storage (`public/media/`) in development
- [x] Vercel Blob storage for production
- [x] Image processing with Sharp (3 sizes: thumbnail, card, hero)
- [x] Upload API route created (`/api/upload`)
- [x] Media collection configured with conditional storage

### Admin Panel
- [x] Payload CMS admin at `/admin`
- [x] User authentication configured
- [x] Media management interface
- [x] Collections: Properties, Posts, Media, Inquiries, Users
- [x] Global settings: Site Settings

## 🔧 What You Need to Do

### Before Deploying to Vercel:

1. **Create Vercel Blob Storage**
   ```
   - Go to https://vercel.com/dashboard
   - Select your project → Storage
   - Create a Blob store
   - Copy the BLOB_READ_WRITE_TOKEN
   ```

2. **Set Up PostgreSQL Database**
   Choose one:
   - Vercel Postgres (easiest)
   - Supabase
   - Railway
   - Any PostgreSQL provider

3. **Add Environment Variables in Vercel**
   Required variables:
   ```
   DATABASE_URL=postgres://...
   PAYLOAD_SECRET=minimum-32-character-secret
   BLOB_READ_WRITE_TOKEN=vercel_blob_rw_...
   ```

4. **Deploy**
   ```bash
   vercel --prod
   ```

5. **Create First Admin User**
   - Visit https://your-domain.vercel.app/admin
   - Register the first admin account
   - Start uploading content

## 📁 File Structure

```
src/
├── app/
│   ├── api/
│   │   └── upload/          # Vercel Blob upload endpoint
│   └── (site)/
│       ├── about/           # About page (responsive)
│       ├── properties/      # Property listings
│       ├── blog/            # Blog
│       └── contact/         # Contact form
├── collections/
│   ├── Media.ts            # Media uploads (auto-switches storage)
│   ├── Properties.ts       # Property listings
│   ├── Posts.ts            # Blog posts
│   ├── Inquiries.ts        # Contact forms
│   └── Users.ts            # Admin users
├── components/
│   ├── Header.tsx          # Responsive header with mobile menu
│   ├── NavLinks.tsx        # Navigation
│   └── PageBanner.tsx      # Page hero sections
└── lib/
    └── vercel-blob-adapter.ts  # Custom storage adapter

public/
└── media/                  # Local uploads (dev only)
```

## 🎯 How It Works

### Development Mode
- Uses SQLite database (file-based, no setup needed)
- Stores uploads in `public/media/`
- Hot reload with Turbopack
- Access admin: http://localhost:3000/admin

### Production Mode (Vercel)
- Uses PostgreSQL database (persistent, scalable)
- Stores uploads in Vercel Blob (CDN-distributed)
- Automatic image optimization
- SSL/HTTPS enabled by default

## 🔐 Security Notes

1. **Never commit `.env` file** - Already in `.gitignore`
2. **PAYLOAD_SECRET**: Generate a secure random string (min 32 chars)
3. **Database credentials**: Use environment variables only
4. **Admin access**: Create strong passwords for admin users

## 📝 Next Steps After Deployment

1. Create admin user
2. Upload media assets
3. Create property listings
4. Write blog posts
5. Configure site settings in admin panel
6. Test contact form submissions

## 🆘 Common Issues

### "Invalid src prop" errors with images
- Solution: Added `/images/**` to `next.config.ts` localPatterns

### Uploads fail in production
- Check BLOB_READ_WRITE_TOKEN is set
- Verify Vercel Blob store exists
- Review Vercel function logs

### Database connection errors
- Verify DATABASE_URL format
- Check if database allows Vercel connections
- Ensure SSL is configured if required

## 📚 Documentation

- Full deployment guide: `DEPLOYMENT.md`
- Environment variables: `.env.example`
- Next.js config: `next.config.ts`
- Payload config: `src/payload.config.ts`
