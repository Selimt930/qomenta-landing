# Qomenta.ai Landing Page

Modern, animated landing page for Qomenta.ai - AI-powered social media engagement automation.

## Design Features

- **Deep charcoal background** (#0B0E17) with neon gradient accents
- **Electric blue → violet → magenta gradient** system
- **Framer Motion** scroll animations and parallax effects
- **Glass morphism** UI elements with neon glow effects
- **Inter font** for clean, professional typography
- Fully responsive design
- Smooth hover animations and transitions

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page.

### Build for Production

```bash
npm run build
npm start
```

## Customization

### Video Background

Replace `/public/background-video.mp4` with your own video file. Recommended specs:
- Format: MP4 (H.264)
- Resolution: 1920x1080 or higher
- Duration: 10-30 seconds (looping)
- Size: Under 5MB for optimal loading

### Colors

Edit the color scheme in `tailwind.config.ts`:

```typescript
colors: {
  primary: "#6366f1",    // Indigo
  secondary: "#8b5cf6",  // Purple
  accent: "#ec4899",     // Pink
}
```

### Page Sections

The landing page includes 8 key sections:

1. **Hero** (`components/Hero.tsx`) - Above-the-fold section with headline, subheadline, CTAs, and dashboard mockup
2. **Why Qomenta** (`components/WhyQomenta.tsx`) - 3 feature cards highlighting core value props
3. **Comment Flow** (`components/CommentFlow.tsx`) - 4-step visual workflow demonstration
4. **Idea Generation** (`components/IdeaGeneration.tsx`) - Horizontal scrolling carousel of AI-generated content ideas
5. **Analytics** (`components/Analytics.tsx`) - Dashboard mockup with engagement metrics and charts
6. **Testimonials** (`components/Testimonials.tsx`) - Social proof from creators and agencies
7. **Pricing** (`components/Pricing.tsx`) - 3-tier pricing cards (Free, Creator, Agency)
8. **CTA** (`components/CTA.tsx`) - Final conversion section
9. **Footer** (`components/Footer.tsx`) - Minimal footer with gradient line

### Color Customization

Edit the color scheme in `tailwind.config.ts`:

```typescript
colors: {
  background: "#0B0E17",  // Deep charcoal
  foreground: "#F2F3F8",  // Light text
  muted: "#B0B5C3",       // Muted text
  primary: "#007BFF",     // Electric blue
  magenta: "#E100FF",     // Magenta
  cyan: "#00E7FF",        // Cyan
}
```

## Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Package Manager**: npm

## Deployment

Deploy easily to Vercel:

```bash
vercel
```

Or other platforms that support Next.js.

## License

MIT
