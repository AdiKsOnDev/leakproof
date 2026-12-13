export interface PageMetadataEntry {
  path: string
  title: string
  description: string
  structuredData?: Record<string, unknown>
}

export const staticPageMetadata: PageMetadataEntry[] = [
  {
    path: '/work',
    title: 'Our work',
    description: 'Website projects by Leakproof, including the SentimentAI case study and floral shop, Dubai tour and wedding planner mockups with design notes.',
  },
  {
    path: '/',
    title: 'Homepage',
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
    title: 'Services',
    description: 'Websites planned, designed and built from scratch, with an admin panel, clear documentation and hosting you choose.',
  },
  {
    path: '/about',
    title: 'About',
    description: 'Learn how Leakproof finds and fixes the points where small-business websites lose customers.',
  },
  {
    path: '/contact',
    title: 'Contact',
    description: 'Send Leakproof your website for a free review of the route to your next booking or enquiry.',
  },
  {
    path: '/blog',
    title: 'Blog',
    description: 'Practical articles about local SEO, conversion problems and website redesigns for Dubai businesses.',
  },
]
