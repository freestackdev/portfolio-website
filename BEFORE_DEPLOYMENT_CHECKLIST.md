# Before Deployment Checklist

Use this checklist before deploying your portfolio to production.

## Content Customization

### Personal Information
- [ ] Updated name in `/lib/data.ts`
- [ ] Updated professional title
- [ ] Updated email address
- [ ] Updated LinkedIn URL
- [ ] Updated GitHub URL
- [ ] Updated fellowship badge text
- [ ] Updated research focus area
- [ ] Updated footer statement

### Research Interests
- [ ] Reviewed all 6 research interests
- [ ] Updated titles and descriptions
- [ ] Verified icon names are correct
- [ ] Ensured descriptions are accurate

### Projects
- [ ] Added/updated all projects
- [ ] Included impact metrics for each project
- [ ] Listed technologies for each project
- [ ] Set `featured: true` for main projects
- [ ] Updated GitHub/demo URLs (or removed if not applicable)
- [ ] Verified long descriptions are complete

### Professional Experience
- [ ] Updated company names
- [ ] Updated job titles
- [ ] Updated dates (start/end)
- [ ] Set `current: true` for current position
- [ ] Listed key responsibilities
- [ ] Included measurable achievements
- [ ] Verified all information is accurate

### Technical Skills
- [ ] Reviewed all skill categories
- [ ] Updated skill proficiency levels (honest assessment)
- [ ] Added/removed skills as appropriate
- [ ] Ensured skills align with experience

### Publications
- [ ] Added all published articles
- [ ] Updated article URLs
- [ ] Verified publication dates
- [ ] Added read time estimates

### Education
- [ ] Updated degree information
- [ ] Updated institution names
- [ ] Verified graduation dates
- [ ] Added relevant achievements

### Social Impact
- [ ] Updated project descriptions
- [ ] Included accurate impact metrics
- [ ] Verified organization names
- [ ] Updated geographic regions

## Files & Assets

### Resume/CV
- [ ] PDF resume added to `/public/resume.pdf`
- [ ] Filename is exactly `resume.pdf` (lowercase)
- [ ] PDF opens correctly
- [ ] File size is reasonable (< 5MB)

### Images (Optional)
- [ ] Project images added to `/public/projects/` (if using)
- [ ] Images optimized for web (< 500KB each)
- [ ] Image paths updated in data.ts

### Favicon (Optional)
- [ ] Custom favicon added to `/public/favicon.ico` (if desired)

## SEO & Metadata

### Layout Metadata
- [ ] Updated `metadataBase` URL in `/app/layout.tsx`
- [ ] Updated default title
- [ ] Updated description
- [ ] Reviewed keywords array
- [ ] Updated Open Graph title/description

### Sitemap
- [ ] Updated all URLs in `/public/sitemap.xml` to your domain
- [ ] Updated `<lastmod>` dates to current date

### Robots.txt
- [ ] Updated sitemap URL in `/public/robots.txt`

## Environment Variables

### Local Development
- [ ] `.env` file configured with your backend API URL (if using)
- [ ] Variables load correctly (`npm run dev` works)

### Production (Vercel/Netlify)
- [ ] `NEXT_PUBLIC_API_URL` added to deployment platform (if using backend)
- [ ] Backend API URL configured properly

## Backend Integration (Optional)

### API Endpoints
- [ ] Contact form API endpoint created (`POST /api/contact`)
- [ ] CV download tracking endpoint created (`POST /api/track-download`)
- [ ] MongoDB connection configured
- [ ] CORS configured to allow frontend domain

### Testing
- [ ] Submitted test contact form successfully
- [ ] Verified submission in MongoDB
- [ ] Downloaded CV and verified tracking works

## Testing

### Functionality
- [ ] All navigation links work
- [ ] Smooth scroll to sections works
- [ ] Contact form submits successfully
- [ ] CV download works
- [ ] Dark mode toggles correctly
- [ ] Mobile menu opens/closes
- [ ] Project modals open/close
- [ ] All external links open in new tabs

### Pages
- [ ] Home page (`/`) loads correctly
- [ ] Research page (`/research`) loads correctly
- [ ] Projects page (`/projects`) loads correctly
- [ ] Publications page (`/publications`) loads correctly
- [ ] Blog page (`/blog`) loads correctly

### Responsive Design
- [ ] Tested on mobile (< 768px)
- [ ] Tested on tablet (768px - 1024px)
- [ ] Tested on desktop (> 1024px)
- [ ] All sections are readable on small screens
- [ ] No horizontal scroll on mobile

### Cross-Browser Testing
- [ ] Tested in Chrome
- [ ] Tested in Firefox
- [ ] Tested in Safari (if Mac available)
- [ ] Tested in Edge
- [ ] Tested on mobile browser

### Accessibility
- [ ] Can navigate with keyboard (Tab key)
- [ ] Focus states visible
- [ ] Proper heading hierarchy (H1 → H2 → H3)
- [ ] Alt text for images (if added)
- [ ] Form labels present

### Performance
- [ ] Build completes successfully (`npm run build`)
- [ ] No TypeScript errors (`npm run typecheck`)
- [ ] No console errors in browser
- [ ] Page loads in < 3 seconds

## Security

### Contact Form
- [ ] Rate limiting works (try submitting 4 times quickly)
- [ ] Honeypot field is hidden
- [ ] Input sanitization prevents XSS
- [ ] Email validation works
- [ ] Error messages are user-friendly

### Data Protection
- [ ] No sensitive data in code
- [ ] Environment variables not committed to git
- [ ] API keys and secrets properly secured

## Final Checks

### Code Quality
- [ ] No TODO comments left in code
- [ ] No console.log statements in production code
- [ ] No placeholder text remaining
- [ ] No hardcoded test data

### Git
- [ ] Committed all changes
- [ ] Meaningful commit messages
- [ ] `.env` in `.gitignore`
- [ ] `node_modules/` in `.gitignore`
- [ ] `.next/` in `.gitignore`

### Documentation
- [ ] Reviewed README.md
- [ ] Reviewed DEPLOYMENT.md
- [ ] Deleted instruction files (if desired)

## Deployment

### Pre-Deployment
- [ ] `npm run build` succeeds
- [ ] `npm run typecheck` passes
- [ ] All tests pass
- [ ] Tested production build locally

### Post-Deployment
- [ ] Site is live and accessible
- [ ] SSL certificate active (https://)
- [ ] All pages load correctly
- [ ] Contact form works in production
- [ ] CV download works in production
- [ ] Environment variables configured
- [ ] Custom domain connected (if applicable)

### Monitoring
- [ ] Checked Vercel/Netlify dashboard
- [ ] Checked backend API health (if applicable)
- [ ] No deployment errors
- [ ] Build logs clean

## Social & Professional

### LinkedIn
- [ ] Updated LinkedIn with portfolio link
- [ ] Added portfolio to "Featured" section
- [ ] Updated headline/summary if needed

### GitHub
- [ ] Repository is public (if desired)
- [ ] README is professional
- [ ] About section filled
- [ ] Topics/tags added

### Other Platforms
- [ ] Updated resume with portfolio link
- [ ] Added to fellowship applications
- [ ] Shared on professional networks

---

## Ready to Deploy!

Once all items are checked, you're ready to deploy:

```bash
# Final build test
npm run build

# Commit everything
git add .
git commit -m "Production ready: AI Systems Engineer Portfolio"
git push

# Deploy to Vercel
# (Import project in Vercel dashboard)
```

**After deployment**, bookmark these:
- Live site URL
- Vercel/Netlify dashboard
- Backend API dashboard (if applicable)

**Congratulations on your professional portfolio!** 🎉
