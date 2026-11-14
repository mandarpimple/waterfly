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
| Client names / logos in the scrolling strip | `src/data/site.js` → `clients` |
| Bottle sizes in the quote form | `src/data/site.js` → `bottleSizes` (+ label under `sizes` in translations) |
| Testimonials (currently **placeholders**) | `src/data/site.js` → `testimonials` |
| Gallery photos | `src/data/site.js` → `gallery` |
| Photo in the "How it works" circle | `src/components/HowItWorks.jsx` → `photo` |
| Form submission (WhatsApp now, email/backend later) | `src/lib/submitQuote.js` |
| Colours / fonts | `tailwind.config.js` (`sea` = brand blue) |

Page order: Hero → client strip → About → How it works → Why Waterfly → Gallery → Testimonials → Contact → Footer.
The bottles and water splashes are drawn in code (`ProductBottle.jsx`, `Splash.jsx`).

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

