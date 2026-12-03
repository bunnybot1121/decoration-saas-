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
    subtitle: 'Organic balloon garlands, themed arches & custom cake plinths.',
    cover: '/gallery/birthday-1.webp',
    guestRange: '20 – 150 Guests',
    highlights: [
      'Sage, champagne & blush balloon garlands',
      '1st birthday & milestone custom backdrops',
      'Fluted cake plinths & welcome signage',
    ],
    photos: [
      {
        src: '/gallery/birthday-1.webp',
        caption: 'Sage, champagne, and blush balloon garland framing a fluted cake plinth.',
      },
      {
        src: '/gallery/birthday-2.webp',
        caption: 'Custom circular backdrop with pastel balloon arch and cake plinths.',
      },
      {
        src: '/frames_webp/frame_145.webp',
        caption: 'Complete birthday installation with votive candles and floral arch.',
      },
    ],
  },
  {
    id: 'weddings',
    title: 'Weddings',
    subtitle: 'Floral mandaps, haldi & mehendi arches, and sacred aisle styling.',
    cover: '/gallery/wedding-1.webp',
    guestRange: '100 – 400+ Guests',
    highlights: [
      'Backlit stone & fresh floral mandap arches',
      'Cascading white orchids & blush roses',
      'Candlelit ceremony aisles & entrance styling',
    ],
    photos: [
      {
        src: '/gallery/wedding-1.webp',
        caption: 'Backlit stone arch with cascading orchids, blush roses, and pillar candles.',
      },
      {
        src: '/frames_webp/frame_109.webp',
        caption: 'Botanical ceremony arch detail featuring layered eucalyptus and garden roses.',
      },
      {
        src: '/gallery/wedding-2.webp',
        caption: 'Fluted travertine plinths and brushed gold arch framing for pheras.',
      },
    ],
  },
  {
    id: 'receptions',
    title: 'Receptions',
    subtitle: 'Grand banquet stages, couple seating & ambient evening lighting.',
    cover: '/gallery/reception-1.webp',
    guestRange: '150 – 500+ Guests',
    highlights: [
      'Grand couple stage & floral backdrop walls',
      'Ambient halo & hurricane candle lighting',
      'Coordinated sweetheart table & photo booth',
    ],
    photos: [
      {
        src: '/gallery/reception-1.webp',
        caption: 'Grand reception stage with blush floral backdrop, cream seating, and warm halo lighting.',
      },
      {
        src: '/gallery/wedding-2.webp',
        caption: 'Reception centerpiece with fluted plinths, brass arches, and warm candlelight.',
      },
      {
        src: '/gallery/wedding-1.webp',
        caption: 'Illuminated reception stage arch framed with lush ivory orchids.',
      },
    ],
  },
  {
    id: 'anniversaries',
    title: 'Anniversaries',
    subtitle: 'Candlelit floral rings, rose pathways & intimate dinner setups.',
    cover: '/gallery/anniversary-1.webp',
    guestRange: '2 – 60 Guests',
    highlights: [
      'Warm halo-lit circular & arch backdrops',
      'Glass votive candle & rose petal pathways',
      'Private terrace, home & banquet styling',
    ],
    photos: [
      {
        src: '/gallery/anniversary-1.webp',
        caption: 'Romantic backlit arch with blush roses and glowing glass votives.',
      },
      {
        src: '/gallery/wedding-2.webp',
        caption: 'Ambient candlelit floral & brass styling for intimate dinners.',
      },
      {
        src: '/frames_webp/frame_145.webp',
        caption: 'Evening glow with lit cake candle and surrounding florals.',
      },
    ],
  },
  {
    id: 'baby-showers',
    title: 'Baby Showers',
    subtitle: 'Pastel cloud arches, botanical easels & naming ceremony decor.',
    cover: '/gallery/babyshower-1.webp',
    guestRange: '25 – 120 Guests',
    highlights: [
      'Soft sage, ivory & cream balloon clouds',
      'Custom frosted acrylic welcome easels',
      'Coordinated cake & favor table styling',
    ],
    photos: [
      {
        src: '/gallery/babyshower-1.webp',
        caption: 'Soft sage and ivory balloon arch with white orchids and welcome easel.',
      },
      {
        src: '/frames_webp/frame_145.webp',
        caption: 'Layered pastel balloon cluster with matching cake plinth.',
      },
      {
        src: '/frames_webp/frame_073.webp',
        caption: 'Warm halo-lit arch backdrop with brushed gold wireframe accent.',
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
