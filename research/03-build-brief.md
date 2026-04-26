# Smith Ranch — Website Build Brief

**Client:** Smith Ranch (Katy, TX)
**Stack:** Static HTML + CSS + vanilla JS, GSAP/ScrollTrigger for animation
**Deploy target:** Vercel (with `vercel.json` pinning `outputDirectory: "site"`)
**Date:** April 2026

---

## Core Positioning

> **"40 acres on a private lake in Katy — the only venue in town for weddings, quinceañeras, and the Easter Egg Hunt."**

Multi-purpose framed as a feature. Lake-and-gazebo signature in front. Family-owned and rooted in the community as the closing note.

---

## Design Direction

### Color Palette
| Role | Hex | Use |
|---|---|---|
| Barn red (primary) | `#8B1A1A` | Primary CTAs, accent strokes, link hover |
| Forest near-black (secondary) | `#1B2A1A` | Body text, footer, dark sections |
| Wheat gold (accent) | `#D9A441` | Eyebrows, gold rules, signature underlines |
| Paper cream (background) | `#F7F2E8` | Default page background |
| Card cream (surface) | `#FDFAF2` | Cards, callouts |
| Hairline | `#E0D8C8` | Borders, dividers |

### Typography
- **Display:** Fraunces (variable serif, opsz axis used at large sizes)
- **Body:** Inter (16px base; 17–18px desktop hero copy)

### Photography Style
- Editorial, full-bleed
- Use the venue's existing photography exclusively (downloaded to `site/assets/portfolio/`)
- Never crop the gazebo out of the frame — it's the brand
- Reserve bounce-house / Easter Bunny / July 4th shots for the relevant pages, not the homepage hero

### Animations (restrained, cinematic)
- Hero parallax on the gazebo-on-lake image (slow, ~10% travel)
- Section reveals: 600ms fade + 12px translate-up
- Card hover: 4px translate-up + soft shadow
- Service tile transitions: 200ms cross-fade on tab switch
- All animations honor `prefers-reduced-motion`

### What to avoid
- Multi-font collage (the existing pain point)
- Wood-plank backgrounds, glittery gradients, autoplay carousels
- Generic stock imagery (we don't need any)
- Em-dash overuse in copy

---

## Site Architecture

| Page | Purpose | Primary CTA |
|---|---|---|
| `/` (Home) | Hero + signature → services overview → social proof → CTA | Schedule a tour |
| `/weddings.html` | Showcase gazebo + pavilion ceremony, ceremony locations, gallery | Check available dates |
| `/celebrations.html` | Birthdays, quinceañeras, family reunions, corporate, graduations | Request a quote |
| `/community.html` | Easter Egg Hunt, July 4th Jamboree, school field trips, church gatherings | Reserve your spot |
| `/about.html` | Family story, Grand Cheer, Bling Crazy, the property tour | Schedule a tour |
| `/contact.html` | Form + map + hours + phone | Submit inquiry |
| `/competitive-analysis.html` | Confidential client deliverable, `noindex` | — |

### Navigation
**Primary:** Home · Weddings · Celebrations · Community · About · Contact
**Right-aligned CTA:** "Schedule a tour" (button)
**Footer brands:** Grand Cheer, Bling Crazy → external/secondary

### Removed from main nav
- "Birthdays" — folded into Celebrations
- "Special Events" — split between Celebrations and Community
- "Bling Crazy" — demoted to footer
- "Grand Cheer" — kept in footer with `target="_blank"`

---

## Content Framework

### Homepage hero — three headline options

1. **"40 acres of country bliss in Katy, Texas."** (sub: "A private lake. A wooden gazebo. The only event venue in town that does weddings on Saturday and Easter egg hunts on Sunday.")

2. **"Your wedding deserves the lake view."** (sub: "Smith Ranch is a 40-acre family-owned venue in Katy, Texas — built around a wooden gazebo and a private lake. Weddings, quinceañeras, birthdays, reunions, and a few iconic Katy traditions.")

3. **"A Texas ranch. A private lake. Your next celebration."** (sub: "Family-owned, 40 acres, two ceremony locations, and capacity for everything from a quinceañera to the Fourth of July Jamboree.")

**Recommendation:** option 2 — leads with the wedding intent (highest-revenue searches), holds the multi-purpose breadth in the second sentence.

### Section copy direction

**Section 1 — Hero**
- H1 above. Two CTAs side by side: "Schedule a tour" (primary, barn red) and "Explore the venue" (secondary, outline)
- Quick stats row underneath: 40 acres · Private lake · Up to 300 guests · Family-owned

**Section 2 — The Signature**
- Editorial wide shot (`gallery1.jpg` or `wedding-1.jpg`)
- "The gazebo on the lake."
- One paragraph explaining the wooden gazebo, brick pavers, sunflower-aisle weddings

**Section 3 — Three ways to celebrate**
- Three tiles: Weddings · Celebrations · Community Events
- Each tile: 1 hero photo, 2-line description, "Learn more" link

**Section 4 — Built for everything**
- The acreage and amenity grid: lake, gazebo, pavilion, paddle boats, petting zoo, bounce houses, picnic spaces
- Used to defuse "is this venue right for X" objections

**Section 5 — Social proof**
- 3 testimonials (client to provide; placeholder copy in build with `<!-- CLIENT TESTIMONIAL -->` comment)
- Award/recognition badges if any (optional)

**Section 6 — The family**
- One short paragraph: family-owned, multi-generational, also home to Grand Cheer + Bling Crazy
- Photo of the property (lake panorama)
- "Read our story" → /about.html

**Section 7 — CTA block**
- Dark forest background
- "Come walk the property." Phone, address, "Schedule a tour" button

**Section 8 — Footer**
- Address, hours, phone
- Family of brands: Grand Cheer, Bling Crazy
- Social: Facebook
- Hairline divider, copyright, "Built by Chatbot Boy AI" credit

### Per-page CTAs
- Weddings: "Check available dates"
- Celebrations: "Request a quote"
- Community: "See the next public event"
- About: "Schedule a tour"
- Contact: "Send inquiry"

### SEO Targets (per page)
- Home: "Katy TX wedding venue", "40 acre event venue Katy", "lake wedding Katy"
- Weddings: "outdoor wedding venue Katy", "ranch wedding Houston", "lake wedding venue Texas"
- Celebrations: "quinceañera venue Katy", "kids birthday venue Katy", "petting zoo birthday party Katy"
- Community: "Easter egg hunt Katy 2026", "4th of July Katy"
- About: "Smith Ranch Katy"
- Contact: "Smith Ranch Katy contact"

---

## Conversion Playbook

### Primary conversion goal
A booked tour. Phone or contact-form submission both count.

### Lead capture method
- **Contact form** with required fields: name, email, phone, event type, preferred date, party size, message
- **Phone CTA** — `tel:+12813713318` — present in nav, hero, CTA block, footer
- **Direct address** for drive-by inquiries

### Social proof plan
- 3–5 named-couple testimonials (client provides; placeholder copy in build)
- Google review count + average (if available; placeholder otherwise)
- Facebook page link (existing strong following)
- Photo proof from real events scattered through galleries

### Trust signal checklist
- [x] Family-owned + multi-generational story
- [x] Real address (Katy, TX) shown
- [x] Phone shown
- [x] Real venue photography only
- [x] Hours of operation visible
- [x] Sister brands (Grand Cheer, Bling Crazy) reinforce community roots
- [ ] Testimonials — need from client
- [ ] Award badges (The Knot, WeddingWire) — need from client if any

---

## Pricing Strategy
Hybrid: show "starting at" price points to win the casual-browser moment, gate exact quotes behind the contact form to preserve sales conversation.
- Weddings: "Starting at $4,500 for the day" (placeholder, confirm with client)
- Celebrations / birthdays: "Packages from $400" (Turquoise Acres benchmark)
- Field trips / community events: priced openly

> **All pricing in the build is placeholder until client confirms.** Marked with `<!-- PRICING TBD -->` comments.

---

## Technical Spec

- Static HTML5 — semantic, one H1 per page, logical heading hierarchy
- CSS in a single `site/css/styles.css`; no Tailwind, no framework
- JS in `site/js/main.js`; GSAP loaded from CDN with SRI
- Schema.org `LocalBusiness` and `EventVenue` JSON-LD on every page
- Open Graph + Twitter cards on every page
- Favicon (SVG + PNG fallback)
- 404 page styled to match
- `sitemap.xml` and `robots.txt`
- `vercel.json` pinning `outputDirectory: "site"`

### Performance budgets
- Lighthouse 90+ all four categories
- Lazy load every below-the-fold image (`loading="lazy"`)
- Critical CSS inlined for above-the-fold; rest deferred
- GSAP loaded `defer`
- No render-blocking fonts — use `font-display: swap`

---

## Approval Checkpoint

Key decisions that need a thumbs-up before the build starts:

1. **Positioning sentence** — "40 acres on a private lake in Katy — the only venue in town for weddings, quinceañeras, and the Easter Egg Hunt." Yes/no?
2. **Three-bucket service architecture** — Weddings / Celebrations / Community (collapsing the existing Birthdays + Special Events into Celebrations + Community). Yes/no?
3. **Demoting Bling Crazy and Grand Cheer to the footer** as a "Family of Brands" block, removed from main nav. Yes/no?
4. **Color refinement** — keep the red brand DNA, deepen `#bf0000` → `#8B1A1A`, add wheat-gold accent. Yes/no?
5. **Pricing strategy** — show "starting at" per tier with placeholder numbers I'll mark `<!-- PRICING TBD -->` for client confirmation. Yes/no?
6. **Hero image** — `wedding-1.jpg` (gazebo wedding ceremony) as the homepage hero. Yes/no?

Once approved, the build starts immediately and ships in one pass.
