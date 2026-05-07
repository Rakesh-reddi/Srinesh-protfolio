# Customization Examples

Quick code snippets to customize your portfolio.

## Update Portfolio Items

**File: `/data/portfolio.ts`**

```typescript
export const portfolioItems = [
  {
    id: 1,
    title: "Nike Campaign 2024",
    category: "Ads",
    thumbnail: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop",
    duration: "2:45",
  },
  {
    id: 2,
    title: "Tech Startup Reel",
    category: "Reels",
    thumbnail: "https://images.unsplash.com/photo-1611339555312-e607c25352ba?w=600&h=400&fit=crop",
    duration: "0:30",
  },
  {
    id: 3,
    title: "Documentary Series",
    category: "YouTube",
    thumbnail: "https://images.unsplash.com/photo-1574633746633-46491c442efd?w=600&h=400&fit=crop",
    duration: "12:30",
  },
  // Add more as needed
];
```

## Update Testimonials

**File: `/data/portfolio.ts`**

```typescript
export const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Marketing Manager, TechCorp",
    content: "Srinesh delivered exceptional video edits that increased our engagement by 400%. Professional, creative, and detail-oriented!",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    id: 2,
    name: "Mike Chen",
    role: "Content Creator, @mikechannel",
    content: "Game-changer for my YouTube channel. The editing is cinematic and the turnaround time is incredibly fast.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    id: 3,
    name: "Emma Davis",
    role: "Creative Director, MediaStudio",
    content: "One of the best editors I've worked with. Brings ideas to life beautifully and collaborates perfectly.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
  },
];
```

## Update Contact Information

**File: `/components/contact.tsx`**

```tsx
// WhatsApp Link (around line 95)
<motion.a
  href="https://wa.me/919876543210"  // Replace with your number
  target="_blank"
  rel="noopener noreferrer"
  whileHover={{ scale: 1.05 }}
  className="block glassmorphism p-6 rounded-2xl"
>
  {/* ... */}
</motion.a>

// Email Link (around line 109)
<motion.a
  href="mailto:hello@srineshreddy.com"  // Replace with your email
  whileHover={{ scale: 1.05 }}
  className="block glassmorphism p-6 rounded-2xl"
>
  {/* ... */}
</motion.a>

// Instagram Link (around line 123)
<motion.a
  href="https://instagram.com/srineshreddy"  // Replace with your handle
  target="_blank"
  rel="noopener noreferrer"
  whileHover={{ scale: 1.05 }}
  className="block glassmorphism p-6 rounded-2xl"
>
  {/* ... */}
</motion.a>
```

## Update Hero Section Text

**File: `/components/hero.tsx`**

```tsx
// Main Headline (around line 65)
<motion.h1
  variants={itemVariants}
  className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
>
  I Turn Ideas Into{' '}
  <span className="text-gradient">Cinematic Stories</span>
</motion.h1>

// Subheadline (around line 72)
<motion.p
  variants={itemVariants}
  className="text-lg md:text-xl text-[#A1A1AA] mb-12 max-w-3xl mx-auto leading-relaxed"
>
  Professional video editing for creators, brands, and agencies — designed to
  capture attention and drive results.
</motion.p>
```

## Update Skills List

**File: `/data/portfolio.ts`**

```typescript
export const skills = [
  "Premiere Pro",
  "After Effects",
  "DaVinci Resolve",
  "CapCut",
  "Motion Graphics",
  "Color Grading",
  "Sound Design",        // Add new skill
  "VFX",                // Add new skill
  "UI Animation",       // Add new skill
];
```

## Update About Section Bio

**File: `/components/about.tsx`**

```tsx
<p className="text-[#A1A1AA] text-lg mb-6 leading-relaxed">
  I&apos;m a video editor focused on turning raw footage into high-retention
  cinematic content. With over 100 projects completed and 50+ satisfied clients,
  I specialize in crafting edits that not only look stunning but also deliver
  measurable results.
</p>
```

## Update Process Steps

**File: `/data/portfolio.ts`**

```typescript
export const process = [
  { step: 1, title: "Understand", description: "Deep dive into your vision and goals" },
  { step: 2, title: "Conceptualize", description: "Plan shots and story structure" },
  { step: 3, title: "Edit", description: "Craft compelling visual narratives" },
  { step: 4, title: "Deliver", description: "Final polish and rapid turnaround" },
];
```

## Update Stats

**File: `/data/portfolio.ts`**

```typescript
export const stats = [
  { label: "Projects Completed", value: 150 },
  { label: "Happy Clients", value: 75 },
  { label: "Total Video Views", value: 50, suffix: "M+" },
  { label: "Avg. Retention Rate", value: 85, suffix: "%" },
];
```

## Change Color Scheme

**File: `/app/globals.css`**

```css
:root {
  --background: #0B0B0B;           /* Main dark background */
  --foreground: #FFFFFF;           /* Main text color */
  --card: rgba(255, 255, 255, 0.06); /* Card backgrounds */
  --primary: #FF6A00;              /* Accent color (change this!) */
  --secondary: #141414;            /* Secondary background */
  --muted-foreground: #A1A1AA;     /* Secondary text */
  --border: #2D2D2D;              /* Borders */
  --input: #1F1F1F;               /* Input fields */
}
```

**Change primary color to blue:**
```css
--primary: #3B82F6;              /* Blue accent */
```

**Change primary color to purple:**
```css
--primary: #8B5CF6;              /* Purple accent */
```

## Update Footer Social Links

**File: `/components/footer.tsx`**

```tsx
const socialLinks = [
  { icon: Instagram, href: "https://instagram.com/YOUR_HANDLE", label: "Instagram" },
  { icon: Linkedin, href: "https://linkedin.com/in/YOUR_PROFILE", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com/YOUR_HANDLE", label: "Twitter" },
  { icon: Github, href: "https://github.com/YOUR_USERNAME", label: "GitHub" },
];

// Or add more platforms:
{ icon: Youtube, href: "https://youtube.com/@YOUR_CHANNEL", label: "YouTube" }
```

## Add New Portfolio Category

**File: `/data/portfolio.ts`**

```typescript
// Add to portfolioItems:
{
  id: 7,
  title: "Wedding Highlights",
  category: "Events",  // New category
  thumbnail: "https://your-image-url.com/image.jpg",
  duration: "5:30",
},

// Update filter list in components/portfolio.tsx:
const filters = ['All', 'Ads', 'Reels', 'YouTube', 'Cinematic', 'Events'];
```

## Customize Meta Tags

**File: `/app/layout.tsx`**

```tsx
export const metadata: Metadata = {
  title: "Srinesh Reddy | Professional Video Editor",
  description: "Premium video editing for creators and brands. 100+ projects completed.",
  generator: "v0.app",
  keywords: "video editor, video production, cinematic editing",
  openGraph: {
    title: "Srinesh Reddy | Video Editor",
    description: "Professional video editing and cinematic storytelling",
    images: [{
      url: "https://your-og-image.jpg",
      width: 1200,
      height: 630,
    }],
  },
};
```

## Add Google Analytics

**File: `/app/layout.tsx`**

```tsx
import Script from 'next/script';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark bg-background scroll-smooth">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_MEASUREMENT_ID');
          `}
        </Script>
      </head>
      <body className="font-sans antialiased bg-[#0B0B0B] text-white">
        {children}
      </body>
    </html>
  );
}
```

## Add Email Notifications

**File: `/components/contact.tsx`**

```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    // Send email via your email service
    await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', project: '' });
  } catch (error) {
    console.error('Error sending email:', error);
  }
};
```

## Modify Animation Speed

**File: `/components/hero.tsx` (or any component)**

```tsx
// Original:
transition={{ duration: 0.8, ease: 'easeOut' }}

// Faster:
transition={{ duration: 0.4, ease: 'easeOut' }}

// Slower:
transition={{ duration: 1.2, ease: 'easeOut' }}
```

## Add Custom Font

**File: `/app/layout.tsx`**

```tsx
import { Playfair_Display, Poppins } from 'next/font/google';

const playfair = Playfair_Display({ subsets: ['latin'] });
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '700'] });

// Use in JSX:
<h1 className={playfair.className}>Your Title</h1>
<p className={poppins.className}>Your text</p>
```

---

**Pro Tips:**
- Always test changes in mobile view
- Use your own high-quality images
- Keep text concise and compelling
- Update metadata for SEO
- Test all links before deployment
- Use proper image formats (WebP, JPG)

