# AI Systems Engineer Research Portfolio

A production-ready personal research and developer portfolio website for an AI Systems Engineer applying to international research fellowships. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

### Design & User Experience
- **Research-Oriented Design**: Clean, professional, academic aesthetic similar to research lab websites
- **Academic Color Palette**: Deep blue and slate gray theme with subtle gradients
- **Dark Mode Support**: Full theme switching capability with next-themes
- **Responsive Design**: Fully responsive across all devices (mobile, tablet, desktop)
- **Smooth Animations**: Scroll-triggered fade-ins, transitions, and micro-interactions
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation

### Content Sections
1. **Hero Section**: Large introduction with name, title, fellowship badge, and CTAs
2. **Research Interests**: Grid layout showcasing 6 key research areas with icons
3. **Featured Projects**: Project cards with modal views for detailed information
4. **Professional Experience**: Timeline layout with achievements and responsibilities
5. **Technical Skills**: Visual skill proficiency indicators organized by category
6. **Social Impact Work**: Dedicated section highlighting NGO collaboration
7. **Publications & Writing**: Technical articles with external links
8. **Education**: Academic credentials with timeline design
9. **Contact Section**: Secure form with social links and collaboration info

### Additional Pages
- `/research` - Detailed research interests with potential research questions
- `/publications` - Complete list of articles and writing
- `/projects` - Full portfolio of all projects
- `/blog` - Blog placeholder page (ready for future content)

### Technical Features
- **Backend Ready**: Contact form and CV download tracking ready for Node.js backend integration
- **Security Protections**:
  - Client-side rate limiting (3 submissions/hour, 60s cooldown)
  - Input sanitization and XSS protection
  - Honeypot field for bot detection
  - CSRF-like token validation
  - Email validation
- **SEO Optimized**: Comprehensive meta tags, Open Graph, Twitter Cards
- **Performance**: Optimized builds, lazy loading, efficient rendering
- **TypeScript**: Fully typed for maintainability
- **Form Validation**: react-hook-form with zod schema validation

## Setup Instructions

### 1. Prerequisites
- Node.js 18+ installed
- (Optional) Node.js backend with MongoDB for contact form and analytics

### 2. Environment Variables
Configure your backend API URL in `.env`:
```
# Example:
# NEXT_PUBLIC_API_URL=http://localhost:5000
# MONGODB_URI=mongodb://localhost:27017/portfolio
```

### 3. Add Your CV/Resume
Place your PDF resume at:
```
/public/resume.pdf
```
The download functionality is ready and can be integrated with your backend for tracking.

### 4. Backend Integration (Optional)
To enable contact form submissions and CV download tracking:
1. Create API endpoints in your Node.js backend:
   - `POST /api/contact` - Handle contact form submissions
   - `POST /api/track-download` - Track CV downloads
2. Update the TODO comments in:
   - `/components/sections/ContactSection.tsx`
   - `/components/CVDownloadDialog.tsx`

### 5. Customize Your Content

#### Update Personal Information
Edit `/lib/data.ts` to customize:
- Research interests
- Projects (descriptions, technologies, impact)
- Work experience
- Skills and proficiency levels
- Publications
- Education
- Social impact work
- Personal info (name, email, social links)

#### Update Links
In `/lib/data.ts`, update:
```typescript
export const personalInfo = {
  name: 'Your Name',
  email: 'your.email@example.com',
  linkedin: 'https://linkedin.com/in/yourprofile',
  github: 'https://github.com/yourprofile',
  // ... other fields
};
```

### 5. Install Dependencies
```bash
npm install
```

### 6. Development
```bash
npm run dev
```
Visit `http://localhost:3000`

### 7. Build for Production
```bash
npm run build
```

### 8. Deploy to Vercel
The project is ready for immediate deployment to Vercel:

1. Push your code to GitHub
2. Import the repository in Vercel
3. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy!

Vercel will automatically detect Next.js and configure the build.

## Database Schema

### Contact Submissions
```sql
- id (uuid, primary key)
- name (text)
- email (text)
- message (text)
- ip_hash (text, for rate limiting)
- user_agent (text)
- submitted_at (timestamptz)
- read (boolean)
```

### CV Downloads
```sql
- id (uuid, primary key)
- ip_hash (text)
- user_agent (text)
- downloaded_at (timestamptz)
- referrer (text)
```

## Tech Stack

- **Framework**: Next.js 13 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Database**: Supabase (PostgreSQL)
- **Form Handling**: react-hook-form + zod
- **Icons**: Lucide React
- **Theme**: next-themes
- **Notifications**: sonner

## Security Features

1. **Rate Limiting**: Prevents spam with local storage-based tracking
2. **Input Sanitization**: All user inputs are sanitized before processing
3. **Bot Protection**: Honeypot fields and user agent detection
4. **Email Validation**: Proper email format validation
5. **CSRF Protection**: Token-based validation for form submissions
6. **Supabase RLS**: Row-level security policies on database tables

## Performance Optimizations

- Static page generation where possible
- Optimized images (when added)
- Lazy loading of sections
- Minimal bundle sizes with tree shaking
- Efficient re-renders with React hooks
- Intersection Observer for scroll animations

## Customization Tips

### Changing Colors
Edit `/app/globals.css` CSS variables:
```css
:root {
  --primary: 215 60% 35%;  /* Deep blue */
  --secondary: 215 20% 92%; /* Light gray */
  /* ... other colors */
}
```

### Adding New Sections
1. Create component in `/components/sections/`
2. Import and add to `/app/page.tsx`
3. Update navigation in `/components/Navigation.tsx`

### Modifying Animations
Edit `/tailwind.config.ts` keyframes and animations

## Support & Contact

For fellowship-related inquiries, use the contact form on the website or reach out directly via the social links provided.

## License

Private portfolio project - All rights reserved.

---

**Note**: Remember to replace placeholder data in `/lib/data.ts` with your actual information, and add your resume PDF to `/public/resume.pdf` before deploying.
