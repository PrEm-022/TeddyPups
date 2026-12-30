# TeddyPups U.A.E.

A responsive web application for **TeddyPups U.A.E.**, a boutique for teacup and miniature puppies built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, and **Lenis** smooth scrolling.

---

## Project Overview

TeddyPups U.A.E. brings together a warm storybook aesthetic, rich visual storytelling, and fast static pre-rendering across every page. Users can browse available puppies, filter by origin and breed, explore detailed photo and video galleries, read family stories and FAQs, and reach out directly via WhatsApp, phone, or email.

### Pages & Routes

1. **Home (`/`)** — Eight continuous narrative scenes:
   - *Hero* — Featured headline, puppy lineup, and primary calls to action.
   - *Meet the Pups* — Curated preview of available puppies.
   - *Two Ways Home* — Overview comparing showroom visits and international imports.
   - *Your Puppy Journey* — Interactive smartphone chat walkthrough.
   - *Why Families Trust Us* — Open passport section detailing health checks, microchipping, and paperwork.
   - *Happy Families Photowall* — Community polaroid wall.
   - *Starry FAQ* — Night-sky section with expandable Q&As.
   - *Doorway CTA* — Closing call to action with direct contact links.
2. **Puppies Catalog (`/puppies`)** — Filterable catalog by origin (*All*, *Local Dubai showroom*, *Imported on request*) and breed, with sketchbook-style puppy cards, video indicators, and a link to past puppies.
3. **Puppy Detail Pages (`/puppies/[slug]`)** — Statically generated profile pages featuring specifications, a photo and MP4 video gallery, what is included with each puppy, adoption steps, an interactive inquiry letterform, and previous/next navigation.
4. **Happy Families (`/happy-families`)** — Wall of family photos with an interactive lightbox modal and customer testimonials.
5. **How It Works (`/how-it-works`)** — Adoption and delivery guide covering showroom collection, international shipping, and quick-jump section navigation.
6. **FAQ (`/faq`)** — Searchable notice board and accessible accordion with common questions and answers.
7. **Visit & Contact (`/contact`)** — Location details, phone, email, WhatsApp CTA, and an interactive fill-in-the-blank inquiry letterform.
8. **Gone Home (`/gone-home`)** — Vintage ticket-stub gallery highlighting puppies that have already joined their families.
9. **Custom 404 Page (`/_not-found`)** — Illustrated missing-poster page with quick navigation back to the site.

---

## Key Features

- **Inertial Smooth Scrolling:** Integrated with Lenis (`LenisProvider.jsx`) while respecting `prefers-reduced-motion` and native mobile touch scrolling.
- **Optimized Media Delivery:** Responsive images powered by `next/image`, WebP optimization, and lazy video loading (`preload="none"`).
- **Interactive Animations:** Route curtain transitions, scroll reveals, canvas paw trails, animated mascot companions, and SVG path animations.
- **WhatsApp Click to Chat:** Pre-filled `wa.me` inquiry links across key CTAs and dynamic message generation from the contact letterform.
- **Accessible & Responsive UI:** Mobile navigation drawer, keyboard-friendly accordions, focus management, and semantic markup across viewports.

---

## Design System

### Color Palette
- `--color-toffee`: `#c2622b` (Warm accent)
- `--color-toffee-deep`: `#a24a1a` (Hover states)
- `--color-toffee-ink`: `#8e3f15` (Script headings)
- `--color-honey`: `#f2be6b` (Brand golden yellow)
- `--color-honey-soft`: `#fbe3b4` (Pastel backgrounds)
- `--color-cocoa`: `#2a170e` (Primary text & borders)
- `--color-cocoa-soft`: `#5a3a28` (Subtle dark text)
- `--color-milk`: `#fffdf8` (Warm cream surface)
- `--color-sky`: `#bfddf5` (Cool blue accents)

### Typography
- **Headings & Brand:** `Fraunces` (`font-plush`, serif, Google Fonts)
- **Playful Script & Subheads:** `Shantell Sans` (`font-scrawl`, cursive, Google Fonts)
- **Body & UI:** `Figtree` (sans-serif, Google Fonts)

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Library:** React 19
- **Language:** JavaScript (ESNext)
- **Styling:** Tailwind CSS v4 + custom CSS design system (`app/teddypups.css`)
- **Smooth Scrolling:** Lenis
- **Motion & Icons:** Framer Motion (gallery lightbox), Lucide React, custom SVGs
- **Data Layer:** Local structured datasets in `data/`
- **Linting:** ESLint 9 (flat config)

---

## Project Structure

```text
├── app/
│   ├── layout.js              # Root layout with fonts, metadata, Curtain, Header, Footer, Lenis
│   ├── page.js                # Homepage assembling the 8 narrative scenes
│   ├── globals.css            # Base styles, Tailwind import, and theme tokens
│   ├── teddypups.css          # Core design system, keyframes, and component styles
│   ├── not-found.js           # Custom 404 missing-poster page
│   ├── puppies/
│   │   ├── page.js            # Filterable puppy catalog
│   │   └── [slug]/
│   │       └── page.js        # Statically generated puppy detail pages
│   ├── happy-families/
│   │   └── page.js            # Family photo wall and testimonials
│   ├── how-it-works/
│   │   └── page.js            # Adoption and delivery guide
│   ├── faq/
│   │   └── page.js            # Frequently asked questions
│   ├── contact/
│   │   └── page.js            # Contact details and inquiry letterform
│   └── gone-home/
│       └── page.js            # Past puppies ticket-stub gallery
├── components/
│   ├── Header.jsx             # Fixed header with logo, navigation, and WhatsApp CTA
│   ├── MobileNavigation.jsx   # Responsive mobile menu drawer
│   ├── Footer.jsx             # Footer with links, contact details, and mobile action bar
│   ├── LenisProvider.jsx      # Smooth scrolling provider
│   ├── RouteCurtain.jsx       # Intro and route-transition curtain
│   ├── ScrollReveal.jsx       # Scroll-triggered reveal animations
│   ├── PupBuddy.jsx           # Illustrated mascot component
│   ├── PupJourney.jsx         # Scroll-coupled mascot journey across sections
│   ├── PawTrailCanvas.jsx     # Interactive paw-print trail canvas
│   ├── StoryRibbon.jsx        # Scroll-linked story ribbon
│   ├── FlightAnimation.jsx    # Flight animation sequence
│   ├── HowItWorksJourneys.jsx # Interactive journey steps for How It Works
│   ├── MemoryWall.jsx         # Interactive family memory wall and lightbox
│   ├── PuppyCard.jsx          # Sketchbook-style puppy card
│   ├── PuppyGrid.jsx          # Interactive filtering grid
│   ├── ImageGallery.jsx       # Photo and video gallery with lightbox
│   ├── FAQAccordion.jsx       # Expandable Q&A accordion
│   ├── FAQNoticeBoard.jsx     # Searchable FAQ notice board
│   ├── ContactLetterForm.jsx  # Fill-in-the-blank inquiry letterform
│   └── home/
│       ├── HeroSection.jsx
│       ├── MeetPupsSection.jsx
│       ├── TwoWaysSection.jsx
│       ├── FlightPathAirplane.jsx
│       ├── WhatsAppJourneySection.jsx
│       ├── TrustPassportSection.jsx
│       ├── PhotowallSection.jsx
│       ├── StarryFAQSection.jsx
│       └── DoorwayCTASection.jsx
├── data/
│   ├── site-config.js         # Contact info, WhatsApp link helpers, navigation items
│   ├── puppies.js             # Puppy catalog records and media metadata
│   ├── testimonials.js        # Happy families gallery and reviews
│   ├── faqs.js                # FAQ entries
│   └── gone-home.js           # Past puppies data
├── public/
│   ├── brand/                 # Logo and mascot SVGs
│   ├── media/                 # Puppy photos and video clips
│   ├── icon.png               # Favicon
│   └── apple-icon.png         # Apple touch icon
├── eslint.config.mjs          # ESLint flat configuration
├── next.config.mjs            # Next.js configuration
├── package.json               # Dependencies and scripts
└── README.md
```

---

## Getting Started

### Prerequisites
- Node.js 18.18.0 or newer
- npm

### Installation & Local Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

```bash
# Build for production
npm run build

# Start the production server
npm run start

# Run ESLint
npm run lint
```

---

## Contact

- **Phone / WhatsApp:** `9587023159`
- **Email:** `premgehlot002@gmail.com`
