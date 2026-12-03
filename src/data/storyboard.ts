export const TOTAL_FRAMES = 145;

export interface CraftCallout {
  number: string;
  title: string;
  description: string;
}

export interface ShowcaseTab {
  id: string;
  label: string;
  frame: number;
  progress: number;
  headline: string;
  detail: string;
}

export const BUSINESS_INFO = {
  name: 'Happy Moments',
  subtitle: 'Events & Decorators',
  address:
    'Shree Krupa 1, Near FAM Co-op Housing Society, Bonkode, Sector 12/13, Kopar Khairane, Navi Mumbai 400709',
  phoneDisplay: '+91 83699 79877',
  phoneHref: 'tel:+918369979877',
  whatsappHref: 'https://wa.me/918369979877',
  mapsHref: 'https://maps.app.goo.gl/rAAXMVCvBB2C2SY86',
  ratingScore: '4.8',
  ratingCount: '150+ Google Reviews',
  rating: '4.8 ★ (150+ Google Reviews)',
};

export const HERO_HIGHLIGHTS = [
  'Weddings & Receptions',
  'Milestone Birthdays',
  'Baby Showers & Anniversaries',
];

export const CRAFT_CALLOUTS: CraftCallout[] = [
  {
    number: '01',
    title: 'Custom-Tailored Concepts',
    description:
      'Every backdrop, floral palette, and balloon installation is customized to your venue dimensions, lighting, and personal theme.',
  },
  {
    number: '02',
    title: '2-Hour On-Site Setup',
    description:
      'Our Kopar Khairane crew arrives ahead of schedule, builds the complete stage cleanly, and handles post-event teardown.',
  },
  {
    number: '03',
    title: 'End-to-End Execution',
    description:
      'From intimate home celebrations to 400-guest Navi Mumbai banquet halls—arches, florals, plinths, and lighting under one roof.',
  },
];

export const SHOWCASE_TABS: ShowcaseTab[] = [
  {
    id: 'home',
    label: 'Home & Terrace',
    frame: 1,
    progress: 0.02,
    headline: 'Intimate Home Gatherings',
    detail:
      'Clean fluted plinths, custom cake styling, and subtle gold-leaf accents designed for living rooms and private terraces.',
  },
  {
    id: 'birthdays',
    label: 'Birthday & Kids',
    frame: 73,
    progress: 0.5,
    headline: 'Backlit Theme Backdrops',
    detail:
      'Warm halo-lit arches, brushed brass frames, and custom welcome signage tailored for 1st birthdays and milestone parties.',
  },
  {
    id: 'haldi',
    label: 'Haldi & Mehendi',
    frame: 109,
    progress: 0.75,
    headline: 'Fresh Botanical Arches',
    detail:
      'Cascading white orchids, blush roses, and trailing eucalyptus arranged for sunlit pre-wedding rituals and engagements.',
  },
  {
    id: 'reception',
    label: 'Grand Reception',
    frame: 145,
    progress: 0.99,
    headline: 'Full-Stage Installations',
    detail:
      'Layered organic balloon garlands, full floral arches, and glowing votive candle clusters built for large banquet stages.',
  },
];
