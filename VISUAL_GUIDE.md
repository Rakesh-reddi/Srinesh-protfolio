# Visual Guide - Portfolio Structure & Design

## Page Scrolling Flow

```
┌─────────────────────────────────────────────────┐
│   NAVBAR (Sticky)                               │
│   - Logo | Menu | Hire Me CTA                   │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│   LOADING SCREEN (First Visit)                  │
│   - Animated progress bar                       │
│   - "Rendering Experience..." text              │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│   HERO SECTION (Full Height)                    │
│   - Headline with gradient text                 │
│   - Subheadline                                 │
│   - 2 CTA buttons (View Work / Hire Me)        │
│   - Trust signal with avatars                   │
│   - 4 floating stat cards                       │
│   - Scroll indicator at bottom                  │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│   SCROLL MARQUEE                                │
│   - Infinite scrolling text animation           │
│   - "VIDEO EDITOR • STORYTELLER • ..."         │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│   PORTFOLIO SECTION                             │
│   - Title: "Selected Work"                      │
│   - Filter buttons (5 categories)               │
│   - 3-column grid of projects                   │
│   - Hover: zoom + play button overlay           │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│   BEST EDITS SHOWCASE                           │
│   - Title: "My Best Edits"                      │
│   - 4-column grid (2x2 on desktop)              │
│   - Large featured projects                     │
│   - View counts display                         │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│   BEFORE/AFTER SLIDER                           │
│   - Interactive comparison tool                 │
│   - Drag to reveal differences                  │
│   - Animated handle                             │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│   STATS SECTION                                 │
│   - Animated counter cards                      │
│   - "I Don't Just Edit - I Deliver Results"    │
│   - 4 key metrics with animations               │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│   ABOUT SECTION (Two Columns)                   │
│   - Left: Bio + Timeline                        │
│   - Right: Skills tags + Experience             │
│   - Responsive stacking on mobile               │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│   PROCESS TIMELINE                              │
│   - 4-step workflow visualization               │
│   - Connecting arrows                           │
│   - Numbered steps with descriptions            │
│   - CTA: "Get Started Today"                    │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│   TESTIMONIALS CAROUSEL                         │
│   - Auto-rotating quotes                        │
│   - Client avatar + name/role                   │
│   - Previous/Next buttons                       │
│   - Dot indicators                              │
│   - Manual navigation support                   │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│   CONTACT SECTION                               │
│   - Left: Contact form (name, email, message)   │
│   - Right: 3 social CTAs                        │
│     - WhatsApp                                  │
│     - Email                                     │
│     - Instagram                                 │
│   - Floating WhatsApp button                    │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│   FOOTER                                        │
│   - 3 columns: Brand | Links | Social           │
│   - Social icons with hover effects             │
│   - Scroll to top button                        │
│   - Copyright notice                            │
└─────────────────────────────────────────────────┘
```

## Color Palette

```
┌──────────────────────────────────────────┐
│ Primary Colors                           │
├──────────────────────────────────────────┤
│ Background:     #0B0B0B (Almost Black)   │
│ Foreground:     #FFFFFF (White)          │
│ Accent:         #FF6A00 (Orange)         │
│                                          │
│ Secondary Colors                         │
├──────────────────────────────────────────┤
│ Dark Secondary: #141414 (Dark Gray)      │
│ Muted Text:     #A1A1AA (Light Gray)     │
│ Border:         #2D2D2D (Gray)           │
│ Input:          #1F1F1F (Dark Input)     │
│                                          │
│ Glassmorphism                            │
├──────────────────────────────────────────┤
│ Card Background: rgba(255,255,255,0.06) │
│ Border:          rgba(255,255,255,0.1)  │
│                                          │
│ Accents                                  │
├──────────────────────────────────────────┤
│ Glow Color:     #FF6A00 (Orange)         │
│ Neon Glow:      0 0 20px rgba(...)       │
└──────────────────────────────────────────┘
```

## Responsive Breakpoints

```
Mobile (< 768px)
├─ 1-column layouts
├─ Full-width images
├─ Hamburger menu
├─ Centered text
└─ Touch-friendly buttons

Tablet (768px - 1024px)
├─ 2-column grids
├─ Optimized spacing
├─ Medium font sizes
└─ Balanced padding

Desktop (> 1024px)
├─ 3-4 column grids
├─ Full animations
├─ Large typography
└─ Complete feature set
```

## Component Hierarchy

```
App
├── CustomCursor
├── LoadingScreen (First Load)
└── Main Content
    ├── Navbar (Sticky)
    ├── Hero
    ├── ScrollMarquee
    ├── Portfolio
    │   ├── Filter Buttons
    │   └── Portfolio Grid
    │       └── Portfolio Cards (with images)
    ├── BestEdits
    │   └── Edit Cards (4)
    ├── BeforeAfterSlider
    │   ├── Video Before
    │   ├── Video After
    │   └── Slider Handle
    ├── Stats
    │   └── Stat Cards (4)
    │       └── Animated Counters
    ├── About
    │   ├── Bio & Timeline
    │   └── Skills Tags
    ├── Process
    │   └── Timeline Steps (4)
    ├── Testimonials
    │   ├── Carousel Content
    │   ├── Navigation Buttons
    │   └── Indicators
    ├── Contact
    │   ├── Form
    │   ├── Social CTAs (3)
    │   └── Floating WhatsApp
    └── Footer
        ├── Brand Section
        ├── Quick Links
        └── Social Icons
```

## Animation Flow

```
Page Load
├── Loading Screen Progress
│   ├── Text fade-in
│   ├── Progress bar animate
│   └── Fade out (3 seconds)
│
├── Page Content Fade-in
│
└── Scroll-Based Animations
    ├── Hero
    │   ├── Parallax background
    │   ├── Text reveal
    │   ├── Button hover glow
    │   └── Scroll indicator bounce
    │
    ├── Portfolio Grid
    │   ├── Staggered card reveal
    │   ├── Filter transition
    │   └── Hover scale + glow
    │
    ├── Stats
    │   ├── Card appearance
    │   └── Number counter animate
    │
    ├── Process Timeline
    │   ├── Step reveal
    │   ├── Arrow animate
    │   └── Number glow
    │
    ├── Testimonials
    │   ├── Auto-rotate (5s)
    │   ├── Smooth fade
    │   └── Button interactions
    │
    └── Throughout
        └── Custom cursor glow follow
```

## Typography Hierarchy

```
H1 (Hero Title)
├─ Size: 48px (mobile) → 80px (desktop)
├─ Weight: Bold (700)
├─ Color: White + Gradient accent
└─ Usage: Main heading

H2 (Section Titles)
├─ Size: 36px (mobile) → 56px (desktop)
├─ Weight: Bold (700)
├─ Color: White
└─ Usage: Section headings

H3 (Card Titles)
├─ Size: 18px (mobile) → 24px (desktop)
├─ Weight: Bold (700)
├─ Color: White
└─ Usage: Card/subsection titles

Body Text
├─ Size: 14px (mobile) → 16px (desktop)
├─ Weight: Regular (400)
├─ Color: #A1A1AA (Secondary text)
├─ Line-height: 1.6
└─ Usage: Description/body

Small Text
├─ Size: 12px (mobile) → 14px (desktop)
├─ Weight: Regular (400)
├─ Color: #6B7280 (Muted)
└─ Usage: Labels/badges
```

## Interactive States

```
Buttons
├─ Default:   Orange (#FF6A00)
├─ Hover:     Scale 1.05 + Enhanced glow
├─ Active:    Scale 0.95 (feedback)
└─ Disabled:  Opacity 0.5

Links
├─ Default:   White text
├─ Hover:     Orange (#FF6A00) + underline
└─ Active:    Orange with transition

Forms
├─ Input Default:   Border #2D2D2D
├─ Input Focus:     Border #FF6A00
├─ Input Error:     Border #EF4444
└─ Input Success:   Border green

Cards
├─ Default:   Border #2D2D2D, opacity 0.06 bg
├─ Hover:     Scale 1.05, enhanced glow
└─ Active:    Orange border + glow

Filters
├─ Inactive:  Border #2D2D2D
├─ Hover:     Border #FF6A00
└─ Active:    Orange background + glow
```

## Spacing System

```
Gaps & Margins
├─ xs: 4px
├─ sm: 8px
├─ md: 16px (Standard)
├─ lg: 24px
├─ xl: 32px
└─ 2xl: 48px

Padding (Cards/Sections)
├─ Compact:    16px (mobile)
├─ Standard:   24px (tablet)
└─ Generous:   32px (desktop)

Section Gaps
├─ Mobile:    px-4 (16px)
├─ Tablet:    px-6 (24px)
└─ Desktop:   px-8 (32px)
```

## Visual Effects

```
Glassmorphism
├─ Background: rgba(255,255,255,0.06)
├─ Backdrop:   blur-xl
├─ Border:     white/10
└─ Used on:    Cards, navbar, menus

Neon Glow
├─ Color:      #FF6A00
├─ Size:       20px radius glow
├─ Intensity:  0.3 opacity
└─ Used on:    Buttons, accents, borders

Film Grain
├─ Opacity:    0.03
├─ Pattern:    SVG noise
└─ Applied to: Body background

Shadows
├─ Soft:       shadow-lg
├─ Enhanced:   shadow-xl (smooth-shadow)
└─ Used on:    Cards, buttons, floating elements
```

---

This visual guide provides an overview of the portfolio's structure, styling, and interactive patterns for quick reference during customization.
