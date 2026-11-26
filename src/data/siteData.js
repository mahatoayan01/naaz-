/**
 * ============================================================================
 * NAAZ BEAUTY PARLOUR — SINGLE SOURCE OF TRUTH (EDITABLE DATA FILE)
 * ============================================================================
 * How to edit this file:
 * 1. Salon Info & Hours: Update `salonInfo` and `openingHours` below.
 * 2. Prices & Durations: Replace `"Add price here"` or `"Add duration"` with
 *    your real INR prices (e.g. price: 800, priceLabel: "₹800") and timings.
 * 3. Photos: Every image lives locally in `public/images/`.
 *    - `sample: false` = Real photo downloaded from your Google Maps listing.
 *    - `sample: true`  = Sample photo (Pinterest/stock) — swap with your own
 *      photo in `public/images/` and change `sample: false` when ready.
 * 4. Owner Demo Login: Update `ownerAuth` before deploying live if needed.
 * ============================================================================
 */

export const salonInfo = {
  name: 'Naaz Beauty parlour',
  devanagariName: 'नाज ब्यूटी पार्लर',
  signboardName: 'Naaz Parlour',
  signboardMarathiName: 'नाझ पार्लर',
  ownerName: 'Mrs. Nazma Yakub',
  tagline: 'Ladies Beauty & Bridal Parlour in Dongri, Mumbai',
  subTagline: 'Warmly lit arched styling stations, skincare rituals, bridal glam & everyday grooming in a private ladies-only parlour.',
  audience: 'Ladies & Bridal Parlour',
  locationShort: 'Dongri, Umerkhadi · Sandhurst Road, Mumbai',
  addressLine1: 'Rehmat Bai Habib House, 1st Floor, Room No. 16',
  addressLine2: 'Navroji Hill Rd 2, Dongri, Umerkhadi, Mumbai, Maharashtra 400009',
  fullAddress: 'Rehmat Bai Habib House, 1st Floor, Room No. 16, Navroji Hill Rd 2, Dongri, Umerkhadi, Mumbai, Maharashtra 400009',
  plusCode: 'XR5P+WW Mumbai, Maharashtra',
  phoneDisplay: '092243 33261',
  phoneHref: 'tel:+919224333261',
  whatsappNumber: '919224333261',
  whatsappMessage: 'Hello Naaz Beauty parlour, I would like to enquire about an appointment.',
  // Placeholder: No email was listed on Google Maps — replace with your salon email.
  email: 'Add salon email here',
  // Note: Google Maps signboard & photos show @naaz_exclusive watermark. Update URL if needed.
  instagramHandle: '@naaz_exclusive',
  instagramUrl: 'https://www.instagram.com/naaz_exclusive/',
  // Placeholder: Add Facebook page URL if you have one, or leave empty to hide.
  facebookUrl: '',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Naaz%20Beauty%20parlour&query_place_id=ChIJZ7x94izP5zsRqbPxZV9xOzA',
  googleMapsEmbedUrl: 'https://maps.google.com/maps?q=Naaz%20Beauty%20parlour,%20Navroji%20Hill%20Rd%202,%20Dongri,%20Umerkhadi,%20Mumbai%20400009&t=&z=16&ie=UTF8&iwloc=&output=embed',
  rating: 4.4,
  reviewCount: 38,
  ratingBreakdown: [
    { stars: 5, count: 28 },
    { stars: 4, count: 4 },
    { stars: 3, count: 2 },
    { stars: 2, count: 0 },
    { stars: 1, count: 4 },
  ],
  paymentsAccepted: ['Debit cards', 'Google Pay', 'Cash at Parlour'],
  // Editable placeholder for salon story details missing from Google Maps
  yearsInBusinessPlaceholder: 'Add years in business',
};

export const openingHours = [
  { day: 'Monday', hours: 'Closed', isOpen: false },
  { day: 'Tuesday', hours: '12:00 PM – 8:00 PM', isOpen: true },
  { day: 'Wednesday', hours: '12:00 PM – 8:00 PM', isOpen: true },
  { day: 'Thursday', hours: '12:00 PM – 8:00 PM', isOpen: true },
  { day: 'Friday', hours: '12:00 PM – 8:00 PM', isOpen: true },
  { day: 'Saturday', hours: '12:00 PM – 8:00 PM', isOpen: true },
  { day: 'Sunday', hours: '12:00 PM – 8:00 PM', isOpen: true },
];

export const timeSlots = [
  '12:00 PM',
  '12:45 PM',
  '01:30 PM',
  '02:30 PM',
  '03:30 PM',
  '04:30 PM',
  '05:30 PM',
  '06:30 PM',
  '07:15 PM',
];

/**
 * Real Google Maps Photos (sample: false)
 * Downloaded directly from the Naaz Beauty parlour Google Maps listing.
 */
export const salonPhotos = [
  {
    id: 'maps-01',
    title: 'Arched Brass Mirrors & Styling Stations',
    caption: 'Warm LED-lit arched mirrors, black hydraulic chairs & marble-look floor',
    image: '/images/naaz-interior-mirrors-01.jpg',
    alt: 'Inside Naaz Beauty parlour showing tall brass-trimmed arched mirrors, warm lighting, and black styling chairs',
    source: 'Google Maps (By owner)',
    sample: false,
  },
  {
    id: 'maps-02',
    title: 'Styling Chairs & Counter',
    caption: 'Dedicated styling counter and cushioned chairs inside the Dongri studio',
    image: '/images/naaz-interior-chairs-02.jpg',
    alt: 'Styling chairs and counter with skincare trolleys inside Naaz Ladies Parlour Mumbai',
    source: 'Google Maps (By owner)',
    sample: false,
  },
  {
    id: 'maps-03',
    title: 'Hair Wash Station & Lounge Corner',
    caption: 'Reclining hair wash basin beside the royal-blue velvet waiting chairs',
    image: '/images/naaz-wash-station-03.jpg',
    alt: 'Reclining shampoo wash station and quilted royal blue waiting chairs at Naaz Beauty parlour',
    source: 'Google Maps (By owner)',
    sample: false,
  },
  {
    id: 'maps-04',
    title: 'Royal Blue Velvet Waiting Lounge',
    caption: 'Diamond-quilted sapphire velvet seating with slim brass legs',
    image: '/images/naaz-waiting-lounge-04.jpg',
    alt: 'Three royal blue quilted velvet chairs with brass legs facing the shampoo stations at Naaz Beauty parlour',
    source: 'Google Maps (By owner)',
    sample: false,
  },
  {
    id: 'maps-05',
    title: 'Naaz Parlour Signboard',
    caption: 'Rehmat Bai Habib House, 1st Floor, Room No. 16 — Mrs. Nazma Yakub',
    image: '/images/naaz-exterior-signboard-05.jpg',
    alt: 'Exterior signboard reading Naaz Parlour in English and Marathi with Mrs. Nazma Yakub and contact number',
    source: 'Google Maps',
    sample: false,
  },
];

/**
 * Only categories Naaz Beauty parlour actually offers based on its Google Maps
 * listing and customer reviews.
 */
export const serviceCategories = [
  'All',
  'Skin & Facials',
  'Bridal',
  'Hair',
  'Nails',
  'Waxing & Threading',
];

/**
 * Editable Services List
 * - Korean Rice Facial & Hydra Facial display "Starting from ₹2,000" based on
 *   real Google Maps review price hints (verify & adjust anytime).
 * - Other services use "Add price here" so no prices are fabricated.
 */
export const services = [
  {
    id: 'korean-rice-facial',
    name: 'Korean Rice Facial',
    category: 'Skin & Facials',
    popular: true,
    description: 'Brightening Korean rice facial ritual designed for glass-skin radiance and smooth texture.',
    duration: 'Add duration (e.g. 60 mins)',
    price: 2000,
    priceLabel: 'Starting from ₹2,000',
    priceNote: 'Based on Google Maps review hint (₹2,000–2,500) — edit anytime',
    image: '/images/naaz-korean-rice-facial-06.jpg',
    alt: 'Woman receiving a soothing Korean rice facial glow treatment with serum',
    sample: true,
    imageSource: 'Pinterest sample',
  },
  {
    id: 'hydra-facial',
    name: 'Hydra Facial',
    category: 'Skin & Facials',
    popular: true,
    description: 'Deep cleansing, gentle exfoliation, and hydrating serum infusion for refreshed, supple skin.',
    duration: 'Add duration (e.g. 60 mins)',
    price: 2000,
    priceLabel: 'Starting from ₹2,000',
    priceNote: 'Based on Google Maps review hint (₹2,000) — edit anytime',
    image: '/images/naaz-hydra-facial-07.jpg',
    alt: 'Hydra Facial aesthetic skincare treatment performed in a softly lit room',
    sample: true,
    imageSource: 'Pinterest sample',
  },
  {
    id: 'skin-repair-treatment',
    name: 'Skin Care & Repair Treatment',
    category: 'Skin & Facials',
    popular: false,
    description: 'Targeted restorative skin care and barrier-repair ritual tailored to your skin type.',
    duration: 'Add duration',
    price: null,
    priceLabel: 'Add price here',
    priceNote: '',
    image: '/images/naaz-korean-rice-facial-06.jpg',
    alt: 'Restorative skin care and repair facial treatment',
    sample: true,
    imageSource: 'Pinterest sample',
  },
  {
    id: 'acne-treatments',
    name: 'Acne Care Treatment',
    category: 'Skin & Facials',
    popular: false,
    description: 'Clarifying facial session focused on congested pores, calm skin balance, and hygienic care.',
    duration: 'Add duration',
    price: null,
    priceLabel: 'Add price here',
    priceNote: '',
    image: '/images/naaz-hydra-facial-07.jpg',
    alt: 'Clarifying acne skin care facial session',
    sample: true,
    imageSource: 'Pinterest sample',
  },
  {
    id: 'classic-facials',
    name: 'Classic Glow Facial',
    category: 'Skin & Facials',
    popular: false,
    description: 'Cleanse, steam, gentle extraction, massage, and mask tailored for everyday radiance.',
    duration: 'Add duration',
    price: null,
    priceLabel: 'Add price here',
    priceNote: '',
    image: '/images/naaz-korean-rice-facial-06.jpg',
    alt: 'Classic salon glow facial with steam and soothing massage',
    sample: true,
    imageSource: 'Pinterest sample',
  },
  {
    id: 'bridal-services',
    name: 'Bridal Makeup & Styling',
    category: 'Bridal',
    popular: true,
    description: 'Complete bridal beauty preparation, makeup, and jewellery/dupatta setting for your big day.',
    duration: 'Add duration',
    price: null,
    priceLabel: 'Add price here',
    priceNote: '',
    image: '/images/naaz-bridal-makeup-08.jpg',
    alt: 'Indian bridal makeup look with traditional jewellery and luminous finish',
    sample: true,
    imageSource: 'Pinterest sample',
  },
  {
    id: 'haircut-styling',
    name: 'Haircut & Finish',
    category: 'Hair',
    popular: true,
    description: 'Precision ladies haircut and finishing styled under our signature arched salon mirrors.',
    duration: 'Add duration',
    price: null,
    priceLabel: 'Add price here',
    priceNote: '',
    image: '/images/naaz-hair-styling-09.jpg',
    alt: 'Stylist finishing a glossy women haircut and blowout in front of a salon mirror',
    sample: true,
    imageSource: 'Pinterest sample',
  },
  {
    id: 'shampoo-conditioning',
    name: 'Shampoo & Conditioning',
    category: 'Hair',
    popular: false,
    description: 'Relaxing wash and nourishing conditioning at our reclining shampoo stations.',
    duration: 'Add duration',
    price: null,
    priceLabel: 'Add price here',
    priceNote: '',
    image: '/images/naaz-wash-station-03.jpg',
    alt: 'Reclining shampoo and conditioning wash station at Naaz Beauty parlour',
    sample: false,
    imageSource: 'Google Maps (Real salon photo)',
  },
  {
    id: 'hair-highlights',
    name: 'Hair Highlights & Colour',
    category: 'Hair',
    popular: false,
    description: 'Custom hair colour, root touch-ups, and dimensional highlights following a shade consultation.',
    duration: 'Add duration',
    price: null,
    priceLabel: 'Add price here',
    priceNote: '',
    image: '/images/naaz-hair-styling-09.jpg',
    alt: 'Glossy dimensional hair highlights and salon blowout',
    sample: true,
    imageSource: 'Pinterest sample',
  },
  {
    id: 'manicure',
    name: 'Manicure',
    category: 'Nails',
    popular: true,
    description: 'Nail shaping, gentle cuticle care, hand massage, and polish finish.',
    duration: 'Add duration',
    price: null,
    priceLabel: 'Add price here',
    priceNote: '',
    image: '/images/naaz-manicure-pedicure-10.jpg',
    alt: 'Minimalist manicure with clean neutral polish and gold nail care tools',
    sample: true,
    imageSource: 'Pinterest sample',
  },
  {
    id: 'pedicure',
    name: 'Pedicure',
    category: 'Nails',
    popular: false,
    description: 'Warm soak, exfoliation, heel smoothing, cuticle care, and polish.',
    duration: 'Add duration',
    price: null,
    priceLabel: 'Add price here',
    priceNote: '',
    image: '/images/naaz-manicure-pedicure-10.jpg',
    alt: 'Clean salon nail care and pedicure finish',
    sample: true,
    imageSource: 'Pinterest sample',
  },
  {
    id: 'eyebrow-shaping',
    name: 'Eyebrow Shaping',
    category: 'Waxing & Threading',
    popular: true,
    description: 'Clean, symmetrical eyebrow shaping tailored to frame your natural features.',
    duration: 'Add duration',
    price: null,
    priceLabel: 'Add price here',
    priceNote: '',
    image: '/images/naaz-threading-waxing-11.jpg',
    alt: 'Precision eyebrow threading and shaping at a beauty salon',
    sample: true,
    imageSource: 'Pinterest sample',
  },
  {
    id: 'hair-threading',
    name: 'Full Face & Upper Lip Threading',
    category: 'Waxing & Threading',
    popular: false,
    description: 'Gentle, hygienic facial hair threading using fresh thread for sensitive skin.',
    duration: 'Add duration',
    price: null,
    priceLabel: 'Add price here',
    priceNote: '',
    image: '/images/naaz-threading-waxing-11.jpg',
    alt: 'Hygienic facial hair threading session',
    sample: true,
    imageSource: 'Pinterest sample',
  },
  {
    id: 'body-waxing',
    name: 'Body Waxing',
    category: 'Waxing & Threading',
    popular: false,
    description: 'Smooth, hygienic waxing for arms, legs, underarms, or full body with post-wax soothing care.',
    duration: 'Add duration',
    price: null,
    priceLabel: 'Add price here',
    priceNote: '',
    image: '/images/naaz-threading-waxing-11.jpg',
    alt: 'Clean salon waxing and smooth skin grooming care',
    sample: true,
    imageSource: 'Pinterest sample',
  },
];

/**
 * Packages & Offers (Editable Placeholders)
 * Note: Google Maps did not list fixed package prices, so these are marked
 * with editable placeholders ready for you to fill in.
 */
export const packagesAndOffers = [
  {
    id: 'pkg-bridal',
    badge: 'Editable Placeholder',
    title: 'Bridal Signature Package',
    audience: 'Bride-to-Be',
    priceLabel: 'Add bridal package price',
    summary: 'Add your complete bridal makeup, hair styling, draping, and pre-bridal skin care inclusions here.',
    inclusions: [
      'Bridal makeup & hair styling (edit details)',
      'Pre-bridal facial & skin prep (edit details)',
      'Manicure, pedicure & waxing (edit details)',
    ],
    linkedServiceId: 'bridal-services',
  },
  {
    id: 'pkg-party',
    badge: 'Editable Placeholder',
    title: 'Party & Festive Glam',
    audience: 'Sangeet · Reception · Eid · Events',
    priceLabel: 'Add party package price',
    summary: 'Add your party makeup, blowout styling, and quick glow facial combo details here.',
    inclusions: [
      'Party makeup / soft glam look (edit details)',
      'Hairstyling or blowout (edit details)',
      'Eyebrow shaping & touch-up (edit details)',
    ],
    linkedServiceId: 'haircut-styling',
  },
  {
    id: 'pkg-family',
    badge: 'Ladies Parlour Note',
    title: 'Family & Groom-Side / Custom Booking',
    audience: 'Customizable in siteData.js',
    priceLabel: 'Add custom package price',
    summary: 'Naaz Beauty parlour is listed as a Ladies Parlour. Add family bridal-party or custom group offer details here if offered.',
    inclusions: [
      'Add group / family discounts here',
      'Add seasonal festival offers here',
      'Advance slot booking via WhatsApp or online',
    ],
    linkedServiceId: 'korean-rice-facial',
  },
];

/**
 * Meet the Team
 * - Proprietor Mrs. Nazma Yakub appears on the real salon signboard.
 * - Uses neutral salon interior visuals (no fake stock portraits of people).
 */
export const teamMembers = [
  {
    id: 'team-nazma',
    name: 'Mrs. Nazma Yakub',
    role: 'Proprietor & Lead Beauty Specialist',
    bio: 'Named proprietor on the Naaz Parlour signboard, guiding client consultations, bridal prep, and skin treatments in Dongri.',
    image: '/images/naaz-interior-mirrors-01.jpg',
    alt: 'Naaz Beauty parlour main styling mirrors led by Mrs. Nazma Yakub',
    sample: false,
    isPlaceholder: false,
  },
  {
    id: 'team-skin-hair',
    name: 'Add Stylist Name Here',
    role: 'Senior Skin & Hair Specialist',
    bio: 'Add stylist bio, years of experience, and specialties in src/data/siteData.js.',
    image: '/images/naaz-interior-chairs-02.jpg',
    alt: 'Styling station at Naaz Beauty parlour',
    sample: false,
    isPlaceholder: true,
  },
  {
    id: 'team-bridal-nails',
    name: 'Add Artist Name Here',
    role: 'Bridal, Manicure & Threading Artist',
    bio: 'Add artist bio, certifications, and bridal portfolio notes in src/data/siteData.js.',
    image: '/images/naaz-waiting-lounge-04.jpg',
    alt: 'Royal blue velvet lounge area at Naaz Beauty parlour',
    sample: false,
    isPlaceholder: true,
  },
];

/**
 * Real Verbatim Customer Reviews from Google Maps (4.4★ · 38 reviews)
 * Reviewer names, ratings, relative timestamps, and text match Google Maps verbatim.
 */
export const customerReviews = [
  {
    id: 'rev-1',
    author: 'Yasmin Sayyed',
    rating: 5,
    date: '3 months ago',
    services: 'Korean Rice Facial',
    priceHint: '₹2,000–2,500',
    text: 'I have done Korean rice facial. I got best result and staff and services excellent.',
  },
  {
    id: 'rev-2',
    author: 'Mehvish Fatima',
    rating: 5,
    date: 'a year ago',
    services: 'Hair threading, Waxing, Facials',
    priceHint: '',
    text: 'Recently visited Naaz parlour i must say it was an amazing experience. They give the best service plus hygiene and cleanliness was top-notch✨ The prices were so reasonable nd the quality of products used was so amzing',
  },
  {
    id: 'rev-3',
    author: 'Masira Shaikh',
    rating: 5,
    date: 'a year ago',
    services: 'Bridal services',
    priceHint: '',
    text: 'I felt good coming to your parlor.. the service was good and the staff was also very friendly..Your service charges are also very reasonable...I would like to come again 💫😊',
  },
  {
    id: 'rev-4',
    author: 'zainab arsiwala',
    rating: 5,
    date: 'a year ago',
    services: 'Personal beauty treatment',
    priceHint: '',
    text: 'Very good professional,warm smiling staff ,very good experience n d end results of all services very good. Recommended place for ur personal beauty treatment',
  },
  {
    id: 'rev-5',
    author: 'Ammar Jawadwala',
    rating: 5,
    date: 'a year ago',
    services: 'Shampoo & conditioning',
    priceHint: '',
    text: 'Very professional staff and rightly equipped with all the latest products giving best results. Would highly recommend',
  },
  {
    id: 'rev-6',
    author: 'Tanushree Sachin Dangale',
    rating: 5,
    date: 'a year ago',
    services: 'Skin care & repair treatment',
    priceHint: '',
    text: 'Experience is amazing.. All products are very useful and effective. Thank u नाझ.. Loads of Love 💕 frm Nashik',
  },
  {
    id: 'rev-7',
    author: 'Sakina Challawala',
    rating: 5,
    date: 'a year ago',
    services: 'Shampoo & conditioning, Hair threading, Acne treatments, Haircut',
    priceHint: '',
    text: 'Very hygienic and well trained staff',
  },
  {
    id: 'rev-8',
    author: 'Moiz Say',
    rating: 5,
    date: 'a year ago',
    services: '',
    priceHint: '',
    text: 'Amazing services and very cordial staff, highly recommend',
  },
  {
    id: 'rev-9',
    author: 'SheFooodie',
    rating: 5,
    date: '5 years ago',
    services: 'Local Guide',
    priceHint: '',
    text: 'Amazon service at very affordable rates. The staff and the owner are very courteous ❤️',
  },
];

/**
 * Instagram Feed Preview (@naaz_exclusive watermark found on signboard & owner photos)
 * Mix of real salon photos (sample: false) and service sample frames (sample: true).
 */
export const instagramPosts = [
  {
    id: 'ig-1',
    image: '/images/naaz-interior-mirrors-01.jpg',
    caption: 'Arched mirrors & warm studio glow at Sandhurst Road / Dongri.',
    tag: 'Inside the Parlour',
    sample: false,
  },
  {
    id: 'ig-2',
    image: '/images/naaz-korean-rice-facial-06.jpg',
    caption: 'Korean Rice Facial sessions for bright, hydrated skin.',
    tag: 'Skin Care',
    sample: true,
  },
  {
    id: 'ig-3',
    image: '/images/naaz-waiting-lounge-04.jpg',
    caption: 'Our signature royal blue velvet waiting lounge & wash bay.',
    tag: 'Lounge',
    sample: false,
  },
  {
    id: 'ig-4',
    image: '/images/naaz-bridal-makeup-08.jpg',
    caption: 'Bridal beauty & traditional occasion styling — enquire in advance.',
    tag: 'Bridal',
    sample: true,
  },
];

export const faqs = [
  {
    question: 'Where exactly is Naaz Beauty parlour located?',
    answer: 'We are at Rehmat Bai Habib House, 1st Floor, Room No. 16, Navroji Hill Rd 2, Dongri, Umerkhadi (near Sandhurst Road), Mumbai 400009. Plus Code: XR5P+WW Mumbai.',
  },
  {
    question: 'What are your opening days and timings?',
    answer: 'We are open Tuesday to Sunday from 12:00 PM to 8:00 PM. The parlour is closed on Mondays.',
  },
  {
    question: 'Is Naaz Beauty parlour exclusively for women?',
    answer: 'Yes, our salon stickers and services are tailored as a ladies-only beauty and bridal parlour.',
  },
  {
    question: 'Which payment methods do you accept?',
    answer: 'As listed on Google Maps, we accept Google Pay (UPI) and Debit Cards, as well as cash at the parlour. Online checkout on this demo website is simulated only.',
  },
  {
    question: 'Do I need a prior appointment, or are walk-ins welcome?',
    answer: 'Walk-ins are welcome, and booking a slot in advance via WhatsApp, phone (092243 33261), or this website helps avoid waiting during busy hours.',
  },
];

/**
 * Demo Owner Login Credentials (for the static front-end Owner Dashboard)
 */
export const ownerAuth = {
  username: 'naaz.owner',
  password: 'naaz2026',
  displayName: 'Mrs. Nazma Yakub',
};

/**
 * Sample Demo Bookings & Payment History for Owner Dashboard
 * Stored & updated in localStorage on the client side.
 */
export const sampleBookings = [
  {
    id: 'NB-1041',
    customerName: 'Ayesha Kazi',
    customerPhone: '98204 11234',
    serviceNames: ['Korean Rice Facial', 'Eyebrow Shaping'],
    date: new Date().toISOString().split('T')[0],
    timeSlot: '01:30 PM',
    stylist: 'Mrs. Nazma Yakub',
    status: 'Confirmed',
    amount: 2000,
    amountLabel: '₹2,000 (+ Add-ons confirmed at salon)',
    paymentMethod: 'Google Pay (Demo)',
    paymentStatus: 'Demo Paid',
    notes: 'Sensitive skin, prefer gentle steam.',
    createdAt: new Date(Date.now() - 3600 * 1000 * 4).toISOString(),
  },
  {
    id: 'NB-1042',
    customerName: 'Fatima Merchant',
    customerPhone: '98192 55410',
    serviceNames: ['Hydra Facial'],
    date: new Date().toISOString().split('T')[0],
    timeSlot: '04:30 PM',
    stylist: 'Any Available Specialist',
    status: 'Pending',
    amount: 2000,
    amountLabel: '₹2,000',
    paymentMethod: 'Debit Card (Demo)',
    paymentStatus: 'Demo Paid',
    notes: 'First visit from Dongri.',
    createdAt: new Date(Date.now() - 3600 * 1000 * 2).toISOString(),
  },
  {
    id: 'NB-1043',
    customerName: 'Sana Patrawala',
    customerPhone: '97690 88219',
    serviceNames: ['Bridal Makeup & Styling', 'Manicure'],
    date: '2026-11-28',
    timeSlot: '02:30 PM',
    stylist: 'Mrs. Nazma Yakub',
    status: 'Confirmed',
    amount: 0,
    amountLabel: 'Confirmed at salon',
    paymentMethod: 'Pay at Parlour',
    paymentStatus: 'Pay at Parlour',
    notes: 'Nikah bridal trial consultation.',
    createdAt: new Date(Date.now() - 86400 * 1000 * 1).toISOString(),
  },
  {
    id: 'NB-1039',
    customerName: 'Rukhsar Shaikh',
    customerPhone: '98211 73045',
    serviceNames: ['Korean Rice Facial'],
    date: '2026-11-24',
    timeSlot: '03:30 PM',
    stylist: 'Mrs. Nazma Yakub',
    status: 'Completed',
    amount: 2000,
    amountLabel: '₹2,000',
    paymentMethod: 'Google Pay (Demo)',
    paymentStatus: 'Demo Paid',
    notes: '',
    createdAt: new Date(Date.now() - 86400 * 1000 * 2).toISOString(),
  },
  {
    id: 'NB-1038',
    customerName: 'Zoya Qureshi',
    customerPhone: '99205 64312',
    serviceNames: ['Haircut & Finish', 'Body Waxing'],
    date: '2026-11-22',
    timeSlot: '05:30 PM',
    stylist: 'Any Available Specialist',
    status: 'Cancelled',
    amount: 0,
    amountLabel: 'Confirmed at salon',
    paymentMethod: 'Pay at Parlour',
    paymentStatus: 'Cancelled',
    notes: 'Rescheduling for next week.',
    createdAt: new Date(Date.now() - 86400 * 1000 * 4).toISOString(),
  },
];
