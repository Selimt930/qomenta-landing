# Qomenta AI Landing Page

Modern, animated landing page for Qomenta AI - an AI-powered social media engagement automation platform.

## Features

- Next.js 15 with App Router
- TypeScript for type safety
- Tailwind CSS for styling
- Framer Motion for smooth scroll animations
- Video background with parallax effects
- Fully responsive design
- Glass morphism UI effects
- Gradient animations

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

### Content

Modify the content in the component files:
- `components/Hero.tsx` - Main hero section
- `components/Features.tsx` - Feature cards
- `components/HowItWorks.tsx` - Step-by-step process
- `components/Testimonials.tsx` - Customer testimonials
- `components/CTA.tsx` - Call-to-action section
- `components/Footer.tsx` - Footer links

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
