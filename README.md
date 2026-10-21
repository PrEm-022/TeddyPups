# TeddyPups U.A.E. — Complete Website Clone

A high-fidelity, responsive clone of **TeddyPups U.A.E.** ([https://puppy.instabizweb.com/](https://puppy.instabizweb.com/)), the premier Dubai boutique for teacup and miniature puppies.

Built with **Next.js (App Router)**, **React 19**, **Tailwind CSS**, and modern web standards as a technical assignment.

---

## 🌟 Project Overview

This project reproduces the exact branding, whimsical storybook aesthetic, and user experience of TeddyPups U.A.E. Every single page, image, layout, and interaction from the reference website has been inspected and faithfully recreated.

### Verified Pages & Routes

1. **Homepage (`/`)**: 8 continuous narrative scenes:
   - *Scene 1: Hero (`.tp-hero`)* — "Premium teacup puppies in Dubai" with animated Teddy peekaboo character and quilt transition.
   - *Scene 2: Meet the Pups (`.tp-meet`)* — Featured puppies preview from Teddy's sketchbook.
   - *Scene 3: Two Ways Home (`.tp-paths`)* — Signpost illustration comparing the Downtown Dubai showroom visit vs. international bespoke imports.
   - *Scene 4: Your Puppy Journey (`.tp-chat`)* — Interactive smartphone mockup with simulated WhatsApp communication, photos, and video clips.
   - *Scene 5: Why Families Trust Us (`.tp-passport`)* — Open book passport presentation covering health checks, microchip, and pedigree.
   - *Scene 6: Happy Families Photowall (`.tp-dusk`)* — Polaroid-style community photowall under warm evening dusk.
   - *Scene 7: Starry FAQ (`.tp-night`)* — Twinkling night sky background with interactive accordion Q&As.
   - *Scene 8: Doorway CTA (`.tp-home`)* — Cozy cottage doorway with bowing Teddy character and action buttons.
2. **Puppies Catalog (`/puppies`)**:
   - Filterable catalog by Origin (*All*, *Local Dubai showroom*, *Imported on request*) and Breed (*Maltipoo*, *Pomeranian*, *Poodle*, *Cavapoo*, *Shih Tzu*).
   - Reusable sketchbook cards with organic watercolor wash backgrounds, ink outlines, and video indicators.
   - Link to past puppies at `/gone-home`.
3. **Puppy Detail Pages (`/puppies/[slug]`)**:
   - All 15 individual puppy detail routes statically generated (`generateStaticParams`).
   - Chapter 1: Introduction, specifications, high-resolution media gallery (photo & MP4 video player), and WhatsApp CTA.
   - Chapter 2: "What comes with [Name]" paper card (passport, microchip, health cert, starter pack).
   - Chapter 3: "Bringing [Name] home" 3-step adoption process.
   - Chapter 4: Interactive storybook letterform ("Dear TeddyPups, my name is...") with postage stamp.
   - Previous and Next puppy navigation links.
4. **Happy Families (`/happy-families`)**:
   - "Our wall of happy endings" with 64 authentic client and puppy photo cards.
   - Full interactive Lightbox modal with zoom and captions.
   - Featured 5-star customer testimonials from Dubai families.
5. **How It Works (`/how-it-works`)**:
   - Comprehensive adoption guide with quick-jump chip navigation.
   - Two ways home, 4-pillar puppy promise, delivery and international cargo information.
6. **Frequently Asked Questions (`/faq`)**:
   - 9 verified questions and comprehensive answers with accessible accordion interactions.
7. **Visit & Contact (`/contact`)**:
   - Showroom location details (Downtown Dubai, UAE).
   - Direct telephone (`+971 54 167 6733`), email (`teddypupsadmin@gmail.com`), and WhatsApp CTA.
   - Fill-in-the-blank storybook letterform.
8. **Gone Home (`/gone-home`)**:
   - 26 vintage golden ticket stubs ("Admit One") with dashed tear line, puppy photo, breed, and travel route.
9. **Custom 404 Page (`/_not-found`)**:
   - Whimsical "Missing Poster" layout matching Teddy's storybook world.

---

## 🎨 Design System & Tokens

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
- **Body & UI:** `Figtree` (clean grotesque sans-serif, Google Fonts)

---

## 💻 Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Library:** React 19
- **Language:** JavaScript (ESNext)
- **Styling:** Vanilla CSS + Tailwind CSS v4
- **Icons:** Custom SVG paw prints & motifs + Lucide React
- **Data:** Centralized typed local datasets in `data/`
- **Deployment:** Vercel

---

## 📁 Project Structure

```
├── app/
│   ├── layout.js              # Root layout with fonts, SEO metadata, Curtain, Header, Footer
│   ├── page.js                # Homepage assembling 8 narrative scenes
│   ├── globals.css            # Base styles and font tokens
│   ├── teddypups.css          # Core TeddyPups design system, keyframes & components
│   ├── not-found.js           # Custom 404 missing poster page
│   ├── puppies/
│   │   ├── page.js            # Catalog page with filters
│   │   └── [slug]/
│   │       └── page.js        # Dynamic puppy detail page (15 puppies SSG)
│   ├── happy-families/
│   │   └── page.js            # 64 family photo cards + lightbox modal
│   ├── how-it-works/
│   │   └── page.js            # 4-pillar adoption & delivery guide
│   ├── faq/
│   │   └── page.js            # 9 accordion Q&A pairs
│   ├── contact/
│   │   └── page.js            # Showroom info & storybook letterform
│   └── gone-home/
│       └── page.js            # 26 vintage ticket stubs
├── components/
│   ├── Header.jsx             # Fixed header with logo, nav links, paw hover, & scallop hem
│   ├── MobileNavigation.jsx   # Full-screen warm honey drawer
│   ├── Footer.jsx             # Wavy hill curve, sleeping pup basket, and links
│   ├── CurtainIntro.jsx       # Initial scallop curtain lift animation
│   ├── PuppyCard.jsx          # Illustrated sketchbook puppy card
│   ├── PuppyGrid.jsx          # Interactive filtering grid
│   ├── ImageGallery.jsx       # Photo & video gallery with thumbnail strip
│   ├── FAQAccordion.jsx       # Expandable Q&A accordion
│   ├── ContactLetterForm.jsx  # Fill-in storybook letterform
│   └── home/
│       ├── HeroSection.jsx
│       ├── MeetPupsSection.jsx
│       ├── TwoWaysSection.jsx
│       ├── WhatsAppJourneySection.jsx
│       ├── TrustPassportSection.jsx
│       ├── PhotowallSection.jsx
│       ├── StarryFAQSection.jsx
│       └── DoorwayCTASection.jsx
├── data/
│   ├── site-config.js         # Contacts, WhatsApp generator, navigation items
│   ├── puppies.js             # 15 puppies with media arrays and specifications
│   ├── testimonials.js        # 64 happy family images & verified reviews
│   ├── faqs.js                # 9 verified Q&A pairs
│   └── gone-home.js           # 26 past puppies ticket data
├── public/
│   ├── brand/                 # Logo and brand mark
│   ├── media/                 # High-resolution puppy photos & video posters
│   ├── cursor/                # Custom paw cursor icons
│   ├── icon.png               # Favicon
│   └── apple-icon.png         # Apple touch icon
├── next.config.mjs            # Next.js configuration
├── package.json               # Dependencies and scripts
└── README.md
```

---

## 🚀 Setup & Local Development

### Prerequisites
- Node.js 18.18.0 or newer
- npm or yarn

### Installation

```bash
# 1. Clone repository
git clone https://github.com/your-username/puppy-website.git
cd puppy-website

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Preview

```bash
# Build optimized production bundle
npm run build

# Start production server
npm run start -p 3000
```

---

## 📹 Loom Video Walkthrough Outline

Use this structured outline when recording your project presentation:

1. **Introduction & Assignment Objective (1 min)**:
   - Introduce yourself and state the objective: creating an exact, high-fidelity clone of TeddyPups U.A.E. (`https://puppy.instabizweb.com/`).
   - Mention why this is not a generic pet template, but a custom luxury storybook experience.
2. **Reference Website Analysis (1.5 min)**:
   - Walk through the verified page inventory: Home, Puppies catalog, Puppy details, Happy families, How it works, FAQ, Contact, and Gone Home.
   - Explain the 3-font hierarchy (`Fraunces`, `Shantell Sans`, `Figtree`) and the warm color palette (`honey`, `toffee`, `cocoa`, `milk`).
3. **Architecture & Technology Stack (1.5 min)**:
   - Explain why Next.js App Router was chosen: static pre-rendering (SSG) for 25 pages ensures instantaneous load times and SEO optimization.
   - Highlight the centralized data architecture in `data/`.
4. **Key Interactive Features Demo (2.5 min)**:
   - **Curtain Intro**: Show the scallop lift animation on first visit.
   - **Homepage Narrative**: Scroll through the 8 scenes (Hero, Meet pups, Two ways, WhatsApp simulation, Passport trust, Photowall, Starry FAQ, Doorway).
   - **Puppy Catalog & Filtering**: Demonstrate filtering by origin (Local/Imported) and breed (Maltipoo, Pomeranian, etc.).
   - **Puppy Detail Page**: Showcase the media gallery (video clip playback & photo switching), "What comes with" paper card, and the "Dear TeddyPups..." letterform.
   - **Happy Families Gallery**: Demonstrate clicking an image to open the lightbox zoom modal.
   - **Gone Home**: Show the 26 vintage ticket stubs with perforated tear lines.
5. **Mobile Responsiveness (1.5 min)**:
   - Inspect at 390px viewport to demo the mobile menu drawer with plush typography and touch targets.
6. **Challenges & Solutions (1 min)**:
   - Preserving the intricate SVG illustrations and scallop patterns without layout shift.
   - Achieving zero external dependency image rendering by storing all media assets locally.
7. **Conclusion & GitHub / Vercel Links (30 sec)**:
   - Conclude with repository and live deployment details.

---

## 📄 License & Legal Notice

This project is created strictly as an educational technical assignment and portfolio demonstration. All branding, logos, and trademarks belong to their respective owners.
