import { waLink } from '../data/site'

/* ------------------------------------------------------------------
 * Handles the contact form submission.
 *
 * Today: builds a WhatsApp message with the form data and opens it.
 *
 * To connect email or a backend later, replace the body of this
 * function, e.g.:
 *
 *   const res = await fetch('https://your-api.example.com/quote', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify(data),
 *   })
 *   if (!res.ok) throw new Error('Request failed')
 *
 * (Services like Formspree, EmailJS or a Google Apps Script also work.)
 * The form shows its success state once this promise resolves, and an
 * error if it throws.
 * ------------------------------------------------------------------ */
export async function submitQuote(data) {
  const lines = [
    "Hi Waterfly, I'd like a quote for custom bottles.",
    '',
    `Name: ${data.name}`,
    `Business: ${data.business}`,
    `Phone: ${data.phone}`,
    `Bottle size: ${data.size}`,
    `Quantity: ${data.quantity}`,
  ]
  if (data.message.trim()) lines.push(`Message: ${data.message.trim()}`)

  console.info('[Waterfly] Quote request', data)
  window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
}
