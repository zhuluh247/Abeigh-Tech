# Abeigh-Tech — Premium Solar Engineering Website

Rebuilt to a high-standard editorial design. Static site — no framework, no build step. Deploy on Render Static Sites, Netlify, Vercel or any host.

## Design system

- **Palette:** deep navy ink (`#0A1020`) + solar amber (`#F59E0B`) + paper white (`#F5F6F8`)
- **Typography:** Sora (display) · Inter (body) · JetBrains Mono (spec labels, prices, section numbers)
- **Vibe:** engineering data-sheet meets premium editorial — sharp hairline borders, mono uppercase labels, blueprint grid patterns on dark bands, numbered sections
- **Layouts:** split hero slider, overlapping stats band with animated counters, tabbed package cards with full spec sheets, interactive ROI calculator, scroll-snap works gallery, testimonial slider, FAQ accordion, dark guarantee band, CTA band

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home — hero slider, stats, why-us, packages preview, ROI calculator, works gallery, testimonials, FAQ, guarantee, CTA |
| `systems.html` | All 13 packages in 3 tabs (Semi-Premium ₦1.8M–₦5.5M, Student ₦500K–₦640K, Premium ₦9M–₦29M) with WhatsApp order buttons |
| `portfolio.html` | 6 project cards with photos and descriptions |
| `contact.html` | Info cards + contact form that opens WhatsApp with pre-filled details |
| `qr.html` | Standalone "Scan & Connect" card page for printed QR codes (links: WhatsApp, website, TikTok) |

## Folder structure

```
.
├── index.html
├── systems.html
├── portfolio.html
├── contact.html
├── qr.html
├── robots.txt
├── sitemap.xml
├── css/
│   └── style.css          # Complete design system
├── js/
│   └── main.js            # Nav, reveal, slider, tabs, counters, ROI, FAQ, testimonials
└── images/                # 23 self-hosted compressed photos (~1.5 MB total)
```

## Deploy on Render

1. Push to GitHub.
2. Render → **New +** → **Static Site** → pick repo.
3. **Publish Directory:** `.` · **Build Command:** *(blank)* · **Root Directory:** *(blank)*
4. Deploy. Live in ~30 seconds.

## Key business wiring (unchanged from original)

- **WhatsApp:** all order buttons + contact form → `wa.me/2349155927815`
- **Phone:** +234 915 592 7815
- **TikTok:** @abeightechsolar
- **Address:** Egbejila, Boluwaji 2, Ilorin, Kwara State
- **Domain:** abeightech.com.ng

## Customising

- **Prices/specs** — edit the package cards in `systems.html` directly.
- **Colours** — CSS variables at the top of `css/style.css`.
- **Photos** — replace files in `images/` (keep the same names).
- **Contact details** — search for `2349155927815` across the HTML files.
