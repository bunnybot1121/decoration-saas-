export interface GalleryPhoto {
  src: string;
  caption: string;
}

export interface EventCategory {
  id: string;
  title: string;
  subtitle: string;
  cover: string;
  guestRange: string;
  highlights: string[];
  photos: GalleryPhoto[];
}

export interface ClientReview {
  author: string;
  eventType: string;
  quote: string;
}

export const EVENT_CATEGORIES: EventCategory[] = [
  {
    id: 'birthdays',
    title: 'Birthdays',
    subtitle: 'Neon ring arches, chrome balloon garlands & marquee setups.',
    cover: '/gallery/birthday-real-2.webp',
    guestRange: '20 – 150 Guests',
    highlights: [
      'Neon ring arches & organic balloon garlands',
      '1st birthday & milestone marquee numbers',
      'Custom name boards, shimmer walls & plinths',
    ],
    photos: [
      {
        src: '/gallery/birthday-real-2.webp',
        caption: 'Rose-gold, champagne, and cream balloon arch with dried palm fans and neon ring.',
      },
      {
        src: '/gallery/birthday-real-3.webp',
        caption: 'Blush & peach butterfly 1st birthday ring with marquee name letters.',
      },
      {
        src: '/gallery/birthday-real-1.webp',
        caption: 'Blue & white tropical ring backdrop with marquee 1 and BABY balloon boxes.',
      },
      {
        src: '/gallery/birthday-real-4.webp',
        caption: 'Milestone 71 & 75 celebration stage with floral ring and royal seating.',
      },
      {
        src: '/gallery/birthday-real-5.webp',
        caption: 'Lavender & gold butterfly 1st birthday arch with shimmer sequin wall.',
      },
    ],
  },
  {
    id: 'weddings',
    title: 'Weddings',
    subtitle: 'Haldi & Mehndi stages, couple seating & grand floral backdrops.',
    cover: '/gallery/wedding-real-3.webp',
    guestRange: '100 – 500+ Guests',
    highlights: [
      'Haldi marigold rings, curtains & neon signage',
      'Mehndi drapes, umbrellas & vibrant low seating',
      'Grand couple stages with royal sofa & floral arches',
    ],
    photos: [
      {
        src: '/gallery/wedding-real-3.webp',
        caption: 'Curved floral & peach drape stage with royal tufted sofa and warm uplighting.',
      },
      {
        src: '/gallery/wedding-real-2.webp',
        caption: 'Haldi circular floral ring with marigold curtain, pink bolsters, and brass kalash stands.',
      },
      {
        src: '/gallery/wedding-real-1.webp',
        caption: 'Vibrant Mehndi backdrop with neon sign, Rajasthani umbrellas, and colorful drapes.',
      },
      {
        src: '/gallery/wedding-real-4.webp',
        caption: 'Traditional Haldi marigold flower curtain stage with neon sign and carved chairs.',
      },
      {
        src: '/gallery/wedding-real-5.webp',
        caption: 'Illuminated wedding & reception stage with butterfly light stands and royal sofa.',
      },
    ],
  },
  {
    id: 'anniversaries',
    title: 'Anniversaries',
    subtitle: 'Heart balloon arches, milestone silver jubilees & room surprises.',
    cover: '/gallery/anniversary-real-3.webp',
    guestRange: '2 – 60 Guests',
    highlights: [
      'Red heart balloon arches with glowing Love signage',
      '25th Silver Jubilee & milestone balloon frames',
      'Foil curtain backdrops, heart balloons & home room styling',
    ],
    photos: [
      {
        src: '/gallery/anniversary-real-3.webp',
        caption: 'Romantic red heart-shaped balloon arch with glowing Love sign and floor balloons.',
      },
      {
        src: '/gallery/anniversary-real-1.webp',
        caption: '25th Silver Jubilee balloon arch with diamond ring foil and custom photo collage.',
      },
      {
        src: '/gallery/anniversary-real-2.webp',
        caption: 'Red & white balloon frame with silver fringe curtain and gold Happy Anniversary letters.',
      },
    ],
  },
  {
    id: 'baby-showers',
    title: 'Baby Showers',
    subtitle: 'Dohale Jevan floral swings, gender-reveal backdrops & BABY blocks.',
    cover: '/gallery/babyshower-real-2.webp',
    guestRange: '25 – 150 Guests',
    highlights: [
      'Traditional floral jhula swings & Dohale Jevan neon signage',
      'It’s a Girl / It’s a Boy panels & balloon arches',
      'Illuminated BABY blocks, peacock arches & teddy props',
    ],
    photos: [
      {
        src: '/gallery/babyshower-real-2.webp',
        caption: 'Dohale Jevan celebration stage with floral swing, crescent moon, and peacock arch.',
      },
      {
        src: '/gallery/babyshower-real-1.webp',
        caption: 'Gender-reveal floral jhula swing with It’s a Girl & It’s a Boy panels and BABY blocks.',
      },
    ],
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    author: 'Priya & Rohan Deshmukh',
    eventType: 'Wedding & Reception · Navi Mumbai',
    quote:
      'Prompt setup, courteous team, and the floral arch looked even better in person than our reference moodboard.',
  },
  {
    author: 'Sneha Kulkarni',
    eventType: '1st Birthday Decor · Kopar Khairane',
    quote:
      'They transformed our banquet hall in under two hours with pastel balloon garlands and a gorgeous cake plinth.',
  },
  {
    author: 'Amitabh Nair',
    eventType: 'Anniversary Dinner · Vashi',
    quote:
      'Clean, tasteful styling with zero clutter—great pricing and super responsive on WhatsApp from start to finish.',
  },
];
