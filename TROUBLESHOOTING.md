# Troubleshooting "This page couldn't load" Error

## ✅ Checklist to Fix Production Error

### 1. Environment Variables in Vercel

Go to: **Vercel Dashboard → Your Project → Settings → Environment Variables**

**Required variables for Production:**

| Variable | Value | Where to get it |
|----------|-------|-----------------|
| `DATABASE_URL` | Auto-set by Neon | Should already be there ✅ |
| `POSTGRES_URL` | Auto-set by Neon | Should already be there ✅ |
| `PAYLOAD_SECRET` | `a49fed185ccf5963f457262c` | Copy from your .env file |
| `BLOB_READ_WRITE_TOKEN` | `vercel_blob_rw_k5Yg2nZXYe2FZ7vO_sYRD4e98LNJYV0zP9cBobHi89ewzAn` | Copy from your .env file |

**How to add:**
1. Click "Add Another" or "Add New"
2. Name: `PAYLOAD_SECRET`
3. Value: `a49fed185ccf5963f457262c`
4. Environment: Select **Production** ✅ (and Preview, Development if needed)
5. Type: **Secret** 🔐
6. Click "Save"

Repeat for `BLOB_READ_WRITE_TOKEN`.

---

### 2. Check Runtime Logs

1. Go to **Vercel Dashboard → Deployments**
2. Click your latest deployment
3. Click **"Runtime Logs"** tab
4. Look for error messages like:
   - `Missing environment variable`
   - `Database connection failed`
   - `Error: secret is required`
   - Stack traces showing what failed

---

### 3. Database Initialization

Your database might be empty (no tables). Payload CMS will auto-create tables on first successful deployment.

**What happens automatically:**
- On first successful deployment with correct env vars
- Payload will detect empty database
- Create all required tables
- Ready for admin user creation

**If migrations fail:**
You can manually run migrations locally:
```bash
npm run payload:migrate
```

---

### 4. Redeploy After Fixing

After adding environment variables:
1. Go to **Deployments**
2. Find latest deployment
3. Click **three dots (•••)** menu
4. Click **"Redeploy"**
5. ✅ Check "Use existing Build Cache" (faster)
6. Click **"Redeploy"**

---

## 🔍 Common Error Messages & Fixes

### Error: "secret is required"
**Cause:** `PAYLOAD_SECRET` is missing or empty
**Fix:** Add `PAYLOAD_SECRET` environment variable in Vercel

### Error: "Failed to connect to database"
**Cause:** `DATABASE_URL` is wrong or database is unreachable
**Fix:** 
- Check DATABASE_URL is set correctly
- Verify Neon database is running
- Check if connection string includes SSL settings

### Error: "BLOB_READ_WRITE_TOKEN is not defined"
**Cause:** File upload will fail without this token
**Fix:** Add `BLOB_READ_WRITE_TOKEN` from your .env file

### Build succeeds but runtime fails
**Cause:** Environment variables are set for wrong environment
**Fix:** Make sure variables are set for **Production** environment (not just Preview)

---

## 🎯 Step-by-Step Recovery

1. ✅ **Add PAYLOAD_SECRET to Vercel** (most common issue)
2. ✅ **Add BLOB_READ_WRITE_TOKEN to Vercel**
3. ✅ **Redeploy from Vercel dashboard**
4. ✅ **Wait 2-3 minutes for deployment**
5. ✅ **Visit your site** - should load now
6. ✅ **Go to /admin** - create first user
7. ✅ **Start uploading content!**

---

## 📱 Quick Test

After redeploying, test these URLs:

```
https://your-domain.vercel.app/          → Should show homepage
https://your-domain.vercel.app/admin     → Should show login screen
https://your-domain.vercel.app/about     → Should show about page
```

If homepage loads but `/admin` fails:
- Database connection is working
- Payload CMS initialization issue
- Check Runtime Logs for Payload-specific errors

---

## 🆘 Still Not Working?

**Get detailed logs:**
1. Vercel Dashboard → Deployments → Runtime Logs
2. Copy the full error message
3. Look for lines with "Error:" or "Failed:"

**Check build logs:**
1. Click deployment → "Building" tab
2. Look for build failures
3. TypeScript errors show here

**Common fixes:**
- Clear build cache and redeploy
- Check all env vars are type "Secret" (not "Config")
- Verify DATABASE_URL format is correct
- Ensure Neon database is active (not paused)

---

## ✅ Success Indicators

Your deployment is working when:
- Homepage loads without errors ✅
- `/admin` shows Payload login screen ✅
- No errors in Runtime Logs ✅
- Can create admin user ✅
- Can upload media files ✅
