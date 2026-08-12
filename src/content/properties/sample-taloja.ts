import { Property } from '@/types';

export const sampleTaloja: Property = {
  slug: 'sample-taloja-phase-2-plot',
  node: 'taloja',
  name: '[SAMPLE] Taloja Phase 2 NA Plot',
  tagline: 'Affordable clear-title plot close to the upcoming Metro.',
  type: 'na-plot',
  availability: 'sold-out', // Deliberately testing sold-out state

  plotSizes: [
    { label: 'Compact Plot', sqft: 1000, sqm: 92.9 }
  ],
  priceFrom: 2800000,
  priceTo: 3200000,

  location: {
    sector: 'Phase 2',
    landmark: 'Behind Taloja MIDC boundary',
    lat: 19.0655,
    lng: 73.1111,
  },

  overview: [
    'An accessible NA plot located in Taloja Phase 2. This plot offers a great entry-point price for those looking to secure land in Navi Mumbai before the Metro completes its full run.',
    'While the surrounding area is still developing, the basic road infrastructure is present and the plot title is clear.'
  ],
  highlights: [
    'Clear NA title',
    'Walking distance to proposed Metro station',
    'Excellent for long-term holding'
  ],
  amenities: [
    'Demarcated boundaries',
    'Gram panchayat water supply available nearby'
  ],
  nearby: [
    { name: 'Upcoming Metro Station', distanceKm: 0.8, type: 'transport' },
    { name: 'Taloja MIDC', distanceKm: 2.5, type: 'civic' }
  ],
  connectivity: [
    '0.8 km to the Metro line',
    'Easy access to Old Mumbai-Pune Highway'
  ],

  verification: {
    rera: { status: 'not-applicable' },
    mmrda: { status: 'not-applicable' },
    documents: 'verified',
    lastCheckedISO: '2026-07-20'
  },

  fit: [
    { profile: 'Budget Investor', note: 'Perfect entry price point with good upside potential.' }
  ],

  images: [
    { src: '/images/placeholder-plot-4.jpg', alt: 'Open demarcated plot in Taloja Phase 2' }
  ],
  
  seo: {
    title: 'NA Plot in Taloja Phase 2 | PlotInNaviMumbai',
    description: 'Affordable NA plot in Taloja Phase 2 with clear titles, close to the Metro. See documentation status.'
  },

  isSample: true,
  published: false
};
