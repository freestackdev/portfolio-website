# Deployment Guide

## Quick Deploy to Vercel

This portfolio is optimized for Vercel deployment and can be deployed in minutes.

### Step 1: Prepare Your Repository

```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: AI Systems Engineer Portfolio"

# Create a repository on GitHub and push
git remote add origin https://github.com/yourusername/your-repo-name.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

1. **Go to [Vercel](https://vercel.com)**
2. **Sign in** with your GitHub account
3. **Import Project**: Click "New Project" → Select your repository
4. **Configure Project**:
   - Framework Preset: Next.js (auto-detected)
   - Root Directory: `./`
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)

5. **Add Environment Variables**:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

6. **Deploy**: Click "Deploy"

Your site will be live at `https://your-project-name.vercel.app` in ~2 minutes!

### Step 3: Custom Domain (Optional)

1. Go to Project Settings → Domains
2. Add your custom domain (e.g., akshaymulgavkar.com)
3. Follow DNS configuration instructions
4. Update `metadataBase` in `/app/layout.tsx` with your domain

### Step 4: Post-Deployment

1. ✅ Add your resume PDF to `/public/resume.pdf`
2. ✅ Test contact form submission
3. ✅ Verify CV download tracking in Supabase
4. ✅ Check all pages load correctly
5. ✅ Test dark mode toggle
6. ✅ Verify responsive design on mobile

## Alternative: Deploy to Netlify

### Option 1: Git Integration

1. **Go to [Netlify](https://netlify.com)**
2. **Import**: "Add new site" → "Import an existing project"
3. **Connect**: Select your GitHub repository
4. **Configure**:
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Environment variables: Add Supabase credentials

### Option 2: Manual Deploy

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build the project
npm run build

# Deploy
netlify deploy --prod
```

## Environment Variables Reference

Required environment variables:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

## Build Optimization Tips

### 1. Image Optimization
If you add images to your projects:
```javascript
// Use Next.js Image component
import Image from 'next/image'

<Image
  src="/projects/project-name.jpg"
  alt="Project description"
  width={800}
  height={600}
  priority={false}
/>
```

### 2. Analytics (Optional)
Add Vercel Analytics:
```bash
npm install @vercel/analytics
```

Update `/app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

// Add in body
<Analytics />
```

### 3. Performance Monitoring
Enable Vercel Speed Insights:
```bash
npm install @vercel/speed-insights
```

## Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Environment Variables Not Working
- Ensure variables start with `NEXT_PUBLIC_` for client-side access
- Restart development server after adding new variables
- Redeploy after updating variables in Vercel/Netlify

### Contact Form Not Working
1. Check Supabase credentials in environment variables
2. Verify RLS policies in Supabase dashboard
3. Check browser console for errors
4. Ensure Supabase project is not paused

## Post-Deployment Checklist

- [ ] Custom domain configured
- [ ] SSL certificate active (auto via Vercel/Netlify)
- [ ] Resume PDF uploaded
- [ ] Contact form tested
- [ ] All social links updated
- [ ] Dark mode working
- [ ] Mobile responsive verified
- [ ] SEO meta tags correct
- [ ] Analytics tracking (if added)
- [ ] Sitemap accessible at `/sitemap.xml`
- [ ] robots.txt accessible

## Monitoring

### Supabase Dashboard
Monitor:
- Contact form submissions: Table `contact_submissions`
- CV downloads: Table `cv_downloads`
- Database usage and performance

### Vercel Dashboard
Monitor:
- Deployment status
- Build logs
- Performance metrics
- Error tracking

## Updating Content

To update portfolio content:

1. Edit `/lib/data.ts`
2. Commit and push changes
3. Vercel will auto-deploy (or manually deploy in Netlify)

Changes take effect in ~1-2 minutes.

## Support

For deployment issues:
- Vercel: https://vercel.com/docs
- Netlify: https://docs.netlify.com
- Supabase: https://supabase.com/docs

---

**Your portfolio is production-ready and optimized for international fellowship applications!**
