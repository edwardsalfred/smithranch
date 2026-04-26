# Smith Ranch — Website Rebuild

A static site for Smith Ranch, a 40-acre family-owned event venue in Katy, Texas.

## Stack
- Static HTML5 / CSS / vanilla JS
- Fonts: Fraunces (display), Inter (body) — loaded from Google Fonts
- No build step. No framework. Open `site/index.html` to view.
- Deploys to Vercel or Netlify; both config files are committed.

## Local development
From the project root:
```bash
cd site
python -m http.server 8765
# open http://localhost:8765
```

## Project structure
```
.
├── netlify.toml             # Netlify deploy config (publish = "site")
├── vercel.json              # Vercel deploy config (outputDirectory = "site")
├── README.md
├── research/                # Phase 1–4 research deliverables
│   ├── 01-client-brand.md
│   ├── 02-competitor-analysis.md
│   ├── 03-build-brief.md
│   └── 04-quality-audit.md  (added in Phase 6)
└── site/                    # Publish directory
    ├── index.html
    ├── weddings.html
    ├── celebrations.html
    ├── community.html
    ├── about.html
    ├── contact.html
    ├── 404.html
    ├── competitive-analysis.html  # Confidential, noindex'd, robots-disallowed
    ├── sitemap.xml
    ├── robots.txt
    ├── css/styles.css
    ├── js/main.js
    └── assets/
        ├── favicon.svg
        ├── founders/        # Logo
        └── portfolio/       # All venue photography
```

## Open client tasks
The build ships ready, but the following placeholders need client input before going public:

- **Pricing**: every `<!-- PRICING TBD -->` comment in the code marks a price tier. Confirm or replace with real numbers.
- **Testimonials**: three placeholder quotes on the homepage. Replace with real client testimonials with permission.
- **Form endpoint**: the contact form posts to `#`. Wire to:
  - Formspree: change `action` to your Formspree URL
  - Netlify Forms: add `netlify` and `name="contact"` attributes to `<form>`
  - Vercel: add a serverless function at `api/contact.ts` and POST there
- **Founder portrait**: the `about.html` page would benefit from a photo of the family. Drop one into `site/assets/founders/` and reference from the story section.

## Deploy

### Vercel
```bash
vercel deploy        # preview
vercel deploy --prod # production
```
Vercel reads `vercel.json` and serves from `site/` automatically.

### Netlify
```bash
netlify deploy       # preview
netlify deploy --prod
```
Netlify reads `netlify.toml` and serves from `site/`.

## Performance notes
- All venue images are self-hosted under `site/assets/portfolio/`. None of them are hot-linked to the GoDaddy CDN.
- Below-the-fold images use `loading="lazy"`.
- The hero image uses `fetchpriority="high"`.
- Animations honor `prefers-reduced-motion`.

## Confidential deliverable
`site/competitive-analysis.html` is a client-only document. It has:
- `<meta name="robots" content="noindex, nofollow">`
- A `Disallow` line in `robots.txt`

Do not link to it from public navigation.

## Credits
Built by [Chatbot Boy AI](https://www.chatbotboy.ai/).
