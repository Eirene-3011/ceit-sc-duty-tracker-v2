# CEIT-SC Duty Tracker v2 - Deployment Guide

Complete step-by-step guide to deploy the application to production using free services.

## Overview

This guide covers deploying:
- **Frontend**: Netlify (free tier)
- **Backend**: Railway or Render (free tier)
- **Database**: Supabase (free tier)

## Prerequisites

- GitHub account (for version control)
- Netlify account (free)
- Railway or Render account (free)
- Supabase account (free)
- Node.js 18+ installed locally

---

## Step 1: Prepare Your Code

### 1.1 Initialize Git Repository

```bash
cd ceit-sc-duty-tracker-v2
git init
git add .
git commit -m "Initial commit: CEIT-SC Duty Tracker v2"
```

### 1.2 Push to GitHub

1. Create a new repository on GitHub (don't initialize with README)
2. Add remote and push:

```bash
git remote add origin https://github.com/YOUR_USERNAME/ceit-sc-duty-tracker-v2.git
git branch -M main
git push -u origin main
```

---

## Step 2: Set Up Database (Supabase)

### 2.1 Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign up or log in
4. Create a new project:
   - Project name: `ceit-sc-duty-tracker`
   - Database password: Create a strong password
   - Region: Choose closest to your location
   - Pricing plan: Free

### 2.2 Get Connection String

1. In Supabase dashboard, go to **Settings** → **Database**
2. Copy the **Connection string** (URI format)
3. Replace `[YOUR-PASSWORD]` with your database password
4. Format: `postgresql://postgres:[PASSWORD]@[HOST]:[PORT]/postgres`

### 2.3 Create Tables

1. Go to **SQL Editor** in Supabase
2. Create a new query
3. Copy and paste the schema from `drizzle/schema.ts` (convert to PostgreSQL syntax)

Or use Drizzle migrations:

```bash
# Locally first
DATABASE_URL="postgresql://..." pnpm db:push
```

---

## Step 3: Deploy Backend (Railway)

### 3.1 Create Railway Project

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "Create New Project"
4. Select "Deploy from GitHub repo"
5. Authorize and select your repository

### 3.2 Configure Environment Variables

1. In Railway dashboard, go to your project
2. Click "Variables"
3. Add all environment variables:

```
DATABASE_URL=postgresql://postgres:[PASSWORD]@[HOST]:[PORT]/postgres
JWT_SECRET=your-super-secret-key
VITE_APP_ID=your-manus-app-id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://oauth.manus.im
OWNER_OPEN_ID=your-owner-id
OWNER_NAME=CEIT-SC
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=your-api-key
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im
VITE_FRONTEND_FORGE_API_KEY=your-frontend-key
NODE_ENV=production
```

### 3.3 Configure Build Settings

1. Go to **Settings** → **Build**
2. Set build command: `pnpm build`
3. Set start command: `pnpm start`

### 3.4 Deploy

1. Railway will automatically deploy on push
2. Get your backend URL from the Railway dashboard
3. Save the URL (e.g., `https://your-app.railway.app`)

---

## Step 4: Deploy Frontend (Netlify)

### 4.1 Connect to Netlify

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Choose GitHub
4. Authorize Netlify with GitHub
5. Select your repository

### 4.2 Configure Build Settings

1. Set build command: `pnpm build`
2. Set publish directory: `dist`
3. Set base directory: `client` (if monorepo structure)

### 4.3 Set Environment Variables

1. Go to **Site settings** → **Build & deploy** → **Environment**
2. Add environment variables:

```
VITE_APP_ID=your-manus-app-id
VITE_OAUTH_PORTAL_URL=https://oauth.manus.im
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im
VITE_FRONTEND_FORGE_API_KEY=your-frontend-key
VITE_APP_TITLE=CEIT-SC Office Duty Tracker
VITE_APP_LOGO=https://your-logo-url.png
```

### 4.4 Deploy

1. Netlify will automatically deploy on push
2. Get your frontend URL from Netlify dashboard
3. Configure custom domain (optional)

---

## Step 5: Configure API Routing

### 5.1 Update Backend URL in Frontend

The backend URL should be automatically detected, but if needed:

1. Update `client/src/lib/trpc.ts` with backend URL
2. Commit and push
3. Netlify will redeploy automatically

### 5.2 CORS Configuration

Ensure backend allows requests from your Netlify domain:

In `server/_core/index.ts`, configure CORS:

```typescript
app.use(cors({
  origin: ['https://your-netlify-domain.netlify.app'],
  credentials: true,
}));
```

---

## Step 6: Verify Deployment

### 6.1 Test Frontend

1. Visit your Netlify URL
2. Test officer registration
3. Test duty login/logout
4. Verify admin portal access

### 6.2 Test Backend

1. Check API responses from browser console
2. Verify database operations
3. Test authentication flow

### 6.3 Test Database

1. Register a test officer
2. Verify data appears in Supabase
3. Check duty logs are recorded

---

## Step 7: Post-Deployment

### 7.1 Set Up Custom Domain (Optional)

**Netlify:**
1. Go to **Site settings** → **Domain management**
2. Add custom domain
3. Update DNS records

**Railway:**
1. Go to **Settings** → **Domains**
2. Add custom domain
3. Update DNS records

### 7.2 Enable HTTPS

Both Netlify and Railway provide free HTTPS automatically.

### 7.3 Set Up Monitoring

1. **Netlify**: Built-in analytics and monitoring
2. **Railway**: Built-in logs and monitoring
3. **Supabase**: Built-in database monitoring

### 7.4 Backup Strategy

1. Enable Supabase automated backups
2. Export database regularly
3. Keep GitHub repository updated

---

## Troubleshooting

### Build Failures

**Issue**: `pnpm: command not found`
- **Solution**: Install pnpm: `npm install -g pnpm`

**Issue**: Database connection error
- **Solution**: Verify `DATABASE_URL` environment variable
- Check database is running and accessible

**Issue**: Port already in use
- **Solution**: Change port in `server/_core/index.ts`

### Deployment Issues

**Issue**: Frontend can't reach backend
- **Solution**: Check CORS configuration
- Verify backend URL in frontend code
- Check network tab in browser DevTools

**Issue**: Authentication fails
- **Solution**: Verify OAuth credentials
- Check JWT_SECRET is set
- Clear browser cookies and retry

### Database Issues

**Issue**: Tables don't exist
- **Solution**: Run `pnpm db:push` after deployment
- Check database connection string
- Verify migrations ran successfully

---

## Environment Variables Reference

| Variable | Purpose | Example |
|----------|---------|---------|
| `DATABASE_URL` | Database connection | `postgresql://...` |
| `JWT_SECRET` | Session signing key | `super-secret-key` |
| `VITE_APP_ID` | OAuth app ID | `your-app-id` |
| `OAUTH_SERVER_URL` | OAuth server | `https://api.manus.im` |
| `OWNER_OPEN_ID` | Owner identifier | `owner-id` |
| `OWNER_NAME` | Organization name | `CEIT-SC` |
| `NODE_ENV` | Environment | `production` |

---

## Performance Optimization

### Frontend
- Enable Netlify caching
- Optimize images
- Minify CSS/JS (automatic)
- Use CDN for static assets

### Backend
- Enable Railway auto-scaling
- Use database connection pooling
- Cache frequently accessed data
- Monitor API response times

### Database
- Create indexes on frequently queried columns
- Archive old duty logs
- Monitor query performance
- Use Supabase's query performance tools

---

## Security Checklist

- [ ] Change default admin password
- [ ] Enable HTTPS everywhere
- [ ] Set up CORS properly
- [ ] Validate all user inputs
- [ ] Use environment variables for secrets
- [ ] Enable database backups
- [ ] Set up monitoring and alerts
- [ ] Regular security updates
- [ ] Review access logs

---

## Support & Maintenance

### Regular Tasks
- Monitor application logs
- Check database performance
- Review error reports
- Update dependencies monthly
- Backup database weekly

### Emergency Procedures
- Database down: Check Supabase status
- Backend down: Check Railway logs
- Frontend down: Check Netlify build logs
- Authentication issues: Clear cookies, check OAuth settings

---

## Cost Breakdown (Free Tier)

| Service | Cost | Limits |
|---------|------|--------|
| Netlify | Free | 300 mins/month build time |
| Railway | Free | $5/month credit |
| Supabase | Free | 500MB storage, 2GB bandwidth |

**Total**: Free (within free tier limits)

---

## Next Steps

1. ✅ Deploy to production
2. ✅ Test all features
3. ✅ Monitor performance
4. ✅ Collect user feedback
5. ✅ Plan future enhancements

---

**Last Updated**: March 2026  
**Version**: 2.0.0
