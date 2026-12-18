# Abeigh-Tech — HIGH-VOLTAGE Edition

Rebuilt as a hyper-reactive red / white / black experience. Static site — no framework, no build step. Deploy on Render Static Sites (or Netlify, Vercel, any host).

## Design system

- **Palette:** ink black (`#060607`) · pure white (`#FFFFFF`) · electric red (`#FF1E1E`)
- **Typography:** Anton (display) · Space Grotesk (body) · JetBrains Mono (spec labels, prices, numbers)
- **Vibe:** high-voltage energy brand — giant condensed uppercase type, rotated marquee ribbons, electric-red CTAs, film grain, outlined mega-wordmark

## The reactive arsenal

| Feature | Where |
|---|---|
| Charging preloader (0→100% + power wipe) | every page load |
| Custom cursor (dot + ring + DRAG labels) + click spark bursts | desktop |
| Live Lagos clock in hero rail | index |
| Canvas ember particles + mouse parallax + random letter flicker | hero |
| 3 rotated marquee ribbons with scroll-velocity skew | all pages |
| Char-by-char split text reveals + scramble-in kickers | section titles |
| 3D tilt + spotlight glow on feature/package cards | index, systems |
| Magnetic buttons with flip-text hover | nav CTAs |
| Live ROI calculator (reacts as you type, rolling numbers, break-even verdict) | index |
| Drag-with-momentum works rail with velocity skew | index |
| Auto testimonial slider, animated FAQ accordion | index |
| Full-screen staggered mobile menu | all pages |
| Scroll progress bar, hide-on-scroll nav, back-to-top | all pages |

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home — hero slider, stats, why-us, packages preview, live ROI calculator, works gallery, testimonials, FAQ, guarantee, CTA |
| `systems.html` | All 13 packages in 3 tabs (Semi-Premium ₦1.8M–₦5.5M, Student ₦500K–₦640K, Premium ₦9M–₦29M) with WhatsApp order buttons |
| `portfolio.html` | 6 project rows with clip-reveal images |
| `contact.html` | Info cards + contact form that opens WhatsApp with pre-filled details |
| `qr.html` | Standalone "Scan & Connect" card page for printed QR codes |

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
│   └── style.css          # Complete design system (variables at top)
├── js/
│   └── main.js            # All interactions — vanilla, no libraries
└── images/                # 23 self-hosted compressed photos (~1.6 MB total)
```

## Deploy on Render

1. Push to GitHub (same repo as before is fine — the files just replace the old ones).
2. Render → your Static Site → **Manual Deploy** (or push triggers auto-deploy).
3. Settings stay the same: **Publish Directory:** `.` · **Build Command:** *(blank)* · **Root Directory:** *(blank)*
4. Live in ~30 seconds.

## Key business wiring (unchanged)

- **WhatsApp:** all order buttons + contact form → `wa.me/2349155927815`
- **Phone:** +234 915 592 7815
- **TikTok:** @abeightechsolar
- **Address:** Egbejila, Boluwaji 2, Ilorin, Kwara State
- **Domain:** abeightech.com.ng

## Accessibility & performance

- `prefers-reduced-motion` disables preloader, cursor, particles, skew and split effects
- Touch devices skip the custom cursor and particles automatically
- Animations use transform/opacity only; hero canvas pauses when scrolled away
- No JS = content still readable (preloader auto-fades via CSS failsafe)

## Customising

- **Colours** — edit `--red`, `--black`, `--paper` variables at the top of `css/style.css`.
- **Prices/specs** — edit the package cards in `systems.html` directly.
- **Photos** — replace files in `images/` (keep the same names).
- **Contact details** — search for `2349155927815` across the HTML files.
