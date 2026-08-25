# MUNDA KOSOVA — Textile Lighting Systems

Premium, modern, **bilingual (EN/DE)** redesign of [munda.tech](https://www.munda.tech/en/) — the website of **MUNDA Textile Lichtsysteme GmbH**, Erkrath, Germany, branded as MUNDA KOSOVA (Pristina, Kosovo plant).

A single-page site with a dark graphite / LED-blue aesthetic, cinematic automotive imagery (Audi ambient-light hero), an interactive cross-section of the textile lighting technology, real video embeds, and scroll-driven motion.

## Structure

```
index.html          — main site (hero → contact) + meta/OG/JSON-LD + i18n keys
light-studio.html   — "Design Your Light" interactive experience (launched from the floating button)
css/styles.css      — design system + layout + motion
js/main.js          — i18n engine (EN/DE), preloader, nav, scrollspy, reveals, videos, form, diagram
assets/img/         — photography (see credits below)
assets/favicon.svg  — brand mark
```

## Design Your Light — interactive experience

A premium, futuristic textile-lighting studio (launch it from the floating game button, bottom-right):

- **Live car interior** — a photorealistic Audi interior (dimmed to a night-showroom mood); the textile light zones glow directly on the dash, door panels, console, seats and footwell
- **LIGHT COLOR** — blue / cyan / white / purple / red + custom color picker
- **LIGHT SHAPE** — linear, curved, ambient, geometric, textile patterns
- **INTENSITY** — smooth 0–100% slider with glowing thumb
- **ANIMATION** — static, pulse, wave (traveling sweep), flow (moving light particles), breathing
- **LIGHTING ZONE** — dashboard, doors, console, seats, footwell (multi-select)
- **ACTIVATE YOUR SYSTEM** — cinematic staggered ignition, then a result screen with LIGHT EFFICIENCY / FLEXIBILITY / DESIGN SCORE / final score and "TRY ANOTHER DESIGN"
- Bilingual EN/DE, fully responsive (drawer panel on mobile), `prefers-reduced-motion` respected

## Language switch (EN / DE)

Fully usable in-page switcher in the nav and mobile menu:

- Every text, heading, button, placeholder, alt text, aria-label, FAQ answer, diagram caption, form message and the document title/meta switch live
- Choice persists in `localStorage` and is reflected in the URL hash (`#en` / `#de`) for shareable links
- German copy is taken from MUNDA's own German pages (munda.tech/technologie, /unternehmen, /karriere, /kontakt, /vertrieb) where available; the rest is a faithful translation of the English content

## Sections

Hero ("MUNDA KOSOVA") → Partners strip → The idea → Technology (interactive diagram + 5 advantages) → Automotive (Audi A3) → Benefits → Applications → In motion (the two real MUNDA videos, click-to-play) → Company (AUNDE / MENTOR) → FAQ → Careers → Contact (details + working form)

## Content & factual sourcing

All company content is taken verbatim or closely paraphrased from the real MUNDA website (munda.tech), so no customers, specifications, awards, or claims were invented:

- **The idea** — homepage manifesto text
- **Technology** — /en/technology/ (POF fibres woven with polyester warp, ferrule, lateral/axial emission, mixer optic) + /technologie/ advantage list (installation space < 5 mm, tool-free economics, short development times, dynamic light, crash test)
- **Automotive** — homepage (Audi A3 facelift 2024, first series-production vehicle, door panels, crash-sensitive zones)
- **In motion** — the two real YouTube videos embedded on the MUNDA homepage ("Textile Lighting Systems", "Textile Lichtsysteme im Audi A3 Facelift" — by MENTOR); players load only on click
- **Applications** — /en/company/ (function → emotion shift, product-integrated lighting demand) + /en/sales/ (MUNDA develops; MENTOR & AUNDE manufacture and distribute)
- **Company** — /en/company/ (founded 2019, name origin, AUNDE & MENTOR profiles, ISO 9001:2015, quotes by Rolf Königs and Wido Weyer — German quotes taken from the German site)
- **FAQ** — answers drawn exclusively from the published Technology pages
- **Careers** — /en/career/ (start-up spirit, Erkrath fully staffed — unsolicited applications welcome, Pristina plant vacancies via Personio, Kai Muxel)
- **Contact** — /en/contact/ (address, CEO, marketing, sales contacts); the form opens a pre-filled email to the real marketing contact — no backend, nothing stored

Hero identity *"MUNDA KOSOVA"* and the shortened tagline were requested as part of the redesign brief.

## Imagery credits

All photos are free-license stock (Unsplash License / Pexels License) and are placeholders — swap in real MUNDA product photography before production:

| File | Source |
|---|---|
| `hero-interior.jpg` | Unsplash — Luke Miller, "Modern car interior with ambient lighting" (Audi interior) |
| `door-panel-ambient.jpg` | Unsplash — Tim Bernhard (door panel, blue ambient light) |
| `interior-starry.jpg` | Unsplash — Isaac Mugwe, "A view of the dashboard of a car at night" (Audi) |
| `interior-seats.jpg` | Pexels — "Audi vehicle interior" (photo 1009871) |
| `interior-ambient.jpg` | Pexels — "Audi A4 Car Interior" (photo 20044649) |
| `video-*.jpg` | YouTube thumbnail frames of MUNDA's own videos |

All automotive imagery is **Audi** — no other car brands are shown.

## Features

- **Bilingual EN/DE** with live switcher, localStorage persistence and `#en`/`#de` hashes
- Sticky nav with scrollspy + full-screen mobile menu, scroll progress bar, back-to-top
- Preloader (first visit only), hero Ken-Burns zoom + parallax + cursor light, film-grain texture
- Interactive SVG technology diagram (5 hotspots + animated light pulse, localized)
- Privacy-friendly click-to-play video embeds (youtube-nocookie)
- Contact form with inline validation (localized) → mailto compose
- `prefers-reduced-motion` respected end-to-end; semantic HTML, ARIA labels, keyboard-accessible hotspots, skip-link

## Run locally

Open `index.html` in any modern browser — no build step, no dependencies. Fonts load from Google Fonts; the site falls back to system fonts offline.

> **Note:** the YouTube videos require a real origin. Opening the file directly (`file://`) makes the embeds fail with YouTube error 153 — serve the folder instead:

```
python -m http.server 8765
# then open http://127.0.0.1:8765
```

If an embed ever fails anyway, the card gracefully falls back to a direct "Watch on YouTube" link.

## Verification

- [x] HTML parses (balanced tags, unique IDs), JS passes `node --check`
- [x] i18n coverage: 194 HTML keys, all present in both EN and DE dictionaries (205 keys each)
- [x] Headless Chrome harness at 1440px and 390px: EN default → DE switch updates title, nav, hero, ticker, diagram captions; localStorage + hash persist; switch-back works; zero console errors
- [x] No horizontal overflow at 390px; benefits grid has zero overlaps in both languages; images lazy-loaded, sized, compressed (~1 MB total)
