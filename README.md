# Chibu Media — Tailwind-only website

A responsive single-page creative studio website for Chibu Media, Tanzania.

## Technology

- HTML5
- Tailwind CSS Play CDN
- Vanilla JavaScript
- Lucide icons
- Google Fonts: Poppins and Playfair Display

**There is no custom `styles.css` file and no hand-written CSS stylesheet.** Layout, colors, typography, spacing, responsive breakpoints, hover effects and visibility states are built with Tailwind utility classes. The Tailwind theme is configured at the top of `script.js` before the Tailwind CDN loads.

## Files

- `index.html` — complete page content and Tailwind utility classes.
- `script.js` — Tailwind theme, central business configuration, JavaScript-rendered header, mobile/dropdown navigation, portfolio filters and contact form behavior.

## Run locally

Open `index.html` in a modern browser. An internet connection is required for Tailwind CDN, Google Fonts, Lucide icons and the demonstration Unsplash photographs.

For a local server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Update business details

Edit the `CHIBU_CONFIG` object at the beginning of `script.js`:

- `contactEmail`
- `phoneDisplay`
- `phoneLink`
- `location`
- `slogan`
- `social` profile URLs

The contact details in the header, contact section and footer are updated from this object.

## Before publishing

1. Replace the placeholder phone number, email and social profile URLs.
2. Replace the demonstration photographs with Chibu Media-owned or licensed project images.
3. Publish approved Privacy Policy and Terms & Conditions text.
4. Connect the enquiry form to a secure form endpoint if enquiries should be submitted without opening the visitor's email application.

## Brand theme

- Red: `#E31B35`
- Near-black: `#101114`
- Ink: `#191A1F`
- Warm white: `#F7F6F4`
- Poppins: interface and body text
- Playfair Display: editorial headings
