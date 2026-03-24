# Quick Start Guide

Get your portfolio live in 15 minutes!

## 1. Add Your Resume (2 minutes)
```bash
# Place your PDF resume in the public folder
cp /path/to/your/resume.pdf public/resume.pdf
```

## 2. Update Your Information (5 minutes)

Open `lib/data.ts` and update:

```typescript
// 1. Personal Info
export const personalInfo = {
  name: 'Your Name',
  email: 'your.email@domain.com',
  linkedin: 'https://linkedin.com/in/yourprofile',
  github: 'https://github.com/yourprofile',
  // ... update all fields
};

// 2. Research Interests - update titles and descriptions

// 3. Projects - update with your projects

// 4. Experience - update with your work history

// 5. Skills - adjust proficiency levels

// 6. Publications - add your articles

// 7. Education - update degrees

// 8. Social Impact - update your community work
```

## 3. Test Locally (3 minutes)

```bash
# Install dependencies (if not done)
npm install

# Start development server
npm run dev

# Open http://localhost:3000

# Test:
✓ All sections display correctly
✓ Contact form works
✓ CV download works
✓ Dark mode toggles
✓ Mobile responsive
```

## 4. Deploy to Vercel (5 minutes)

### A. Push to GitHub
```bash
git add .
git commit -m "Initial portfolio setup"
git push origin main
```

### B. Deploy on Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your repository
4. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL` (from .env file)
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` (from .env file)
5. Click "Deploy"

### C. Your Site is Live!
🎉 Visit: `https://your-project.vercel.app`

## 5. Post-Deployment (Optional)

### Add Custom Domain
1. Vercel Dashboard → Your Project → Settings → Domains
2. Add your domain
3. Update DNS records (Vercel provides instructions)
4. Update `metadataBase` in `app/layout.tsx`
5. Update URLs in `public/sitemap.xml`

### Update Social Profiles
- [ ] Add portfolio link to LinkedIn
- [ ] Add to resume/CV
- [ ] Share on professional networks

## What You Get

✅ **Home Page**: Hero, Research, Projects, Experience, Skills, Impact, Publications, Education, Contact
✅ **Additional Pages**: /research, /projects, /publications, /blog
✅ **Security**: Rate limiting, sanitization, bot protection
✅ **Database**: Contact submissions and CV download tracking
✅ **SEO**: Optimized meta tags, sitemap, robots.txt
✅ **Design**: Academic theme, dark mode, responsive
✅ **Performance**: 340KB first load, static generation

## Need More Details?

- **Full Setup**: See `README.md`
- **Customization**: See `CUSTOMIZATION_GUIDE.md`
- **Deployment**: See `DEPLOYMENT.md`
- **Checklist**: See `BEFORE_DEPLOYMENT_CHECKLIST.md`

## Support

### Common Issues

**Build fails?**
```bash
npm run typecheck  # Check for errors
npm run build      # See build errors
```

**Changes not showing?**
```bash
# Clear cache
rm -rf .next
npm run dev
```

**Contact form not working?**
- Check environment variables
- Integrate with your Node.js backend API
- Check browser console for errors

---

**You're all set!** Your professional AI research portfolio is ready to impress fellowship committees. 🚀
