import { Property } from '@/types';

export const sampleUlwe: Property = {
  slug: 'sample-sector-19-plot',
  node: 'ulwe',
  name: '[SAMPLE] Sector 19 Residential Plot',
  tagline: 'Open plot with clear access and verified documentation.',
  type: 'residential-plot',
  availability: 'available',

  plotSizes: [
    { label: 'Standard Plot', sqft: 1250, sqm: 116 },
    { label: 'Corner Plot', sqft: 2400, sqm: 223 }
  ],
  priceFrom: 4200000,
  priceTo: 6800000,
  priceNote: 'Excluding registration and stamp duty',

  location: {
    sector: 'Sector 19',
    landmark: 'Near Bamandongri Railway Station',
    lat: 18.9634,
    lng: 73.0232,
  },

  overview: [
    'A clear-title residential plot located in the rapidly developing Sector 19 of Ulwe. This area is seeing consistent infrastructural improvements, making it ideal for families looking to build a custom home in the near future.',
    'The plot is boundary-marked with a laid-out approach road, providing immediate access for construction once all civic approvals are cleared.'
  ],
  highlights: [
    'CIDCO transfer clear',
    'Corner plot available with double-road access',
    'No high-tension wires nearby',
    'Development plan confirmed'
  ],
  amenities: [
    'Paved access road',
    'Water connection point available',
    'Electricity line access'
  ],
  nearby: [
    { name: 'Bamandongri Station', distanceKm: 1.2, type: 'transport' },
    { name: 'Local Market', distanceKm: 0.5, type: 'retail' },
    { name: 'Upcoming Airport Approach', distanceKm: 4.0, type: 'transport' }
  ],
  connectivity: [
    '1.2 km to Bamandongri Railway Station',
    '4 km to the Atal Setu approach',
    'Easy access to the upcoming Navi Mumbai International Airport'
  ],

  verification: {
    rera: { status: 'not-applicable' }, // NA plots often don't fall under RERA until a project is launched
    mmrda: { status: 'verified', reference: 'MMRDA/UL/19/2025' },
    documents: 'verified',
    lastCheckedISO: '2026-08-01'
  },

  whyWeLikeThis: {
    points: [
      'The title is completely clear, which is rare for plots in this specific sector.',
      'Proximity to the station without the immediate noise.'
    ],
    suitsWho: [
      'Families planning to construct within 1-2 years.',
      'Long-term investors willing to hold for infrastructure completion.'
    ]
  },
  
  fit: [
    { profile: 'First-time buyer', note: 'Clear documents make this a stress-free entry point.' },
    { profile: 'Investor', note: 'Steady appreciation expected as the airport nears completion.' }
  ],

  images: [
    { src: '/images/placeholder-plot-1.jpg', alt: 'Boundary-marked residential plot in Sector 19, Ulwe, with the approach road visible' },
    { src: '/images/placeholder-plot-2.jpg', alt: 'Street view of the approach road leading to the plot' }
  ],
  
  seo: {
    title: 'Residential Plot in Sector 19, Ulwe | PlotInNaviMumbai',
    description: 'A verified residential plot in Sector 19, Ulwe with clear titles and immediate access. Check full details, documents, and pricing.'
  },

  isSample: true,
  published: false
};
