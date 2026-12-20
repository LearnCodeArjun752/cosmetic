export const IMAGES = {
  heroCampaign:
    'https://lh3.googleusercontent.com/aida/ALJJyrDIj1jq8vCB8LM2tPfM4kCmw12gYzyoLQM5KrJiVeusUE8t4laqLxGvjyi36WyGtGjGhZOZ6-7RG6XJ7dqbthGFeK0dNp-lHqpgzTqDFE4QCwCNrK_PrU8hB0b-UkRc1hYecCo14q9vz_tWmr9LlqFBzUwSZzW0HaWAduqPmKG6GZP9tMDAO-tzEq7NeOg1edIo1e8tix5Vt8klgW08eUkjir6oPjmk2HxQzTuTkWKNYymwJan2FAps',
  catSkincare:
    'https://lh3.googleusercontent.com/aida/ALJJyrAchHOoTU9PohfLKSGOY1fP0KrXZGdgPiUrsBhUS8ofoyeIU2dZWohewQecDIPJB978_ABl1KEPcvOs1gE8MKzLypyhOl9-J0icogXLYSlqgsKdVE0Xw0obO4JSIDJi6D2fx7R1CanP4db75vuDImpFrlnlg1DTlwjMtuFeJ0tF_4RrZyg-Ua8erg1KyWd5yAae91Hn0VvfPNqJ6PT60t1UG3DFZqT5RQQbzIJodPWJYrydfblQEQ',
  catMakeup:
    'https://lh3.googleusercontent.com/aida/ALJJyrD_uY-tiCHbDUXGmZMeNqynNWl_uyQL0WKf6nd4MyWISe3-a4Sulekwjm9Y7BDeiOs_6EWYnCO-zKufIjzlfsDu2MTaIde21IpNVbIkDxytzXe4MhIt7OHtBNbEVLeB2Id52CC1FRL3Rk6nmL1kUnC5XFv74z4BFC3Nlnf8Lrsj3rNVZQbBBZlVoDAkhX3obxmX4kw5c5kzaBaOvsS7YzSfIRGI1DKpAfBHXuJeF_WrpAS8iJQ',
  prodSerum:
    'https://lh3.googleusercontent.com/aida/ALJJyrC-R6SXLzFyQiMIhsMOsvNkTRteO-0qJ2kPqSK0FVQzseBf4T1nTsMPwFlQuHjvcoCTpFIKyXDfZeohYpigspqOzRqU9v2S6Z5nWXqZZNpvivAmB6cNU0zad_sDKeld31f6rn5qUEcyRw3hNZovG46xIFRkxDqhh6Ys05XSh_qvkxYqixyXsCucBfJMY9UQZzRRMQEvCpA_6-9FuNwCpEtn_-9JYzWil8M9lXZ4xPkDinyUhVE',
  prodLipstick:
    'https://lh3.googleusercontent.com/aida/ALJJyrCO4WFY9mIMSFzXnP2C5fsKTkUjYIB40Lh1Nl-XarP3PUPpSo2fuiGpT_8jneP7eCcz2eGfE0cmc7vPrE-MkahKO-heJBAHV3gxjxTflv0uToVS_W2XMB26BgqDQrmmk5H0H-WTBBp7S1gPCs11M_7EATYmFSicVQ16lwTxTiQOi_XbXncBRNXyUV5ank0HJXq0gwyUU_gMLertWV2VSEo5j_WuQrhxJDHWWBdRopLP55grcUnsp-uI',
  prodBlush:
    'https://lh3.googleusercontent.com/aida/ALJJyrBJkIaHbaJMfcgl5zrYStcldyU98ylmcbabBjfohh1mW13St3eBXVEuqoBd3s2lMCnIrHap7HzebB0ZPdsOvZ_6WbjaOWdtYJeWUWfek2gTdu2rl40GRbYOJrjX-QHRU2-iXnf-FP4LVHR70Ef3_U5ENdvLwQ2govvFe0J8WGBh5A8mItOItZ87xlf4mzlqY_ZT3Qh9-cNLCNNem2smiLS3f-Utv6j1SyluaXWWUXhxUnsoZ9E',
  prodPalette:
    'https://lh3.googleusercontent.com/aida/ALJJyrCAQfdKsMHosmnD1_BKOrg9wKjr0OZ_0ToX42tWG2wkCoKvbx25Pz08AKGgTrXN_77lQLfdC_SJIkRjedVc65qqslkKmrycD1-AM5GkIy1NpBaQ8rZ0e_eQpSnzvfOqCmYj3ZaN1iWVUPuO1YiN3Xkli_eIg_Fbi-qcqEX4_hqj4FPC2R3Es2qwj0x09DKi8iLiURj8_Dl0F9ebwx5bKx9SH9MZkDJmvF67o4-gmTnCBEOw683uNA',
  aboutAtelier:
    'https://lh3.googleusercontent.com/aida/ALJJyrAmVHTrnJY326WzQ5vpGxgQ-wxR-qk8vpQ0_SpyBnPSeAn1OLUwMGd1PiEh9zlxSHyPwHZ6LTQOPkmJTTODKZ8ghzTJqbnK7zYqPXZ_pY5hMcmeUwBTW_sdyMEheyXlgJqPa5XBpODO0s-a7jACSfsF7g04Bf8F3_V41wll9SzjLGOQE8UsXMR9IiznGSQROrOKXKNH6VTfBQ32SYS2pYHPniI7JypvChOyAaCLedrRUT1BVagNkvk4',
} as const;

export type ProductTag = 'bestseller' | 'trending';

export interface ProductVariant {
  id: string;
  label: string;
  shortLabel: string;
  price: number;
  originalPrice?: number;
}

export interface ProductReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  quote: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  fullName: string;
  subtitle: string;
  pdpSubtitle: string;
  description: string;
  category: 'Skincare' | 'Makeup';
  filterGroup: ProductTag;
  badge: string;
  discountLabel?: string;
  rating: number;
  reviewCount: number;
  ratingBreakdown: { stars: number; percent: number }[];
  price: number;
  originalPrice?: number;
  image: string;
  gallery: GalleryImage[];
  variants: ProductVariant[];
  clinicalResults: string;
  keyActives: string;
  howToApply: string;
  reviews: ProductReview[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'prod-saffron-elixir',
    slug: 'saffron-glow-elixir',
    sku: 'ZRY-SKN-014',
    name: 'Saffron Glow Elixir',
    fullName: 'Kashmiri Saffron Glow Elixir',
    subtitle: 'Kumkumadi & Vitamin C • 30 ml',
    pdpSubtitle: 'Illuminating Kumkumadi & 10% Ethyl Ascorbic Acid Facial Serum',
    description:
      'A weightless, fast-absorbing radiance serum infused with Pampore Kashmiri saffron stigmas, cold-pressed rosehip, and stabilized Vitamin C. Visibly brightens hyperpigmentation and leaves a lit-from-within rose-gold sheen without heaviness.',
    category: 'Skincare',
    filterGroup: 'bestseller',
    badge: 'Bestseller',
    discountLabel: '15% Off',
    rating: 4.9,
    reviewCount: 428,
    ratingBreakdown: [
      { stars: 5, percent: 89 },
      { stars: 4, percent: 8 },
      { stars: 3, percent: 3 },
    ],
    price: 3230,
    originalPrice: 3800,
    image: IMAGES.prodSerum,
    gallery: [
      { src: IMAGES.prodSerum, alt: 'Elixir front bottle view' },
      { src: IMAGES.catSkincare, alt: 'Elixir ritual flatlay' },
      { src: IMAGES.aboutAtelier, alt: 'Kashmiri saffron botanical origin' },
    ],
    variants: [
      { id: '30ml', label: '30 ml — Full Size', shortLabel: '30 ml • Full Size', price: 3230, originalPrice: 3800 },
      { id: '15ml', label: '15 ml — Travel', shortLabel: '15 ml • Travel', price: 1890, originalPrice: 2200 },
      { id: '50ml', label: '50 ml — Atelier', shortLabel: '50 ml • Atelier', price: 4650, originalPrice: 5450 },
    ],
    clinicalResults:
      '94% of Indian panelists showed visibly brighter, more even-toned skin within 21 days. Non-comedogenic and weightless under foundation in humid weather.',
    keyActives:
      'Pampore Kashmiri Saffron (2%), 10% Ethyl Ascorbic Acid, Kannauj Rose Hydrosol, Squalane, and Niacinamide (4%). Zero parabens, silicones, or synthetic fragrance.',
    howToApply:
      'Warm 3–4 drops between fingertips and press gently onto damp skin morning and evening before moisturizer or sunscreen.',
    reviews: [
      {
        id: 'rev-1',
        author: 'Meera Kapoor',
        location: 'Mumbai',
        rating: 5,
        quote:
          "Finally a saffron serum that doesn't feel greasy in Mumbai humidity. My skin looks visibly calmer and luminous under skin tint.",
      },
      {
        id: 'rev-2',
        author: 'Rhea Deshmukh',
        location: 'Bengaluru',
        rating: 5,
        quote:
          'The rose-gold glass bottle feels truly couture on my vanity, and my post-acne marks faded noticeably in three weeks.',
      },
    ],
  },
  {
    id: 'prod-lip-couture',
    slug: 'velvet-matte-lip-couture',
    sku: 'ZRY-MKP-008',
    name: 'Velvet Matte Lip Couture',
    fullName: 'Velvet Matte Lip Couture',
    subtitle: 'Gulabi Rosewood • 3.5 g',
    pdpSubtitle: 'Weightless Whipped-Matte Pigment Infused with Wild Mango Butter',
    description:
      'A richly pigmented, cloud-soft matte bullet engineered for warm, olive, and deep Indian undertones. Delivers 12-hour feather-resistant wear while nourishing lips with cold-pressed kokum butter and Damascus rose wax.',
    category: 'Makeup',
    filterGroup: 'bestseller',
    badge: 'Bestseller',
    rating: 4.8,
    reviewCount: 312,
    ratingBreakdown: [
      { stars: 5, percent: 84 },
      { stars: 4, percent: 11 },
      { stars: 3, percent: 5 },
    ],
    price: 2150,
    image: IMAGES.prodLipstick,
    gallery: [
      { src: IMAGES.prodLipstick, alt: 'Velvet Matte Lip Couture in Gulabi Rosewood' },
      { src: IMAGES.catMakeup, alt: 'Couture makeup collection flatlay' },
      { src: IMAGES.heroCampaign, alt: 'Rosewood editorial campaign portrait' },
    ],
    variants: [
      { id: 'gulabi-rosewood', label: 'Gulabi Rosewood', shortLabel: 'Shade: Gulabi Rosewood • 3.5 g', price: 2150 },
      { id: 'royal-burgundy', label: 'Royal Burgundy', shortLabel: 'Shade: Royal Burgundy • 3.5 g', price: 2150 },
      { id: 'spiced-chai', label: 'Spiced Chai', shortLabel: 'Shade: Spiced Chai • 3.5 g', price: 2150 },
    ],
    clinicalResults:
      '96% reported comfortable, non-drying matte wear for up to 10 hours with zero transfer around coffee cups and festive dining.',
    keyActives:
      'Wild Kokum Butter, Damascus Rose Petal Wax, Jojoba Esters, and Micro-milled Mineral Pigments calibrated for high-contrast South Asian undertones.',
    howToApply:
      'Glide directly from the center of the lips outward using the sculpted teardrop tip. Blot lightly for a diffused stain or layer once for full couture intensity.',
    reviews: [
      {
        id: 'rev-3',
        author: 'Nandini Rao',
        location: 'Hyderabad',
        rating: 5,
        quote:
          'Gulabi Rosewood is the first nude-pink that never washes me out. The magnetic rose-gold case closes with such a satisfying weight.',
      },
      {
        id: 'rev-4',
        author: 'Kavya Mehta',
        location: 'New Delhi',
        rating: 5,
        quote:
          'Lasted through an entire evening wedding reception without cracking or needing a lip liner underneath.',
      },
    ],
  },
  {
    id: 'prod-liquid-blush',
    slug: 'silk-petal-liquid-blush',
    sku: 'ZRY-MKP-021',
    name: 'Silk Petal Liquid Blush',
    fullName: 'Silk Petal Liquid Blush',
    subtitle: 'Jaipur Rose • 15 ml',
    pdpSubtitle: 'Serum-Infused Soft-Focus Cheek Tint for a Humid-Proof Flush',
    description:
      'Inspired by dawn-picked Jaipur rose petals, this airy serum-blush melts seamlessly into bare skin or full foundation. One micro-dot creates a lit-from-within, velvet-satin flush that resists humidity and oxidation.',
    category: 'Makeup',
    filterGroup: 'trending',
    badge: 'Trending',
    discountLabel: '10% Off',
    rating: 4.9,
    reviewCount: 194,
    ratingBreakdown: [
      { stars: 5, percent: 87 },
      { stars: 4, percent: 10 },
      { stars: 3, percent: 3 },
    ],
    price: 1755,
    originalPrice: 1950,
    image: IMAGES.prodBlush,
    gallery: [
      { src: IMAGES.prodBlush, alt: 'Silk Petal Liquid Blush bottle in Jaipur Rose' },
      { src: IMAGES.catMakeup, alt: 'Zariya makeup collection flatlay' },
      { src: IMAGES.aboutAtelier, alt: 'Rose petal botanical extraction' },
    ],
    variants: [
      { id: 'jaipur-rose', label: 'Jaipur Rose', shortLabel: 'Shade: Jaipur Rose • 15 ml', price: 1755, originalPrice: 1950 },
      { id: 'peach-saffron', label: 'Peach Saffron', shortLabel: 'Shade: Peach Saffron • 15 ml', price: 1755, originalPrice: 1950 },
      { id: 'mulberry-silk', label: 'Mulberry Silk', shortLabel: 'Shade: Mulberry Silk • 15 ml', price: 1755, originalPrice: 1950 },
    ],
    clinicalResults:
      '92% agreed the serum-gel pigment blended effortlessly without lifting base makeup underneath, remaining true to tone for 12 hours.',
    keyActives:
      'Kannauj Rose Extract, Botanical Squalane, Hyaluronic Filling Spheres, and Soft-Focus Silica Microspheres.',
    howToApply:
      'Tap a single dot onto the high apples of the cheeks and diffuse upward toward the temples using clean fingertips or a damp sponge.',
    reviews: [
      {
        id: 'rev-5',
        author: 'Sana Siddiqui',
        location: 'Mumbai',
        rating: 5,
        quote:
          'A single pin-drop gives the prettiest sun-kissed flush on medium-tan skin. Zero patchiness even over sunscreen.',
      },
      {
        id: 'rev-6',
        author: 'Tanya Sen',
        location: 'Kolkata',
        rating: 5,
        quote:
          'Jaipur Rose looks like I spent the morning in cool hills. Replaced three powder blushes in my pouch.',
      },
    ],
  },
  {
    id: 'prod-eye-palette',
    slug: 'noor-rose-gold-palette',
    sku: 'ZRY-MKP-034',
    name: 'Noor Rose-Gold Palette',
    fullName: 'Noor Rose-Gold Eye Palette',
    subtitle: '9 Velvet & Foil Shades',
    pdpSubtitle: 'Curated Rose-Gold, Terracotta & Deep Plum Couture Eyeshadow Quad-Grid',
    description:
      'Nine richly pressed eyeshadows spanning satin Kashmiri champagne, brushed rose-gold foils, soft blush transitions, and intense burgundy-plum mattes. Formulated for seamless finger-or-brush layering with zero fallout.',
    category: 'Makeup',
    filterGroup: 'trending',
    badge: 'Limited',
    discountLabel: '20% Off',
    rating: 4.9,
    reviewCount: 265,
    ratingBreakdown: [
      { stars: 5, percent: 91 },
      { stars: 4, percent: 6 },
      { stars: 3, percent: 3 },
    ],
    price: 3600,
    originalPrice: 4500,
    image: IMAGES.prodPalette,
    gallery: [
      { src: IMAGES.prodPalette, alt: 'Noor Rose-Gold 9-pan eye palette' },
      { src: IMAGES.catMakeup, alt: 'Couture makeup editorial flatlay' },
      { src: IMAGES.heroCampaign, alt: 'Zariya rose-gold campaign portrait' },
    ],
    variants: [
      { id: 'standard-9', label: '01. Rose-Gold Edit (9 Shades)', shortLabel: '9 Velvet & Foil Shades', price: 3600, originalPrice: 4500 },
      { id: 'gifting-duo', label: '02. Gift Edition + Mirror Sleeve', shortLabel: 'Gift Edition • Velvet Sleeve', price: 4150, originalPrice: 5100 },
    ],
    clinicalResults:
      'Ophthalmologist-tested and safe for sensitive eyes and contact lens wearers. Delivers crease-resistant color payoff for up to 14 hours.',
    keyActives:
      'Refined Natural Mica Pearls, Cold-Pressed Almond Oil, Silk-Touch Kaolin Clay, and Vitamin E Tocopherol.',
    howToApply:
      'Sweep a matte transition shade across the crease, deepen the outer corner with plum, and press a metallic foil shade onto the lid center with a fingertip.',
    reviews: [
      {
        id: 'rev-7',
        author: 'Isha Malhotra',
        location: 'Jaipur',
        rating: 5,
        quote:
          'Every single shade in this 9-pan actually gets used. The metallic rose-gold foil glides on like liquid metal.',
      },
      {
        id: 'rev-8',
        author: 'Divya Krishnan',
        location: 'Chennai',
        rating: 5,
        quote:
          'Zero chalkiness on deeper skin tones and the deep plum shade doubles as the softest evening liner.',
      },
    ],
  },
];

export const BOUTIQUES = [
  {
    id: 'mumbai',
    name: 'Mumbai Flagship Atelier',
    address: '18 Kala Ghoda Heritage Lane, Fort, Mumbai 400001 • Open 11:00 AM – 8:30 PM',
  },
  {
    id: 'delhi',
    name: 'New Delhi Salon',
    address: 'DLF Emporio, Vasant Kunj, New Delhi 110070 • Open 11:00 AM – 9:00 PM',
  },
];

export const formatINR = (amount: number): string =>
  `₹${Math.round(amount).toLocaleString('en-IN')}`;
