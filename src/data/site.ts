import type { ProductKind } from '@/lib/types';

export interface Service {
  id: string;
  name: string;
  img: string;
  price: number; // "from" price in INR
  desc: string;
  details: string;
  includes: string[];
  duration: string;
  kind?: ProductKind;
}

export const services: Service[] = [
  {
    id: 'bespoke-suit', name: 'Bespoke Suiting', img: '/img/products/p01.jpg',
    price: 24999, duration: '8–10 weeks · 3 fittings', kind: 'suit',
    desc: 'A suit begins with a pattern drawn for you alone. We balance the shoulder, fit the canvas by hand and refine the drape across successive fittings.',
    details: 'British and Italian wool, flannel and cashmere; select lapels, pockets, linings and horn buttons.',
    includes: ['Personal pattern draft', 'Half- or full-canvas construction', 'Three fittings included', 'Silk or cupro lining choice'],
  },
  {
    id: 'custom-shirts', name: 'Custom Shirts', img: '/img/products/p11.jpg',
    price: 2499, duration: '2–3 weeks · 1 fitting', kind: 'shirt',
    desc: 'A shirt with room to move and no excess where it matters. Every collar, cuff and sleeve is proportioned to the way you wear it.',
    details: 'Two-fold poplin, Oxford and linen; choose collar stance, cuff shape, placket and monogram.',
    includes: ['Personal block adjustment', 'Collar & cuff selection', 'Monogram embroidery', 'Two shirts per commission'],
  },
  {
    id: 'tailored-trousers', name: 'Tailored Trousers', img: '/img/products/p16.jpg',
    price: 2999, duration: '1–2 weeks · 1 fitting', kind: 'trouser',
    desc: 'The right rise and a clean line from waist to hem. Cut to sit naturally when you walk, stand or take a seat.',
    details: 'Flannel, fresco wool and cotton twill; choose pleats, side adjusters, waistband and break.',
    includes: ['Personal waistband & rise', 'Pleat or flat-front option', 'Adjustable side tabs', 'Single or double pleats'],
  },
  {
    id: 'womens-bespoke', name: "Women's Bespoke", img: '/img/products/p21.jpg',
    price: 14999, duration: '6–8 weeks · 3 fittings', kind: 'womens',
    desc: 'Individual patterns for jackets, trousers and softly structured tailoring, with proportion and ease considered at every fitting.',
    details: 'Crepe, gabardine and linen blends; select shoulder, waist, lapel and lining.',
    includes: ['Personal pattern for your garment', 'Shoulder & waist shaping', 'Lining & button selection', 'Final pressing included'],
  },
  {
    id: 'bridal-occasion', name: 'Bridal & Occasion Wear', img: '/img/editorial/wedding.jpg',
    price: 29999, duration: '10–14 weeks · 4 fittings', kind: 'womens',
    desc: 'A garment made for a particular day, with all the care needed to wear it well beyond the occasion.',
    details: 'Barathea, silk, velvet and satin; explore dinner jackets, ceremony suiting and bridal tailoring.',
    includes: ['Private design consultation', 'Multiple fittings & revisions', 'Veil & overskirt coordination', 'Priority atelier scheduling'],
  },
  {
    id: 'alterations', name: 'Precision Alterations', img: '/img/editorial/craft2.jpg',
    price: 499, duration: '3–7 days · assessment first',
    desc: 'Bring a well-loved piece back into rotation. We assess the garment in person and preserve its original construction wherever possible.',
    details: 'Trouser hems, sleeve length, waist adjustments and fit corrections; quoted after assessment.',
    includes: ['In-person garment assessment', 'Hems, waists & sleeves', 'Button & pocket repairs', 'Same-week rush available'],
  },
];

export const serviceById = (id?: string) => services.find((s) => s.id === id);

export const studios = [
  'Mumbai · Kala Ghoda Atelier',
  'New Delhi · Khan Market',
  'Bengaluru · Indiranagar',
  'Chennai · Nungambakkam',
  'Hyderabad · Jubilee Hills',
  'Online · Video Consultation',
];

export const times = ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30'];

export const process = [
  ['Discover Your Style', 'Tell us how you live, what you wear and how you want to feel. The first conversation shapes the silhouette.'],
  ['Select Your Fabric', 'Handle the cloth in daylight and compare its weight, texture and drape. We guide you toward the right choice.'],
  ['Perfect Your Measurements', 'We record posture, balance and movement, then draft a personal pattern for your first fitting.'],
  ['Experience Your Fit', 'Return for final fittings. We refine the small details that make your garment feel entirely your own.'],
] as const;

export const story = [
  ['Our Philosophy', 'Clothes should follow the wearer, not the other way around. We look for balance rather than symmetry, ease rather than excess and a fit that belongs to you.'],
  ['The Art of Craftsmanship', 'Our work begins on the cutting table. Chalk marks become a pattern; the pattern becomes a canvas, then a garment refined by hand.'],
  ['Our Story', 'Thread & Fit was conceived as a quieter kind of tailoring house: a studio where the relationship between tailor and client has room to develop.'],
  ['Our Process', 'Consultation, cloth selection, pattern cutting and fittings are done in sequence. Each fitting gives the maker another chance to perfect the garment.'],
  ['The Atelier', 'Our studio concept brings the cutting room and fitting room into one place. You can see and handle the cloth before a single cut is made.'],
  ['Our Team', 'The cutter drafts the pattern. The makers bring it together. Your fitter observes how the garment moves and carries those details back to the worktable.'],
] as const;

export const quotes = [
  ['It felt less like ordering a suit and more like being understood.', 'The first consultation'],
  ['The best part was discovering why one cloth felt right the moment I put it on.', 'Choosing the cloth'],
  ['I knew it was right when I stopped thinking about how I was wearing it.', 'The final fitting'],
  ['They remembered a preference I mentioned once, months before the final fitting.', 'The follow-up'],
] as const;

export const fabrics = [
  ['Italian Wool', 'Super 120s–150s worsteds, woven in Biella and Vignola. The house standard for suiting.'],
  ['Premium Cotton', 'Two-fold poplin and Sea Island cottons for shirts that hold a press all day.'],
  ['Linen', 'European and Irish linens, garment-washed for a soft, lived-in hand.'],
  ['Velvet', 'Cotton and silk velvets for dinner jackets and evening pieces.'],
  ['Tweed', 'Donegal and herringbone tweeds with the texture of the countryside.'],
  ['Silk Blends', 'Silk crepe, charmeuse and grosgrain for dresses, linings and accents.'],
] as const;

export const measures = [
  {
    name: 'Shirt', img: '/img/editorial/shirt2.jpg',
    items: [
      ['Neck', 'Wrap the tape at the base of your neck. Leave room for one finger beneath the tape.', 64],
      ['Chest', 'Measure around the fullest part of the chest with arms relaxed. Keep the tape level under the arms.', 108],
      ['Sleeve', 'Start at the shoulder point and follow the outside of a slightly bent arm to the wrist bone.', 145],
      ['Shirt length', 'Measure from the base of the neck down the back to where you want the hem to sit.', 190],
    ],
  },
  {
    name: 'Suit', img: '/img/editorial/craft3.jpg',
    items: [
      ['Shoulder', 'Across the upper back, measure from the outer edge of one shoulder to the other.', 82],
      ['Chest', 'Wrap the tape around the fullest part of your chest without pulling it tight.', 108],
      ['Waist', 'Measure around the natural waist — where you would wear a trouser band.', 132],
      ['Jacket length', 'Measure from the base of the collar straight down the back to your desired jacket hem.', 160],
    ],
  },
  {
    name: 'Trousers', img: '/img/editorial/trousers2.jpg',
    items: [
      ['Waist', 'Measure around the point where you prefer your waistband to sit, with enough room to breathe comfortably.', 156],
      ['Seat', 'Keep your feet together and pass the tape around the fullest part of the hips and seat.', 178],
      ['Thigh', 'Measure around the fullest part of the thigh, about 5 cm below the crotch.', 205],
      ['Inside leg', 'Measure along the inside leg from the crotch seam to the length you want at the shoe.', 238],
    ],
  },
  {
    name: 'Women’s wear', img: '/img/editorial/women.jpg',
    items: [
      ['Bust', 'Measure across the fullest part of the bust. Wear the undergarments you plan to pair with the garment.', 108],
      ['Natural waist', 'Bend gently to one side to locate the natural waist. Stand upright and measure around that point.', 148],
      ['Hip', 'Measure around the fullest part of the hip and seat, keeping the tape level and your feet together.', 179],
      ['Shoulder to hem', 'Measure from the shoulder point down the side to your preferred garment length.', 232],
    ],
  },
] as const;
