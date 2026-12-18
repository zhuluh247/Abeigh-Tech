# Abeigh-Tech — SOLAR HOUSE Edition (v5)

Hyper-reactive red / white / black experience with a living hero: the reference
infographic brought to life as an animation — the sun beams photons onto the
roof-mounted solar array, a DC cable feeds the hybrid inverter, and the lights,
TV and fan inside the cutaway house switch on. Static site — no framework, no
build step. Deploy on Render Static Sites (or Netlify, Vercel, any host).

## Design system

- **Palette:** warm paper white (`#F5F4F0`) leads · signal red (`#FF1E1E`) accents · ink black (`#0D0D0F`) for type and fine contrast lines only
- **Typography:** Anton (display) · Space Grotesk (body) · JetBrains Mono (spec labels, prices, numbers)
- **Vibe:** daylight engineering brand — white canvas, giant condensed uppercase type, red marquees, film grain, outlined mega-wordmark

## The reactive arsenal

| Feature | Where |
|---|---|
| Animated Solar House hero — photons sun→array, flowing DC/AC cables, glowing bulb + window, spinning fan, TV scan, needle meter, grid export, infographic callouts, live kW / battery readout | index |
| Click-the-sun SURGE — photon burst, lights flare, fan over-speed, kW spike | index |
| Scene leans toward the cursor (3D tilt + sun parallax) | index |
| Cursor-reactive solar array cells + idle charge wave | index |
| Working-flow strip: 01 SUNLIGHT → 02 DC GENERATION → 03 DC→AC INVERSION → 04 LIGHTS ON | index |
| Charging preloader (0→100% + power wipe) | every page load |
| Slide-in / slide-out page transitions (staggered panels + logo wipe) | all pages |
| Custom cursor (dot + ring + DRAG labels) + click spark bursts | desktop |
| Interactive cell wall (100 solar cells light under the cursor) | index |
| Live WAT clock in hero rail | index |
| Marquee ribbons with scroll-velocity skew | all pages |
| Char-by-char split text reveals + scramble-in kickers | section titles |
| Magnetic buttons with flip-text hover | nav CTAs |
| Live ROI calculator (reacts as you type, break-even verdict) | index |
| Drag-with-momentum works rail | index |
| Auto testimonial slider, animated FAQ accordion | index |
| Scroll progress bar, hide-on-scroll nav, back-to-top | all pages |

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home — Solar House hero, stats, why-us, packages preview, live ROI calculator, works gallery, testimonials, FAQ, guarantee, CTA |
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
└── images/                # self-hosted compressed photos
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

- `prefers-reduced-motion` disables preloader, cursor, photons, tilt and split effects
- Touch devices skip the custom cursor automatically
- Animations use transform/opacity/stroke-dashoffset; photon rAF pauses when the scene is off-screen
- No JS = content still readable (preloader auto-fades via CSS failsafe)

## Customising

- **Colours** — edit `--paper`, `--red`, `--ink` variables at the top of `css/style.css`.
- **Hero scene** — all geometry is inline SVG in `index.html` (search `solarHouse`); speeds live in `css/style.css` (`sh-` keyframes).
- **Prices/specs** — edit the package cards in `systems.html` directly.
- **Photos** — replace files in `images/` (keep the same names).
- **Contact details** — search for `2349155927815` across the HTML files.
