# THERAIDHANS — Luxury Mandala Art by Shreyy

A refined, editorial luxury art gallery website for **THERAIDHANS**, showcasing the mandala art and artistic journey of **Shreyy**.

## Tech Stack
- **HTML5** (Semantic, accessible markup)
- **CSS3** (Custom properties, CSS Grid, Flexbox, responsive breakpoints)
- **Vanilla JavaScript** (No frameworks; IntersectionObserver scroll reveal, FAQ accordion, category filtering, lightbox)
- **Google Fonts** (`Bodoni Moda`, `Cormorant Garamond`, `DM Sans`)

## Project Structure
```text
THERAIDHANS
├── index.html
├── README.md
├── pages/
│   ├── about.html
│   ├── artist.html
│   ├── bespoke.html
│   ├── collection.html
│   ├── journal.html
│   ├── philosophy.html
│   ├── process.html
│   ├── faq.html
│   └── order.html
├── css/
│   ├── style.css
│   ├── pages.css
│   └── responsive.css
├── js/
│   ├── main.js
│   └── gallery.js
└── assets/
    ├── logo/
    ├── artwork/
    ├── artist/
    ├── backgrounds/
    └── icons/
```

## Colour Palette
- **Deep Royal Black:** `#0B0909`
- **Obsidian Black:** `#151211`
- **Antique Gold:** `#C6A15B`
- **Champagne Gold:** `#D8C49A`
- **Warm Ivory:** `#F3EBDD`
- **Muted Bronze:** `#806A45`

## Typography
- **Bodoni Moda:** Main headings, THERAIDHANS branding, luxury titles
- **Cormorant Garamond:** Artistic titles, poetic statements, emotional storytelling
- **DM Sans:** Navigation, buttons, descriptions, forms, FAQ text

## Setup & Adding Artwork
1. Open `index.html` directly in any modern web browser.
2. Replace the placeholder SVG files in `assets/artwork/` (`artwork-01.svg` through `artwork-12.svg`) with the artist's real mandala artwork images (`.jpg`, `.png`, or `.webp`) and update the corresponding `src` paths in `pages/collection.html`.
3. Connect the enquiry form in `pages/order.html` to your preferred form endpoint or email service when ready.
