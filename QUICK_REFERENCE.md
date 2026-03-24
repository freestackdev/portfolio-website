# Quick Reference Card

## Social Media Links - How to Update

**File:** `/lib/data.ts`

**Find this section:**
```typescript
export const socialLinks: SocialLink[] = [
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/YOUR_USERNAME',  // ← Update
    icon: 'Linkedin'
  },
  // ... more links
];
```

**Update each URL** with your actual social media profiles.

---

## Social Impact Images - How to Add

**1. Prepare Images:**
- Size: 1200x675px (16:9)
- Format: JPG
- Max: 500KB each

**2. Name Them:**
- `apcom-1.jpg`
- `apcom-2.jpg`

**3. Location:**
```
/public/impact/
```

**4. Test:**
```bash
npm run dev
# Visit: http://localhost:3000
# Scroll to: Social Impact Work section
```

---

## Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run typecheck` | Check TypeScript errors |

---

## File Locations

| What | Where |
|------|-------|
| Social links | `/lib/data.ts` → `socialLinks` |
| Social impact data | `/lib/data.ts` → `socialImpact` |
| Impact images | `/public/impact/` |
| All content | `/lib/data.ts` |

---

## Where Social Links Appear

✅ Footer (all pages)
✅ Contact section (homepage)

---

## Carousel Features

- Shows 2+ images per project
- Left/right arrows to navigate
- Responsive on all devices
- Smooth transitions
- Optimized loading

---

## Need Help?

📖 **Full Guides:**
- `SOCIAL_MEDIA_SETUP.md` - Complete social media guide
- `CUSTOMIZATION_GUIDE.md` - How to customize everything
- `UPDATES_SUMMARY.md` - What changed recently

🔧 **Troubleshooting:**
1. Check file paths (case-sensitive!)
2. Clear browser cache
3. Run `npm run build` to check errors
4. Check browser console

---

**That's it! Update your URLs and add your images to go live.** ✨
