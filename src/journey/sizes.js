/* Bottle sizes shown on the journey. `id` matches bottleSizes in data/site.js and the
 * `sizes` labels in translations. `h` / `r` scale the 3D bottle against the 700 ml one.
 * Kept apart from scene.js so the page can read it without loading three.js. */
export const SIZES = [
  { id: '200ml', n: '200', unit: 'ml', label: '200 mL', h: 0.62, r: 0.9 },
  { id: '500ml', n: '500', unit: 'ml', label: '500 mL', h: 0.84, r: 0.96 },
  { id: '700ml', n: '700', unit: 'ml', label: '700 mL', h: 1, r: 1 },
  { id: '1l', n: '1', unit: 'l', label: '1 Litre', h: 1.15, r: 1.05 },
]
