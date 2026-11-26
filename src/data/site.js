/* ------------------------------------------------------------------
 * Business details and content arrays.
 * Edit this file to change contact info, client logos, gallery photos
 * and testimonials. All UI text lives in src/i18n/translations.js.
 * ------------------------------------------------------------------ */

export const site = {
  // Put your logo at /public/logo.png (the circular navy badge).
  logo: '/logo.png',

  whatsappNumber: '919376843845',
  whatsappMessage: "Hi Waterfly, I'd like a quote for custom bottles.",
  phoneDisplay: '+91 93768 43845',
  phoneHref: 'tel:+919376843845',
  instagramHandle: '@waterfly_sj',
  instagramUrl: 'https://instagram.com/waterfly_sj',
}

export const waLink = (message = site.whatsappMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`

/* Bottle sizes offered in the contact form dropdown.
 * Add or remove entries freely; add a matching label under `sizes` in translations.js. */
export const bottleSizes = [
  { id: '200ml', value: '200ml' },
  { id: '500ml', value: '500ml' },
  { id: '700ml', value: '700ml' },
  { id: '1l', value: '1 Litre' },
  { id: 'other', value: 'Other / not sure' },
]

/* Client strip (scrolls under the hero).
 * Set `logo` to an image path (e.g. '/clients/acao.png') to show a real logo;
 * while `logo` is null the name is shown as text. */
export const clients = [
  { name: 'Acao Artisanal Chocolates', logo: null, photo: '01.jpg' },
  { name: 'Farmacia Healthcare', logo: null, photo: '05.jpg' },
  { name: 'Patel Sev-Usad', logo: null, photo: '07.jpg' },
  { name: 'The Desi Chinese', logo: null, photo: '02.jpg' },
  { name: "God's Plan Brew & Bistro", logo: null, photo: '06.jpg' },
  { name: 'Make A Break', logo: null, photo: '04.jpg' },
  { name: 'Wakefit', logo: null, photo: '09.jpg' },
  { name: 'CafeIN', logo: null, photo: '10.jpg' },
  { name: 'Reva', logo: null, photo: '11.jpg' },
  { name: 'Suma', logo: null, photo: '14.jpg' },
  { name: 'Times Cafe', logo: null, photo: '15.jpg' },
  { name: 'Legacy', logo: null, photo: '08.jpg' },
  { name: 'GSFC University', logo: null, photo: '16.jpg' },
  { name: 'Hariom Dalbati', logo: null, photo: '17.jpg' },
]

/* Quick-try names in the label studio (real clients). */
export const sampleBrands = ['Acao', 'Reva', 'Times Cafe', 'Suma']

/* PLACEHOLDER TESTIMONIALS: replace with real customer quotes before launch. */
export const testimonials = [
  {
    name: 'Placeholder Name',
    business: 'Cafe Owner, Vadodara',
    quote: {
      en: 'Our guests notice the bottles before the menu. It feels like a small detail, but it makes the whole table look considered.',
      gu: 'અમારા મહેમાનો મેનુ પહેલાં બોટલ જુએ છે. નાની વાત લાગે, પણ આખું ટેબલ વધુ સુંદર લાગે છે.',
      hi: 'हमारे मेहमान मेनू से पहले बोतल देखते हैं। छोटी-सी बात लगती है, पर पूरी टेबल ज़्यादा सलीकेदार दिखती है।',
    },
  },
  {
    name: 'Placeholder Name',
    business: 'Pharmacy, Anand',
    quote: {
      en: 'Reliable delivery every time, and the labels look sharp. Customers often ask where we got them made.',
      gu: 'દર વખતે ભરોસાપાત્ર ડિલિવરી, અને લેબલ ખૂબ સરસ લાગે છે. ગ્રાહકો ઘણી વાર પૂછે છે કે આ ક્યાંથી બનાવડાવી.',
      hi: 'हर बार भरोसेमंद डिलीवरी, और लेबल बेहद अच्छे दिखते हैं। ग्राहक अक्सर पूछते हैं कि ये कहाँ से बनवाईं।',
    },
  },
  {
    name: 'Placeholder Name',
    business: 'Event Planner, Vasad',
    quote: {
      en: 'We ordered custom bottles for a corporate event at short notice. Simple process, beautiful result.',
      gu: 'અમે ટૂંકા સમયમાં કોર્પોરેટ ઇવેન્ટ માટે કસ્ટમ બોટલ મંગાવી. સરળ પ્રક્રિયા, સુંદર પરિણામ.',
      hi: 'हमने कम समय में एक कॉर्पोरेट इवेंट के लिए कस्टम बोतलें मँगवाईं। आसान प्रक्रिया, शानदार नतीजा।',
    },
  },
]

/* Gallery images (files live in /public/gallery/).
 * To add a photo: drop it into /public/gallery/ and add a line below.
 * `alt` describes the photo for screen readers and Google.
 * `width`/`height` are the real pixel size (prevents layout jumps while loading). */
/* `name` is the short caption shown on the photo. */
export const gallery = [
  { file: '01.jpg', name: 'Acao', width: 720, height: 1280, alt: 'Custom Waterfly bottle for Acao Artisanal Chocolates, held up inside the Acao store' },
  { file: '02.jpg', name: 'The Desi Chinese', width: 900, height: 1600, alt: 'Two custom-labelled bottles for The Desi Chinese on a restaurant table at night' },
  { file: '12.jpg', name: 'Reva', width: 960, height: 1280, alt: 'Three sizes of Reva branded bottles on a counter' },
  { file: '05.jpg', name: 'Farmacia', width: 720, height: 1280, alt: 'Farmacia Healthcare custom bottle held in front of the pharmacy' },
  { file: '06.jpg', name: "God's Plan", width: 720, height: 1280, alt: "God's Plan Brew & Bistro custom-labelled bottle inside the cafe" },
  { file: '14.jpg', name: 'Suma', width: 960, height: 1280, alt: 'Suma branded bottle with a minimal grey label beside a plant' },
  { file: '03.jpg', name: 'Coffee bar', width: 720, height: 1280, alt: 'Waterfly bottle with a printed bull logo at a specialty coffee bar' },
  { file: '07.jpg', name: 'Patel Sev-Usad', width: 720, height: 1280, alt: 'Patel Sev-Usad branded water bottle outside the shop' },
  { file: '09.jpg', name: 'Wakefit', width: 720, height: 1280, alt: '200 ml Waterfly bottle with a Wakefit label' },
  { file: '15.jpg', name: 'Times Cafe', width: 720, height: 1280, alt: 'Custom bottle held in front of the Times Cafe sign' },
  { file: '04.jpg', name: 'Make A Break', width: 720, height: 1280, alt: 'Make A Break 2.0 branded water bottle on a table' },
  { file: '13.jpg', name: 'Reva', width: 899, height: 1599, alt: '1 litre Reva branded bottle on a wooden table' },
  { file: '08.jpg', name: 'Legacy', width: 720, height: 1280, alt: 'Clear bottle with a gold Legacy label held in hand' },
  { file: '10.jpg', name: 'CafeIN', width: 720, height: 1280, alt: 'CafeIN Akshar Chowk custom-labelled water bottle' },
  { file: '17.jpg', name: 'Hariom Dalbati', width: 960, height: 1280, alt: 'Hariom Dalbati Vasad Wala custom-labelled bottle with branch details' },
  { file: '11.jpg', name: 'Reva', width: 1200, height: 1600, alt: 'Reva branded water bottle held up indoors' },
  { file: '16.jpg', name: 'GSFC University', width: 720, height: 1280, alt: 'Waterfly bottle at GSFC University School of Technology' },
].map((img) => ({
  ...img,
  src: `/gallery/${img.file}`,
  full: `/gallery/${img.file}`,
}))
