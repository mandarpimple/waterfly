# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Owners and managers of cafes, restaurants, shops, pharmacies, offices, universities and event organisers in Vadodara, Anand and Vasad (Gujarat). They want drinking water on their tables and counters that carries their own brand, and they mostly browse and order from a phone, over WhatsApp.

## Product Purpose
Waterfly supplies premium packaged drinking water in bottles labelled with the customer's brand. The site exists to make a business owner picture their own bottle and start a quote on WhatsApp. Success = quote requests (WhatsApp chats / quote form submissions).

## Positioning
Not a water brand: a branding surface. The bottle is the customer's identity on every table ("Your brand on every bottle"). Local, hands-on: Waterfly designs the label for you from your logo.

## Operating Context
- Ordering flow: share size + quantity → send logo and business name → Waterfly designs, labels and delivers.
- Sizes offered: 200 ml, 500 ml, 700 ml, 1 litre (plus "other / not sure").
- Delivery area: Vadodara, Anand, Vasad.
- Contact (confirmed by the user 2026-11-27, matches the printed labels): phone/WhatsApp 9376843845, Instagram @waterfly_sj. The old site values (+91 63591 23765, @waterfly_sk) are wrong and must be replaced. Quote form opens WhatsApp with a prefilled message (`src/lib/submitQuote.js`).
- The real bottle: clear PET bullet shape (long straight body, long dome shoulder, short neck, ribbed white cap, petaloid foot). Labels are tall front stickers (clear with printed ink, or opaque white/colour), brand often vertical, with "Specially packed for", "Premium Drinking Water by MKT: Waterfly", net qty, Waterfly badge, "For customization: 9376843845", "@WATERFLY_SJ", "Crush the bottle after use".

## Capabilities and Constraints
- React 18 + Vite + Tailwind single-page site, static hosting.
- Trilingual: English, Gujarati, Hindi (`src/i18n/translations.js`); every UI string must exist in all three.
- Physical address is still a placeholder (`[Waterfly address]`).

## Brand Commitments
- Name: Waterfly. Tagline: "Where Purity Takes Flight".
- Circular Waterfly badge logo (`public/logo.png`), "Packed by Waterfly" on every label.
- Brand blue #1677C2 stays (user confirmed, 2026-11-27). Everything else in the visual world may be replaced.

## Evidence on Hand
- 17 real photos of client bottles in use (`public/gallery/`), with alt text in `src/data/site.js`.
- Client names (14 listed) and the claim "Trusted by 80+ businesses". Client logo files not yet supplied.
- Testimonials are PLACEHOLDERS ("Placeholder Name"); the user chose to keep them visible until real quotes arrive. Never present them as real or invent new ones.
- No pricing, certifications or lab data on hand; do not invent them.

## Product Principles
1. Show the customer their own bottle; the product is their brand, not ours.
2. Every path ends in a WhatsApp conversation in one tap.
3. Real bottles, real clients: proof is photographic, never invented.
4. Works first on a mid-range phone, in three languages.
