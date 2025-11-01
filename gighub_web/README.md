# GigHub Landing Page

A modern Next.js landing page for GigHub - a platform connecting customers with verified service providers in Uganda.

## Project Structure

```
app/
├── components/
│   ├── sections/          # Page sections
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Benefits.tsx
│   │   ├── Testimonials.tsx
│   │   ├── FAQ.tsx
│   │   ├── CTA.tsx
│   │   └── Footer.tsx
│   └── ui/                # Reusable UI components
│       └── Navigation.tsx
├── lib/
│   └── constants.ts       # All static data and constants
├── types/
│   └── index.ts           # TypeScript interfaces and types
├── layout.tsx             # Root layout
├── page.tsx               # Main page
└── globals.css            # Global styles
```

## Features

- ✅ Responsive Design (Mobile, Tablet, Desktop)
- ✅ Component-based Architecture
- ✅ Type-safe with TypeScript
- ✅ Tailwind CSS styling
- ✅ Dark mode ready
- ✅ Optimized for SEO
- ✅ Fast performance with Next.js 16

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Build & Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Netlify

#### Option 1: Using Netlify CLI

```bash
npm install -g netlify-cli
netlify deploy --prod
```

#### Option 2: Connect GitHub Repository

1. Push your code to GitHub
2. Go to [Netlify](https://netlify.com)
3. Click "New site from Git"
4. Select your GitHub repository
5. Set build command: `npm run build`
6. Set publish directory: `.next`
7. Deploy!

#### Option 3: Manual Deployment

```bash
npm run build
# Drag the `.next` folder to Netlify
```

## Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

## Project Commands

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Technology Stack

- **Framework:** Next.js 16
- **React:** 19.2
- **Styling:** Tailwind CSS 4
- **Icons:** Lucide React
- **Language:** TypeScript 5
- **Linting:** ESLint 9

## Component Overview

### Navigation
- Fixed header with responsive mobile menu
- Smooth scroll transition on page scroll

### Hero Section
- Eye-catching headline with CTA buttons
- Statistics showcase
- Service provider card preview

### Features Section
- 4 key features with icons
- Hover effects and transitions

### How It Works
- 4-step process visualization
- Connecting timeline design

### Benefits Section
- Customer benefits list
- Service provider benefits highlighted
- CTA button for provider signup

### Testimonials
- Carousel testimonials
- Star ratings
- Carousel indicators

### FAQ Section
- Collapsible FAQ items
- Smooth expand/collapse animation

### Call-to-Action Section
- Final conversion section
- App store buttons

### Footer
- Multiple link sections
- Company branding
- Copyright info

## Performance Optimization

- Static generation where possible
- Image optimization
- CSS minification
- Code splitting
- Responsive images

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

All rights reserved © 2025 GigHub

## Contact & Support

For questions or support, please contact the GigHub team.
