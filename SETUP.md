# Portfolio Setup & Customization Guide

## Quick Start

Your premium cinematic portfolio is ready to go! The site is currently running with placeholder data.

## Customization Steps

### 1. Update Portfolio Data
Edit `/data/portfolio.ts` with your actual projects:

```typescript
export const portfolioItems = [
  {
    id: 1,
    title: "Your Project Title",
    category: "Ads", // Change to: Ads, Reels, YouTube, Cinematic
    thumbnail: "https://your-image-url.com/image.jpg", // Replace with real image
    duration: "2:45",
  },
];
```

### 2. Update Testimonials
Replace testimonials in `/data/portfolio.ts`:

```typescript
export const testimonials = [
  {
    id: 1,
    name: "Client Name",
    role: "Your Role",
    content: "Your testimonial text here",
    avatar: "https://avatar-url.com/image.jpg",
  },
];
```

### 3. Update Contact Information
In `/components/contact.tsx`, update:
- **WhatsApp**: Change the phone number in the `href="https://wa.me/PHONENUMBER"`
- **Email**: Update in the `href="mailto:your@email.com"`

In `/components/footer.tsx`, update social media links:
```tsx
{ icon: Instagram, href: "https://instagram.com/YOUR_HANDLE" }
{ icon: Linkedin, href: "https://linkedin.com/in/YOUR_PROFILE" }
{ icon: Twitter, href: "https://twitter.com/YOUR_HANDLE" }
{ icon: Github, href: "https://github.com/YOUR_USERNAME" }
```

### 4. Update Personal Information
- **Hero Section**: Edit `/components/hero.tsx` - Change headline and subheadline
- **About Section**: Edit `/components/about.tsx` - Update your bio and timeline
- **Skills**: Update the skills array in `/data/portfolio.ts`

### 5. Customize Colors
Edit `/app/globals.css` to change the color scheme:

```css
:root {
  --background: #0B0B0B;      /* Dark background */
  --primary: #FF6A00;         /* Orange accent */
  --secondary: #141414;       /* Cards */
  --muted-foreground: #A1A1AA; /* Secondary text */
  /* ... other colors ... */
}
```

### 6. Add Your Videos/Images
- Replace video thumbnails with your portfolio images
- Update the before/after slider video in `/components/before-after-slider.tsx`
- Optimize images for web (use WebP format for better performance)

## Image & Video Recommendations

### Portfolio Thumbnails
- **Size**: 600x400px or 16:9 aspect ratio
- **Format**: WebP or optimized JPG
- **Quality**: High-quality previews of your best work

### Video Files
- **Format**: MP4 (H.264 codec)
- **Resolution**: 1080p or higher
- **Hosting**: Use Pexels, Unsplash, or your own CDN

## SEO Optimization

Update metadata in `/app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: "Your Name | Professional Video Editor",
  description: "Your unique value proposition - what makes you special",
  // Add more metadata as needed
};
```

## Features Overview

### Sections
1. **Hero** - Eye-catching introduction with CTAs
2. **Portfolio** - Filterable project showcase (5 categories)
3. **Best Edits** - Featured 4 top-performing projects
4. **Before/After Slider** - Interactive comparison demo
5. **Stats** - Animated numbers showcasing impact
6. **About** - Your story and timeline
7. **Process** - How you work (4-step workflow)
8. **Testimonials** - Client feedback carousel
9. **Contact** - Multiple ways to reach you
10. **Footer** - Social links and quick navigation

### Interactive Elements
- Smooth scroll animations
- Hover effects on all interactive elements
- Custom animated cursor
- Mobile-responsive hamburger menu
- Auto-rotating testimonials
- Animated counters for stats
- Before/after comparison slider
- Glassmorphic UI elements with neon glow

## Deployment

### Deploy to Vercel (Recommended)
```bash
# Connect your GitHub repo or push code
vercel deploy
```

### Deploy to Other Platforms
```bash
# Build the project
pnpm build

# Start production server
pnpm start
```

## Performance Tips

1. **Optimize Images**
   - Use WebP format
   - Compress with TinyPNG or ImageOptim
   - Use Next.js Image component (already implemented)

2. **Lazy Load**
   - Portfolio items load on scroll
   - Videos only play in viewport

3. **Monitor Performance**
   - Use Vercel Analytics
   - Check PageSpeed Insights
   - Test mobile performance

## Troubleshooting

### Images Not Loading
- Check image URLs are accessible
- Verify CORS settings if using external images
- Use absolute URLs, not relative paths

### Animations Janky
- Clear browser cache
- Check network tab for large files
- Reduce particle count in background

### Contact Form Not Working
- Update email configuration
- Ensure proper form submission endpoint
- Check spam folder for test emails

## Environment Variables (Optional)

Create `.env.local` for production features:

```env
# For email notifications (future feature)
NEXT_PUBLIC_EMAIL_SERVICE_KEY=your_key_here

# For analytics
NEXT_PUBLIC_GA_ID=your_ga_id
```

## Need Help?

1. Check `PORTFOLIO_README.md` for detailed documentation
2. Review component code comments
3. Ensure all URLs and contact info are updated
4. Test on mobile and desktop devices

---

**Ready to launch?** Your portfolio is production-ready. Just customize the content and deploy!
