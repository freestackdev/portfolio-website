# Customization Guide

This guide shows you exactly what to customize to make this portfolio your own.

## Step 1: Update Personal Information

### File: `/lib/data.ts`

Find the `personalInfo` object and update:

```typescript
export const personalInfo = {
  name: 'Your Full Name',
  title: 'Your Professional Title',
  subtitle: 'Your tagline or brief description',
  fellowshipBadge: 'Applying for [Your Fellowship Name]',
  email: 'your.email@domain.com',
  linkedin: 'https://linkedin.com/in/yourprofile',
  github: 'https://github.com/yourprofile',
  location: 'Your City, Country',
  bio: 'Your professional bio...',
  researchFocus: 'Your Research Focus Area',
  footerStatement: 'Your professional statement...'
};
```

## Step 2: Update Research Interests

### File: `/lib/data.ts`

Edit the `researchInterests` array:

```typescript
export const researchInterests: ResearchInterest[] = [
  {
    id: '1',
    title: 'Your Research Area 1',
    description: 'Detailed description of your research interest...',
    icon: 'IconName' // Choose from Lucide React icons
  },
  // Add up to 6 research interests
];
```

### Available Icons
Browse icons at: https://lucide.dev/icons
Common choices: `Leaf`, `Brain`, `Cpu`, `Globe`, `Heart`, `Lightbulb`, `Rocket`, `Shield`, `Zap`

## Step 3: Update Projects

### File: `/lib/data.ts`

Modify the `projects` array:

```typescript
export const projects: Project[] = [
  {
    id: '1',
    title: 'Your Project Name',
    description: 'Brief one-line description',
    longDescription: 'Detailed project description...',
    impact: 'What impact did this project have? Include metrics.',
    technologies: ['Tech1', 'Tech2', 'Tech3'],
    category: 'Category Name',
    featured: true, // Show on home page
    githubUrl: 'https://github.com/you/project', // Optional
    demoUrl: 'https://demo-url.com', // Optional
    imageUrl: '/projects/image.jpg' // Optional, add to /public/projects/
  },
];
```

## Step 4: Update Work Experience

### File: `/lib/data.ts`

Edit the `experience` array:

```typescript
export const experience: Experience[] = [
  {
    id: '1',
    role: 'Your Job Title',
    company: 'Company Name',
    location: 'City, Country',
    startDate: 'YYYY-MM', // e.g., '2020-01'
    endDate: 'YYYY-MM', // Empty string if current
    current: true, // or false
    description: [
      'Key responsibility 1',
      'Key responsibility 2',
      'Key responsibility 3'
    ],
    highlights: [
      'Notable achievement 1 with metrics',
      'Notable achievement 2 with impact',
      'Notable achievement 3'
    ]
  },
];
```

## Step 5: Update Technical Skills

### File: `/lib/data.ts`

Modify the `skills` array:

```typescript
export const skills: Skill[] = [
  {
    category: 'Skill Category Name',
    skills: [
      { name: 'Skill Name', level: 90 }, // Level 0-100
      { name: 'Another Skill', level: 85 },
    ]
  },
];
```

## Step 6: Update Publications

### File: `/lib/data.ts`

Edit the `publications` array:

```typescript
export const publications: Publication[] = [
  {
    id: '1',
    title: 'Article Title',
    description: 'Brief description of the article...',
    date: 'YYYY-MM-DD',
    url: 'https://link-to-article.com',
    platform: 'Medium', // or 'Blog', 'arXiv', etc.
    readTime: '10 min read' // Optional
  },
];
```

## Step 7: Update Education

### File: `/lib/data.ts`

Modify the `education` array:

```typescript
export const education: Education[] = [
  {
    id: '1',
    degree: 'Degree Name',
    institution: 'University Name',
    location: 'City, Country',
    startDate: 'YYYY',
    endDate: 'YYYY',
    description: 'Optional description or achievements'
  },
];
```

## Step 8: Update Social Impact Work

### File: `/lib/data.ts`

Edit the `socialImpact` array:

```typescript
export const socialImpact: SocialImpact[] = [
  {
    id: '1',
    title: 'Project Title',
    organization: 'Organization Name',
    description: 'What the project does...',
    impact: [
      'Impact metric 1',
      'Impact metric 2',
      'Impact metric 3'
    ],
    region: 'Geographic Region',
    technologies: ['Tech1', 'Tech2'],
    imageUrl: '/impact/image.jpg' // Optional
  },
];
```

## Step 9: Add Your Resume

Place your PDF resume at:
```
/public/resume.pdf
```

The file MUST be named exactly `resume.pdf`

## Step 10: Update SEO Metadata

### File: `/app/layout.tsx`

Find the `metadata` object and update:

```typescript
export const metadata: Metadata = {
  metadataBase: new URL('https://yourdomain.com'), // Your domain
  title: {
    default: 'Your Name | Your Title',
    template: '%s | Your Name'
  },
  description: 'Your professional summary...',
  // Update other fields as needed
};
```

## Step 11: Update Sitemap

### File: `/public/sitemap.xml`

Replace all URLs with your domain:

```xml
<loc>https://yourdomain.com/</loc>
<!-- Update all <loc> tags -->
```

Update the `<lastmod>` dates to today's date.

## Step 12: Update Robots.txt

### File: `/public/robots.txt`

Update the sitemap URL:

```
Sitemap: https://yourdomain.com/sitemap.xml
```

## Optional Customizations

### Change Color Theme

Edit `/app/globals.css`:

```css
:root {
  --primary: 215 60% 35%; /* Change hue for different color */
  --secondary: 215 20% 92%;
  /* Adjust other colors as needed */
}
```

### Change Font

Edit `/app/layout.tsx`:

```typescript
import { Inter, Roboto } from 'next/font/google';

const roboto = Roboto({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
});

// Use roboto.className instead of inter.className
```

### Add New Research Interest Icons

1. Browse icons: https://lucide.dev/icons
2. Find icon name (e.g., `Sparkles`)
3. Update `icon` field in research interest:
   ```typescript
   icon: 'Sparkles'
   ```

### Modify Navigation Links

Edit `/components/Navigation.tsx`:

```typescript
const navItems = [
  { label: 'Research', href: '#research' },
  { label: 'Projects', href: '#projects' },
  // Add/remove/modify as needed
];
```

### Change Fellowship Badge

Edit `/lib/data.ts`:

```typescript
fellowshipBadge: 'Your Custom Badge Text'
```

## Testing Your Changes

After making changes:

```bash
# Test in development
npm run dev

# Visit http://localhost:3000
# Check all sections and links
# Test contact form
# Test CV download

# Build for production
npm run build

# If build succeeds, you're ready to deploy!
```

## Common Customization Scenarios

### Scenario 1: Adding a New Project
1. Open `/lib/data.ts`
2. Add new object to `projects` array
3. Set `featured: true` to show on home page
4. Save and test

### Scenario 2: Changing Colors to Green Theme
```css
/* In /app/globals.css */
:root {
  --primary: 142 71% 45%; /* Green */
  --accent: 142 71% 55%;
}
```

### Scenario 3: Adding Project Images
1. Create folder: `/public/projects/`
2. Add image: `/public/projects/my-project.jpg`
3. Reference in data: `imageUrl: '/projects/my-project.jpg'`
4. Images will be shown in project cards

### Scenario 4: Removing Social Impact Section
1. Open `/app/page.tsx`
2. Remove: `<SocialImpactSection />`
3. Remove import at top of file

### Scenario 5: Adding More Skills
```typescript
{
  category: 'Data Science',
  skills: [
    { name: 'Python', level: 95 },
    { name: 'TensorFlow', level: 85 },
    { name: 'Pandas', level: 90 },
  ]
}
```

## Troubleshooting

### Issue: Build fails after changes
- Check for TypeScript errors: `npm run typecheck`
- Verify all quotes and brackets are closed
- Ensure all required fields are filled

### Issue: Changes not showing
- Clear browser cache (Ctrl+Shift+R / Cmd+Shift+R)
- Restart dev server
- Check console for errors

### Issue: Icons not displaying
- Verify icon name matches Lucide React icon exactly
- Check spelling and capitalization
- Ensure icon exists at https://lucide.dev/icons

## Need Help?

1. Check TypeScript errors: `npm run typecheck`
2. Check build: `npm run build`
3. Review browser console for errors
4. Ensure all required fields in types are filled

---

**Pro Tip**: Make small changes and test frequently. Always run `npm run build` before deploying to ensure everything works in production!
