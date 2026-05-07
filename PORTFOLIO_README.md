# Srinesh Reddy - Professional Video Editor Portfolio

A premium, dark-themed, cinematic portfolio website built with Next.js 16, Framer Motion, and Tailwind CSS. Designed to instantly impress creators, brands, agencies, and startups.

## Features

### Visual Design
- **Premium Dark Theme**: Ultra-dark background (#0B0B0B) with orange accents (#FF6A00)
- **Glassmorphism Effects**: Frosted glass UI elements with blur and transparency
- **Neon Glow Accents**: Subtle glowing effects on interactive elements
- **Film Grain Texture**: Light film grain overlay for cinematic authenticity
- **Responsive Design**: Mobile-first approach with smooth scaling across all devices

### Interactive Components
- **Loading Screen**: Animated progress bar with rendering timeline aesthetic
- **Hero Section**: Full-screen hero with parallax background animations
- **Scroll Marquee**: Infinite scrolling text animation with low opacity
- **Portfolio Grid**: Filterable portfolio with 5 categories (All, Ads, Reels, YouTube, Cinematic)
- **Best Edits Showcase**: 2x2 grid of featured projects with hover effects
- **Before/After Slider**: Interactive comparison slider for editing demonstrations
- **Animated Stats**: Number counters that animate on scroll
- **Process Timeline**: Horizontal workflow visualization with connecting arrows
- **Testimonials Carousel**: Auto-rotating testimonials with manual navigation
- **Contact Form**: Full-featured contact section with WhatsApp and social integrations
- **Custom Cursor**: Animated orange glow cursor that follows mouse movement

### Animations & Interactions
- **Framer Motion**: Smooth scroll-triggered reveals and staggered animations
- **Hover Effects**: Subtle scale, glow, and color transitions on interactive elements
- **Page Transitions**: Fade-in animations between sections
- **Parallax Motion**: Background elements moving at different speeds
- **Auto-scrolling Carousel**: Testimonials with 5-second auto-rotate
- **Mobile Menu**: Animated hamburger menu with glassmorphism

## Project Structure

```
components/
├── navbar.tsx              # Sticky navigation with mobile menu
├── loading-screen.tsx      # Animated loading experience
├── hero.tsx               # Hero section with CTA
├── scroll-marquee.tsx     # Infinite scrolling text
├── portfolio.tsx          # Filterable portfolio grid
├── best-edits.tsx         # Featured projects showcase
├── before-after-slider.tsx # Interactive comparison slider
├── stats.tsx              # Animated counters
├── about.tsx              # About section with timeline
├── process.tsx            # Workflow timeline
├── testimonials.tsx       # Auto-rotating testimonials
├── contact.tsx            # Contact form & socials
├── footer.tsx             # Footer with links
└── custom-cursor.tsx      # Animated cursor

hooks/
└── use-scroll-animation.ts # Intersection observer hook

data/
└── portfolio.ts           # Portfolio data structure

app/
├── page.tsx              # Main page with all sections
├── layout.tsx            # Root layout
└── globals.css           # Global styles & theme
```

## Color System

| Token | Color | Usage |
|-------|-------|-------|
| Background | #0B0B0B | Main background |
| Foreground | #FFFFFF | Text |
| Card | rgba(255, 255, 255, 0.06) | Glassmorphic cards |
| Primary | #FF6A00 | Accent, buttons, glow |
| Secondary | #141414 | Secondary backgrounds |
| Muted | #A1A1AA | Secondary text |
| Border | #2D2D2D | Dividers |

## Customization Guide

### Update Portfolio Items
Edit `data/portfolio.ts` to add your own projects:

```typescript
export const portfolioItems = [
  {
    id: 1,
    title: "Your Project Title",
    category: "Ads",
    thumbnail: "image-url",
    duration: "2:45",
  },
  // ...
];
```

### Update Contact Info
In `components/contact.tsx`, update:
- WhatsApp number
- Email address
- Instagram handle

### Update Social Links
In `components/footer.tsx`, update social media URLs for:
- Instagram
- LinkedIn
- Twitter
- GitHub

### Modify Color Scheme
Update color variables in `app/globals.css`:

```css
:root {
  --background: #0B0B0B;
  --foreground: #FFFFFF;
  --primary: #FF6A00;
  /* ... other colors ... */
}
```

## Technologies

- **Next.js 16**: React framework with App Router
- **Framer Motion**: Advanced animation library
- **Tailwind CSS**: Utility-first CSS
- **TypeScript**: Type-safe development
- **Lucide Icons**: Beautiful icon set

## Performance

- Optimized images with Next.js Image
- Lazy loading for portfolio items
- Intersection Observer for scroll animations
- Minimal external dependencies
- Production-ready build optimization

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

Deploy to Vercel with one click:

```bash
pnpm build
pnpm start
```

Or deploy directly to Vercel:
```bash
vercel deploy
```

## SEO

- Optimized metadata in layout.tsx
- Semantic HTML structure
- Open Graph tags ready
- Mobile-responsive design
- Fast page load times

## Future Enhancements

- Video modal player component
- Blog section for video editing tips
- Booking/calendar integration
- Email newsletter signup
- Dark/Light mode toggle
- Multi-language support

## License

© 2024 Srinesh Reddy. All rights reserved.

---

**Note**: Replace all placeholder data (portfolio items, contact info, testimonials) with actual content before deployment.
