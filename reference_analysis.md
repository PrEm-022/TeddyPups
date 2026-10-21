# TeddyPups U.A.E. — Reference Website Analysis & Implementation Plan

**Reference URL:** [https://puppy.instabizweb.com/](https://puppy.instabizweb.com/)  
**Target Brand:** TeddyPups U.A.E. — Premium teacup & miniature puppies in Dubai  
**Framework:** Next.js (App Router), React, JavaScript, TailwindCSS / Vanilla CSS, Lucide React, Framer Motion  

---

## 1. Executive Summary & Brand Identity

The reference website **TeddyPups U.A.E.** is a boutique, storybook-inspired luxury pet brand based in Downtown Dubai. Rather than a standard e-commerce or pet classifieds layout, the site is designed with a handcrafted, warm, storybook aesthetic.

Key brand hallmarks:
- **Storybook Narrative:** The experience is guided by "Teddy", an illustrated character that peeks, sits, and bows across scenes.
- **Warm Nostalgic Color Palette:** Honey, Toffee, Cocoa, Milk, Sky, and Blush hues create an inviting, ultra-premium feel.
- **Editorial Typography:** Elegant high-contrast serif (`Fraunces`), playful scrawl accent script (`Shantell Sans`), and clean modern body sans (`Figtree`).
- **Tactile UI Elements:** Postage stamps, scallops, tickets with tilt angles, blank-fill letterforms, photo albums, and book pages.

---

## 2. Verified Page Inventory

Every accessible route was tested directly against the live reference site:

| Route | Page Title | Status | Primary Purpose & Content |
|---|---|---|---|
| `/` | TeddyPups U.A.E. — Premium teacup puppies in Dubai | **200 OK** | 8 narrative scenes: Hero, Meet the pups, Two ways home, WhatsApp journey, Trust & passport, Happy families photowall, Starry FAQ, Ready to meet CTA |
| `/puppies` | Available puppies — TeddyPups U.A.E. | **200 OK** | Filterable catalog: All, Origin (Local / Imported), Breed (Maltipoo, Pomeranian, Poodle, Cavapoo, Shih Tzu), Puppy cards with badges, link to `/gone-home` |
| `/puppies/[slug]` | [Puppy Name], [Breed] puppy — TeddyPups U.A.E. | **200 OK** | Dynamic detail page (15 puppies): Media gallery with video & high-res photos, specs, Chapter 2 "What comes with [Name]", Chapter 3 "Bringing [Name] home", Chapter 4 interactive enquiry letterform & WhatsApp CTA |
| `/happy-families` | Happy families — TeddyPups U.A.E. | **200 OK** | "Our wall of happy endings": 64 real family photo cards, interactive lightbox modal with zoom/caption |
| `/how-it-works` | How it works — TeddyPups U.A.E. | **200 OK** | Comprehensive adoption guide: Two ways home (in-person vs request), 4-pillar puppy promise, delivery & cargo options, 24/7 care |
| `/faq` | FAQ — TeddyPups U.A.E. | **200 OK** | 9 verified Q&A accordions with accessible expand/collapse states |
| `/contact` | Visit & contact — TeddyPups U.A.E. | **200 OK** | Showroom details (Downtown Dubai), WhatsApp link, direct phone (+971 54 167 6733), email (teddypupsadmin@gmail.com), interactive storybook letterform |
| `/gone-home` | Gone home — TeddyPups U.A.E. | **200 OK** | Hall of 26 vintage ticket stubs ("Admit One") for puppies that found their families |

---

## 3. Section-by-Section Layout Breakdown

### A. Shared Global Elements
1. **Curtain Intro (`.tp-curtain`):** Top and bottom scallop edges (`#tp-curtain-scallop`), walking puppy animation (`.tp-curtain__runner`), paw print trail, and note `"every puppy is family"`.
2. **Fixed Header (`#site-header`):**
   - Brand logo (56x56) + plush wordmark "TeddyPups"
   - Desktop navigation: Home, Puppies, Happy families, How it works, FAQ, Visit & contact (with animated paw hover state)
   - WhatsApp quick CTA pill (`btn-whatsapp`)
   - Mobile menu toggle button with full-screen warm honey overlay dialog
   - Scallop hem bottom border SVG
3. **Global Footer (`.tp-footer`):**
   - Wavy hill SVG transition (`tp-footer__hill`)
   - Woven basket SVG with resting puppy illustration
   - Explore navigation links
   - "Say hello" contact links (Phone, Email, Downtown Dubai, Instagram)
   - Legal note, copyright, and Dubai trade license disclaimer

### B. Homepage (`/`) — 8 Narrative Scenes
1. **Scene 1: Hero (`.tp-hero`)**
   - Background gradient: `#fffdf8` to `#fff1d8`
   - Headline: *"Premium teacup puppies in Dubai"*
   - Subhead: *"Meet your new best friend in our Dubai showroom, or order a rare miniature breed from trusted breeders worldwide."*
   - CTAs: Primary pill `"View available puppies"`, Outline pill `"Enquire on WhatsApp"`
   - Teddy peeking character animation (`data-pose="peek"`)
   - Quilt pattern transition border
2. **Scene 2: Meet the Pups (`.tp-meet`)**
   - Background: `#fff1d8` to `#fbe3b4`
   - Header: *"from Teddy's sketchbook"* / *"Meet the pups"*
   - Horizontal sliding preview of featured puppy cards with photo, breed, age, origin badge, and direct links
3. **Scene 3: Two Ways Home (`.tp-paths`)**
   - Background: `#fbe3b4` to `#f7d18d`
   - Signpost fork illustration (`.tp-fork__post`)
   - Left card: *"Puppies in Dubai"* (Downtown Dubai showroom visit, same-day pickup)
   - Right card: *"Imported for you"* (Bespoke import from verified ethical international breeders, travel flight)
4. **Scene 4: Your Puppy Journey (`.tp-chat`)**
   - Background: `#f7d18d` to `#f0b866`
   - Section header: *"simple, personal, on WhatsApp"* / *"Your puppy journey"*
   - Interactive smartphone mockup displaying realistic WhatsApp chat bubbles, puppy photos, short video clip, and voice note UI
5. **Scene 5: Why Families Trust Us (`.tp-passport`)**
   - Background: `#f0b866` to `#a65a30`
   - Open book / passport motif (`.tp-book`)
   - Vetted health checks, microchipping, official puppy passport, 24/7 post-adoption care
6. **Scene 6: Happy Families Photowall (`.tp-dusk`)**
   - Background: `#a65a30` to `#4d2b19` (Dark tone)
   - Header: *"real memories from real homes"* / *"Happy families & puppies"*
   - Photowall grid with polaroid tilts and family photos
7. **Scene 7: Starry FAQ (`.tp-night`)**
   - Background: `#4d2b19` to `#2f1a10` (Dark tone)
   - Animated SVG starry sky background
   - Interactive FAQ accordion cards with smooth expanding answers
8. **Scene 8: Doorway CTA (`.tp-home`)**
   - Background: `#2f1a10` to `#24130b` (Dark tone)
   - Cozy cottage doorway illustration with Teddy character bowing
   - Action buttons: "View all puppies" & "Chat on WhatsApp"

---

## 4. Design System & Tokens

### Color Palette
```css
:root {
  --color-toffee: #c2622b;
  --color-toffee-deep: #a24a1a;
  --color-toffee-ink: #8e3f15;
  --color-honey: #f2be6b;
  --color-honey-soft: #fbe3b4;
  --color-cocoa: #2a170e;
  --color-cocoa-soft: #5a3a28;
  --color-milk: #fffdf8;
  --color-sky: #bfddf5;
  --color-sky-deep: #2f6e9e;
  --color-blush: #f9cdbf;
}
```

### Typography Hierarchy
- **`font-plush`**: `Fraunces, serif` — Used for main headlines (`h1`, `h2`), brand name, and chapter numbers.
- **`font-scrawl`**: `Shantell Sans, cursive` — Used for hand-drawn subheadings, notes, quotes, and stamp text.
- **Body (`sans-serif`)**: `Figtree, sans-serif` — Clean, legible grotesque sans for UI text, labels, metadata, and buttons.

### Reusable UI Elements & Motifs
- **Scallop Borders:** SVG `<pattern id="tp-curtain-scallop">` and `<pattern id="tp-hem">`
- **Paw Icon:** Custom 64x64 SVG paw print used on navigation links, stamps, and bullet markers
- **Postage Stamp:** `.tp-letter__stamp` with perforated border and paw imprint
- **Storybook Blank:** `.tp-blank` underline input fields inside narrative letterforms
- **Ticket Stubs:** `.tp-ticket` with dashed tear line, perforated notch, barcode, and slight random tilt (`--tilt: -1.2deg`)

---

## 5. Centralized Data Architecture

The site will be driven by clean, typed local data structures:
1. `data/puppies.js`: All 15 available puppies extracted from the live site, including full media lists (photos and MP4 video clips), origin (`local` | `imported`), breed, gender, age, and slug.
2. `data/gone-home.js`: 26 past puppies with adoption tickets.
3. `data/testimonials.js`: Happy family images (64 high-res photos) and client quotes.
4. `data/faqs.js`: 9 complete verified question-and-answer pairs.
5. `data/site-config.js`: Official phone (`+971 54 167 6733`), WhatsApp link, email, address, and metadata.

---

## 6. Implementation Plan by Stage

- **Stage A (Current):** Inspection, extraction of live assets, data structures, and architecture plan.
- **Stage B:** Next.js project setup with App Router, Google Fonts (`Fraunces`, `Shantell Sans`, `Figtree`), custom CSS variables, and base utilities.
- **Stage C:** Header (with scallop hem and mobile menu), Footer (with hill curve and sleeping pup basket), and complete 8-scene Homepage.
- **Stage D:** Catalog page (`/puppies` with filters), dynamic detail route (`/puppies/[slug]`), `/happy-families` (with photo lightbox), `/how-it-works`, `/faq`, `/contact` (interactive letterform), and `/gone-home`.
- **Stage E:** Interactive features (Framer motion transitions, intro curtain, WhatsApp chat simulator, audio/video playback, accordion animations, mobile drawer).
- **Stage F:** Cross-device responsive testing (375px, 390px, 768px, 1366px, 1920px), build verification (`npm run build`), and visual comparison against screenshots.
- **Stage G:** Git initialization, README documentation, and deployment preparation.
