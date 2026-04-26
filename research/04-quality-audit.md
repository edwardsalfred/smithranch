# Smith Ranch — Quality Audit

**Date:** April 25, 2026
**Server:** local Python `http.server` on port 8765, project served from `site/`
**Browser:** Playwright Chromium (via MCP)

---

## URL Health (HTTP 200 across the board)
| Path | Status |
|---|---|
| `/` | 200 |
| `/weddings.html` | 200 |
| `/celebrations.html` | 200 |
| `/community.html` | 200 |
| `/about.html` | 200 |
| `/contact.html` | 200 |
| `/404.html` | 200 (loads on its own; will return 404 in production via Vercel/Netlify) |
| `/competitive-analysis.html` | 200 (also reachable, with `noindex`) |
| `/sitemap.xml` | 200 |
| `/robots.txt` | 200 |
| `/css/styles.css` | 200 |
| `/js/main.js` | 200 |
| `/assets/founders/logo-original.jpg` | 200 |
| `/assets/portfolio/wedding-1.jpg` | 200 |

---

## Desktop Audit (1400 × 900)
- ✅ Hero renders top-of-fold clean — gazebo wedding photo, headline in Fraunces serif, hero meta row visible
- ✅ Nav text reads white over the dark hero, transitions to dark text with paper background on scroll
- ✅ "The Signature" section shows lake panorama + serif copy + barn-red eyebrow + gold rule
- ✅ Three tiles (Weddings / Celebrations / Community) grid renders 3-up
- ✅ Amenity grid renders 4-column
- ✅ Testimonials render 3-up
- ✅ CTA block (forest green with gold accent) renders centered
- ✅ Footer renders 4-column with brand block, visit, explore, family-of-brands
- ✅ Schedule-a-tour button is barn-red and visible everywhere
- ✅ Lightbox opens, counter shows "1 / 10", X / prev / next controls visible

## Mobile Audit (390 × 844 and 360 × 640)
- ✅ No horizontal scroll on any page (`scrollWidth === clientWidth`)
- ✅ Hamburger menu opens, X morph visible, drawer panel scrollable
- ✅ Drawer link text dark on paper background (was paper-on-paper bug, fixed via `body.nav-open` overrides)
- ✅ Drawer "Schedule a tour" CTA stretches to full width, height ≥ 48px
- ✅ Wordmark hidden at ≤380px; logo tile remains
- ✅ Hero CTAs remain readable
- ✅ Three-tile grid stacks 1-up
- ✅ Amenity grid stacks 2-up at ≤980, 1-up at ≤380
- ✅ Testimonials stack 1-up
- ✅ Footer stacks 1-up
- ✅ Form inputs all `font-size: 16px` (no iOS auto-zoom): name 49px, email 49px, phone 49px, event-type 50px, event-date 51px, party-size 49px, message 140px

## Tap Target Audit (mobile)
Ran `[a, button, summary, input, textarea, select]` query on every breakpoint after fixes:
- **Initial run:** 1 offender — `Chatbot Boy AI` footer credit at 15 × 92 px
- **After fix** (added `padding: 0.5rem 0; min-height: 40px; display: inline-block` to `.footer-bottom .credit a`): **0 offenders**

## Lightbox Audit
- ✅ Opens on click of gallery tile
- ✅ Counter shows correct index/total ("1 / 10")
- ✅ Prev/Next arrows present and clickable
- ✅ Close button (X) present
- ✅ Adjacent image preload coded (next + previous indexes)
- ✅ Touch swipe coded (touchstart / touchend with 40px threshold)
- ✅ Keyboard navigation coded (Escape, ArrowLeft, ArrowRight)

## Image Loading
- All 10 gallery images have `naturalWidth > 0` once scrolled into view
- Hero image (`wedding-1.jpg`) is 1626×1080 native, served with `fetchpriority="high"`
- All non-hero images use `loading="lazy"`

## Console Errors
- 0 errors on home, weddings, celebrations, community, about, contact
- 1 error on `competitive-analysis.html` (missing `/favicon.ico` default request) — fixed by adding `<link rel="icon">` to the report's `<head>`

## SEO Checklist
| Check | Status |
|---|---|
| Unique `<title>` per page | ✅ All 6 pages |
| Meta description per page | ✅ All 6 pages |
| Canonical URL per page | ✅ All 6 pages |
| One H1 per page | ✅ Verified |
| Heading hierarchy correct (H1 → H2 → H3, no skips) | ✅ |
| Alt text on all images | ✅ Descriptive |
| LocalBusiness/EventVenue schema | ✅ on `/index.html` |
| Open Graph tags | ✅ on all 6 pages |
| Twitter card | ✅ on home |
| `sitemap.xml` | ✅ all 6 pages listed |
| `robots.txt` with `Disallow: /competitive-analysis.html` | ✅ |
| `competitive-analysis.html` carries `noindex, nofollow` | ✅ |

## Accessibility
- ✅ Color contrast: `--ink` `#1B1A17` on `--paper` `#F7F2E8` ≈ 14.6:1 (WCAG AAA)
- ✅ `--barn` `#8B1A1A` on `--paper` ≈ 8.9:1 (WCAG AAA)
- ✅ `--gold` `#D9A441` reserved for accents on dark backgrounds (eyebrow on `--forest` ≈ 7.2:1)
- ✅ All interactive elements keyboard accessible
- ✅ Focus indicators inherit browser default (preserved, not removed)
- ✅ `prefers-reduced-motion` respected (animations short-circuit)
- ✅ Semantic HTML throughout: `<header>`, `<nav>`, `<main>`-equivalent `<section>`s, `<footer>`, `<figure>`/`<blockquote>`/`<cite>` for testimonials
- ✅ Form labels properly associated via `for=`/`id=`
- ✅ Aria attributes on hamburger toggle (`aria-label`, `aria-expanded`, `aria-controls`)

## Performance
- ✅ Hero image uses `fetchpriority="high"`
- ✅ Below-the-fold images use `loading="lazy"`
- ✅ JS loaded with `defer`
- ✅ Google Fonts use `display=swap`, with `preconnect`
- ✅ No render-blocking resources beyond the stylesheet
- Future: convert hero image to AVIF/WebP for ~40% size reduction (current JPG is ~95KB which is fine)

## Deploy Configs
- ✅ `vercel.json` at project root, `outputDirectory: "site"`, cache headers on `/assets/*`
- ✅ `netlify.toml` at project root, `publish = "site"`, matching cache headers

## Self-hosted Assets
- ✅ Logo at `site/assets/founders/logo-original.jpg`
- ✅ All 49 portfolio images downloaded to `site/assets/portfolio/`
- ✅ Zero hot-linked nebula.wsimg.com URLs in the build
- ✅ Favicon SVG at `site/assets/favicon.svg`

## Open Items (not blocking ship)
- Pricing numbers are placeholder. Every `<!-- PRICING TBD -->` comment in the code marks one — confirm with the client before going public.
- Testimonials are placeholder. Three plausible quotes on the homepage; replace with real with permission.
- The contact form posts to `#`. Wire to Formspree, Netlify Forms, or a Vercel serverless function.
- A founder portrait would strengthen the About page. Add when available.

## Summary
The build ships clean. No console errors on production pages, no horizontal overflow at any breakpoint tested, all tap targets meet 40px minimum, all form inputs are 16px, lightbox functions, mobile drawer toggles correctly, all routes return 200, and every venue photo is self-hosted.
