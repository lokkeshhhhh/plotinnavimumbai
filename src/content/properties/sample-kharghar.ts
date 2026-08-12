import { Property } from '@/types';

export const sampleKharghar: Property = {
  slug: 'sample-sector-35-commercial',
  node: 'kharghar',
  name: '[SAMPLE] Sector 35 Commercial NA Plot',
  tagline: 'High-visibility commercial plot on the main arterial road.',
  type: 'commercial-plot',
  availability: 'few-remaining',

  plotSizes: [
    { label: 'Standard Commercial', sqft: 4500, sqm: 418 }
  ],
  priceFrom: 18500000,
  priceNote: 'Price on request for corner units',

  location: {
    sector: 'Sector 35',
    landmark: 'Near Central Park',
    lat: 19.0434,
    lng: 73.0755,
  },

  overview: [
    'A premium Non-Agricultural (NA) commercial plot positioned perfectly in Kharghar Sector 35. The plot offers significant frontage on a 24-metre wide road, making it an excellent proposition for retail or office development.',
    'All base development charges have been paid, and the land is ready for immediate commercial architectural planning.'
  ],
  highlights: [
    'NA order issued for commercial use',
    '24m wide road frontage',
    'FSI of 1.5 applicable',
    'Close proximity to Kharghar Golf Course and Central Park'
  ],
  amenities: [
    'Commercial power grid access',
    'Sewerage connection ready',
    'Storm water drain constructed'
  ],
  nearby: [
    { name: 'Central Park', distanceKm: 2.0, type: 'civic' },
    { name: 'Kharghar Station', distanceKm: 4.5, type: 'transport' },
    { name: 'International School', distanceKm: 1.0, type: 'education' }
  ],
  connectivity: [
    'Immediate access to Sion-Panvel Expressway via Utsav Chowk',
    '5 minutes drive to the upcoming Metro station'
  ],

  verification: {
    rera: { status: 'applicable', reference: 'P517000XXXXX' },
    mmrda: { status: 'verified' },
    documents: 'verified',
    lastCheckedISO: '2026-08-04'
  },

  whyWeLikeThis: {
    points: [
      'Extremely high visibility for any future commercial structure.',
      'The NA status is fully confirmed and the order is in hand, removing the biggest hurdle.'
    ],
    suitsWho: [
      'Business owners looking to construct their own headquarters.',
      'Commercial developers aiming for a boutique retail complex.'
    ]
  },
  
  fit: [
    { profile: 'Commercial Investor', note: 'High footfall area ensures good future rental yield.' }
  ],

  images: [
    { src: '/images/placeholder-plot-3.jpg', alt: 'Commercial plot with fencing and wide road access in Kharghar Sector 35' }
  ],
  
  seo: {
    title: 'Commercial NA Plot in Sector 35, Kharghar | PlotInNaviMumbai',
    description: 'Premium commercial NA plot in Kharghar Sector 35. 24m road frontage with clear NA order and documents. Verified by PlotInNaviMumbai.'
  },

  isSample: true,
  published: false
};
