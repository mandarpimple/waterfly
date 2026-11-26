# Waterfly: landing website

React + Vite + Tailwind CSS single-page site.

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production build into /dist (upload this folder to any static host)
```

## Where to edit things

| What | File |
| --- | --- |
| All text (English / Gujarati / Hindi) | `src/i18n/translations.js` |
| Phone, WhatsApp, Instagram | `src/data/site.js` → `site` |
| Client names (+ the photo shown when hovering a name) | `src/data/site.js` → `clients` |
| Quick-try names in the label studio | `src/data/site.js` → `sampleBrands` |
| Bottle sizes in the quote form | `src/data/site.js` → `bottleSizes` (+ label under `sizes` in translations) |
| Sizes the 3D bottle morphs through | `src/journey/sizes.js` |
| Testimonials (currently **placeholders**) | `src/data/site.js` → `testimonials` |
| Gallery photos | `src/data/site.js` → `gallery` |
| Form submission (WhatsApp now, email/backend later) | `src/lib/submitQuote.js` |
| 3D bottle: shape, sticker artwork, motion per chapter | `src/journey/scene.js` |
| Chapter layouts | `src/journey/Chapters.jsx` + `src/index.css` |
| Colours / fonts | `src/index.css` (`:root` tokens; font is Manrope, loaded in `index.html`) |

Page order (one scroll journey; a 3D bottle travels through it): Hero → Pure water → Label studio (type your name) → Sizes → Three steps → In the wild (photos) → Clients → Kind words → Quote → Footer.
The bottle is drawn with three.js, loaded after first paint. Each chapter has an empty `.slot` box in its grid and the bottle flies into it. Without WebGL, real bottle photos show in the slots instead.

## Images to add in `/public`

- `logo.png`: the Waterfly circular badge (used in navbar, footer, bottle labels, favicon)
- `og-image.jpg`: 1200×630 preview image shown when the link is shared on WhatsApp/Instagram
- `gallery/01.jpg …`: your bottle photos; then replace the `gallery` array in `src/data/site.js`, e.g.

```js
export const gallery = [
  { src: '/gallery/01.jpg', full: '/gallery/01.jpg', alt: 'Custom bottles at Acao', width: 600, height: 800 },
  // ...
]
```

- `clients/*.png`: client logos; set `logo: '/clients/acao.png'` on each client.

