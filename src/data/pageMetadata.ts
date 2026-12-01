export interface PageMetadataEntry {
  path: string
  title: string
  description: string
  structuredData?: Record<string, unknown>
}

export const staticPageMetadata: PageMetadataEntry[] = [
  {
    path: '/work',
    title: 'Our work | Leakproof',
    description: 'Website projects by Leakproof, including the SentimentAI case study and floral shop and Dubai tour concepts with design notes.',
  },
  {
    path: '/',
    title: 'Web design and development in Dubai | Leakproof',
    description: 'Leakproof fixes the website problems that cost Dubai businesses bookings, enquiries and orders.',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Leakproof',
      url: 'https://leakproof.me/',
      email: 'hello@leakproof.me',
      description: 'Web design and development for small businesses in Dubai.',
      address: { '@type': 'PostalAddress', addressLocality: 'Dubai', addressCountry: 'AE' },
    },
  },
  {
    path: '/services',
    title: 'Services | Leakproof',
    description: 'Websites planned, designed and built from scratch, with an admin panel, clear documentation and hosting you choose.',
  },
  {
    path: '/about',
    title: 'About | Leakproof',
    description: 'Learn how Leakproof finds and fixes the points where small-business websites lose customers.',
  },
  {
    path: '/contact',
    title: 'Contact | Leakproof',
    description: 'Send Leakproof your website for a free review of the route to your next booking or enquiry.',
  },
  {
    path: '/blog',
    title: 'Blog | Leakproof',
    description: 'Practical articles about local SEO, conversion problems and website redesigns for Dubai businesses.',
  },
]
