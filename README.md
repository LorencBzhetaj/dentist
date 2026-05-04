# SmileCare Dental Clinic — Production Next.js Website

A fully production-ready, SEO-optimized Next.js 15 website for a dental clinic, built with TypeScript, Tailwind CSS, and best-practice accessibility standards.

## 🚀 Quick Start

```bash
npm install
npm run dev       # Development server at http://localhost:3000
npm run build     # Production build
npm run start     # Start production server
npm run lint      # Lint code
```

## 🏗️ Project Structure

```
smilecare/
├── app/
│   ├── layout.tsx          # Root layout with full SEO metadata + structured data
│   ├── page.tsx            # Home page
│   ├── sitemap.ts          # Auto-generated XML sitemap
│   ├── robots.ts           # Robots.txt
│   ├── not-found.tsx       # 404 page
│   ├── about/page.tsx      # About Us page
│   ├── services/page.tsx   # Services page (all 6 services)
│   ├── team/page.tsx       # Team page
│   ├── reviews/page.tsx    # Reviews page
│   ├── contact/page.tsx    # Contact + Booking form page
│   ├── privacy/page.tsx    # Privacy Policy
│   ├── terms/page.tsx      # Terms of Service
│   └── components/
│       ├── Navbar.tsx      # Responsive sticky navbar
│       ├── Footer.tsx      # Full footer with links
│       ├── Hero.tsx        # Hero with image grid + social proof
│       ├── LogoBar.tsx     # "As featured in" bar
│       ├── Services.tsx    # Service cards grid (6 services)
│       ├── About.tsx       # About section
│       ├── Stats.tsx       # 4 key stats
│       ├── Testimonials.tsx # Patient reviews
│       ├── Team.tsx        # Team member cards
│       ├── CTA.tsx         # Call-to-action section
│       └── BookingForm.tsx # Accessible appointment booking form
├── public/
│   └── manifest.json       # PWA manifest
└── next.config.ts          # Security headers + image optimization
```

## 🔍 SEO Features

- **Per-page metadata** — unique `<title>`, `<meta description>`, `canonical` URLs
- **Open Graph** — rich previews for social sharing (Facebook, LinkedIn, etc.)
- **Twitter Cards** — large image cards for Twitter/X
- **Structured Data (JSON-LD)** — `Dentist` LocalBusiness schema with:
  - Name, address, phone, hours, geo coordinates
  - AggregateRating (4.9/5, 1200 reviews)
  - AvailableService list (6 procedures)
- **XML Sitemap** — auto-generated at `/sitemap.xml` with priorities
- **Robots.txt** — generated at `/robots.txt`
- **Web Manifest** — PWA installable with proper icons
- **Semantic HTML** — `<header>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<nav>`, `<footer>`, `<address>`, `<figure>`, `<figcaption>`, `<dl>`, `<dt>`, `<dd>`
- **Skip-to-content link** — accessibility keyboard navigation

## ♿ Accessibility (WCAG 2.1 AA)

- All images have descriptive `alt` text
- Interactive elements have `aria-label` where needed
- `aria-expanded`, `aria-controls`, `aria-busy` on dynamic elements
- Color contrast ratios exceed 4.5:1
- Keyboard-navigable (focus-visible styles)
- `role` attributes on lists, dialogs, and navigation
- `<label>` elements connected to all form inputs via `htmlFor`/`id`

## 🔒 Security Headers

Configured in `next.config.ts`:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` — disables camera, microphone, geolocation
- Long-lived caching for static assets

## 📱 Mobile-First Design

- All layouts start mobile, scale up
- Hamburger menu for mobile with accessible dialog
- Touch-friendly tap targets (minimum 44×44px)
- Responsive image grids using CSS Grid + Next.js `<Image>`

## 🚢 Deployment

### Vercel (Recommended — Zero Config)
```bash
npm i -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Deploy .next/ with Next.js plugin
```

### Docker
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY . .
RUN npm ci && npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

## 🔧 Customization Checklist

Before going live, update these:

1. **`app/layout.tsx`**
   - Replace `siteUrl` with your actual domain
   - Add your Google Search Console verification code
   - Update address, phone, coordinates in JSON-LD

2. **`app/components/Navbar.tsx` + `Footer.tsx`**
   - Update phone number and email
   - Add real social media links

3. **`public/manifest.json`**
   - Replace icon paths with real icon files (192×192, 512×512 PNG)

4. **Images**
   - Replace Unsplash images with real clinic photos
   - Add `/public/og-image.jpg` (1200×630) for social sharing

5. **Google Analytics / Tag Manager**
   - Add your GA4 measurement ID to `layout.tsx`

6. **Contact form**
   - Wire `BookingForm.tsx` to a real API route (e.g., `/api/booking`)
   - Or integrate with a service like Resend, EmailJS, Calendly

## 📊 Core Web Vitals Optimizations

- `priority` prop on hero images for LCP
- `sizes` prop on all `<Image>` for proper srcset
- `font-display: swap` via Google Fonts
- `compress: true` in Next.js config
- Static generation for all pages (no useEffect for data)
- `passive: true` on scroll event listeners

## 🧪 Testing

```bash
# Type checking
npx tsc --noEmit

# Lint
npm run lint

# Lighthouse audit (after build)
npm run build && npm run start
# Then run Lighthouse in Chrome DevTools
```

---

Built with ❤️ for SmileCare Dental Clinic
