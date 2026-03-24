# Social Media & Images Setup Guide

## Social Media Links Added ✅

Your portfolio now includes comprehensive social media integration across the entire site.

### Where Social Links Appear:

1. **Footer** (all pages)
   - Email
   - LinkedIn
   - GitHub
   - Facebook
   - Instagram
   - Twitter

2. **Contact Section** (homepage)
   - All social media with descriptions
   - Click to connect on each platform
   - Visual icons for easy recognition

### Customizing Social Media Links

Edit `/lib/data.ts` and update the `socialLinks` array:

```typescript
export const socialLinks: SocialLink[] = [
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/YOUR_USERNAME',  // Update this
    icon: 'Linkedin'
  },
  {
    name: 'GitHub',
    url: 'https://github.com/YOUR_USERNAME',  // Update this
    icon: 'Github'
  },
  {
    name: 'Facebook',
    url: 'https://facebook.com/YOUR_USERNAME',  // Update this
    icon: 'Facebook'
  },
  {
    name: 'Instagram',
    url: 'https://instagram.com/YOUR_USERNAME',  // Update this
    icon: 'Instagram'
  },
  {
    name: 'Twitter',
    url: 'https://twitter.com/YOUR_USERNAME',  // Update this
    icon: 'Twitter'
  }
];
```

### Adding More Social Platforms

You can add any social platform supported by Lucide icons:

```typescript
// Example: Adding YouTube
{
  name: 'YouTube',
  url: 'https://youtube.com/@YOUR_CHANNEL',
  icon: 'Youtube'  // Must match Lucide icon name
}

// Example: Adding Medium
{
  name: 'Medium',
  url: 'https://medium.com/@YOUR_USERNAME',
  icon: 'BookOpen'  // Use appropriate Lucide icon
}
```

**Available Social Icons from Lucide:**
- `Linkedin` - LinkedIn
- `Github` - GitHub
- `Facebook` - Facebook
- `Instagram` - Instagram
- `Twitter` - Twitter/X
- `Youtube` - YouTube
- `Dribbble` - Dribbble
- `Twitch` - Twitch
- `Slack` - Slack
- `MessageCircle` - WhatsApp/Telegram
- `Mail` - Email (already included)

Browse all icons: https://lucide.dev/icons

### Removing Social Platforms

Simply delete the entry from the `socialLinks` array in `/lib/data.ts`:

```typescript
// To remove Facebook, just delete these lines:
{
  name: 'Facebook',
  url: 'https://facebook.com/akshaymulgavkar',
  icon: 'Facebook'
},
```

---

## Social Impact Image Carousel ✅

Your Social Impact section now features an image carousel for each project!

### Features:

- **Multiple Images**: Show 2+ images per project
- **Navigation**: Left/right arrows to browse images
- **Responsive**: Adapts to all screen sizes
- **Smooth Transitions**: Professional carousel animations
- **Optimized Loading**: First image loads with priority

### Adding Images to Social Impact Projects

#### Step 1: Prepare Your Images

1. **Create images folder** (already created):
   ```
   /public/impact/
   ```

2. **Add your images**:
   - `apcom-1.jpg` - First image for APCOM project
   - `apcom-2.jpg` - Second image for APCOM project

3. **Image specifications**:
   - Format: JPG or PNG
   - Aspect ratio: 16:9 (e.g., 1200x675px)
   - File size: < 500KB per image
   - Quality: 80-90% (web-optimized)

#### Step 2: Update Data Configuration

The images are already configured in `/lib/data.ts`:

```typescript
export const socialImpact: SocialImpact[] = [
  {
    id: '1',
    title: 'Digital Capacity Assessment Platform',
    organization: 'APCOM',
    // ... other fields ...
    images: [
      '/impact/apcom-1.jpg',   // First image
      '/impact/apcom-2.jpg'    // Second image
    ]
  }
];
```

#### Step 3: Add More Images

To add more images to a project:

```typescript
images: [
  '/impact/apcom-1.jpg',
  '/impact/apcom-2.jpg',
  '/impact/apcom-3.jpg',   // Add third image
  '/impact/apcom-4.jpg'    // Add fourth image
]
```

#### Step 4: Add Images to New Projects

When adding a new social impact project:

```typescript
{
  id: '2',
  title: 'New Project Title',
  organization: 'Organization Name',
  description: 'Project description...',
  impact: ['Impact point 1', 'Impact point 2'],
  region: 'Your Region',
  technologies: ['Tech1', 'Tech2'],
  images: [
    '/impact/project2-1.jpg',
    '/impact/project2-2.jpg'
  ]
}
```

### What Images to Use

**Good choices for Social Impact projects:**

1. **Platform Screenshots**
   - Dashboard views
   - Mobile app interfaces
   - Data visualization examples
   - User workflows

2. **Field Photos**
   - Platform being used in real settings
   - Community members benefiting (with permission)
   - Team training sessions
   - Deployment activities

3. **Impact Visuals**
   - Before/after comparisons
   - Geographic coverage maps
   - Success metrics graphs
   - Testimonial quotes with backgrounds

4. **Professional Photos**
   - Team collaboration
   - Workshop or conference presentations
   - Awards or recognition
   - Partnership activities

### Image Sources

**If you don't have project photos:**

1. **Free Stock Photos** (use with caution, prefer real photos):
   - Pexels: https://www.pexels.com
   - Unsplash: https://unsplash.com
   - Pixabay: https://pixabay.com

2. **Create Mockups**:
   - Screenshot your platforms/apps
   - Use browser developer tools for responsive views
   - Create data visualizations from real metrics
   - Design simple infographics

### Image Optimization

Before adding images:

1. **Resize**: Use 1200x675px (16:9) or 1920x1080px
2. **Compress**: Use tools like:
   - TinyPNG: https://tinypng.com
   - Squoosh: https://squoosh.app
   - ImageOptim (Mac)
3. **Format**: Convert to JPG for photos, PNG for graphics with transparency
4. **Filename**: Use descriptive names: `apcom-dashboard.jpg` not `IMG_1234.jpg`

### Testing the Carousel

After adding images:

```bash
npm run dev
```

Visit http://localhost:3000 and scroll to the Social Impact section:
- Images should load automatically
- Click left/right arrows to navigate
- Carousel should be smooth and responsive
- Works on mobile and desktop

---

## Quick Setup Checklist

### Social Media Links
- [ ] Update LinkedIn URL in `/lib/data.ts`
- [ ] Update GitHub URL
- [ ] Update or remove Facebook URL
- [ ] Update or remove Instagram URL
- [ ] Update or remove Twitter URL
- [ ] Add any additional platforms
- [ ] Test all links work correctly

### Social Impact Images
- [ ] Prepare 2+ images per project (1200x675px, < 500KB)
- [ ] Add images to `/public/impact/` folder
- [ ] Verify image paths in `/lib/data.ts`
- [ ] Test carousel navigation
- [ ] Check mobile responsiveness
- [ ] Optimize loading performance

---

## Troubleshooting

### Social Links Not Showing
- Check `socialLinks` array in `/lib/data.ts`
- Verify icon names match Lucide icons
- Rebuild: `npm run build`

### Images Not Loading
- Verify files are in `/public/impact/`
- Check exact filenames match (case-sensitive)
- Ensure paths start with `/impact/`
- Clear browser cache

### Carousel Not Working
- Must have 2+ images for navigation arrows
- Check browser console for errors
- Verify image paths are correct

---

**Your portfolio now has full social media integration and visual project showcases!** 🎉
