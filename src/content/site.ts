export const site = {
  name: 'PlotInNaviMumbai',
  legalName: 'TODO_CLIENT',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://plotinnavimumbai.com',
  tagline: 'Honest guidance on land in Navi Mumbai',
  description: 'Independent advice on residential and commercial plots across Ulwe, Kharghar, Panvel, Taloja and Dronagiri. We check the documents before we recommend.',
  phone: process.env.NEXT_PUBLIC_PHONE ?? '',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '',  // E.164, no '+'
  email: 'TODO_CLIENT',
  address: {
    street: 'TODO_CLIENT',
    locality: 'TODO_CLIENT',
    city: 'Navi Mumbai',
    region: 'Maharashtra',
    postalCode: 'TODO_CLIENT',
    country: 'IN'
  },
  reraRegistration: 'TODO_CLIENT',         // render only if present — never fabricate
  social: { instagram: '', youtube: '', linkedin: '' },
  nav: [
    { label: 'Properties',           href: '/properties' },
    { label: 'Why we exist',         href: '/why-we-exist' },
    { label: 'Services',             href: '/services' },
    { label: 'Family Property Tour', href: '/family-property-tour' },
    { label: 'Insights',             href: '/insights' },
    { label: 'Contact',              href: '/contact' },
  ],
} as const;
