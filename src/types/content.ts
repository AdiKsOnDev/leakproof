
export interface PhotoAsset {
  id?: string
  src: string
  srcSet?: string
  alt: string
  width: number
  height: number
  position: string
  photographer?: string
  username?: string
}

export type BlogThumbnailVariant = 'diagnostic' | 'local-seo' | 'checklist'

export interface BlogPostSection {
  heading: string
  paragraphs: string[]
  points?: string[]
}

export interface BlogPost {
  slug: string
  title: string
  category: string
  excerpt: string
  seoDescription: string
  publishedAt: string
  publishedLabel: string
  readTime: string
  thumbnail: BlogThumbnailVariant
  intro: string[]
  sections: BlogPostSection[]
  relatedSlugs: string[]
}

export interface ProjectScreenshot {
  src: string
  alt: string
  width: number
  height: number
  title: string
  description: string
  details?: string
}

export interface Project {
  slug: string
  name: string
  kind?: 'concept'
  featured?: boolean
  website?: string
  logo?: { src: string; width: number; height: number }
  /** What the company does, in one line */
  tagline: string
  service: string
  services: string[]
  stack?: string[]
  category: string
  summary: string
  overview?: string
  screenshots: [ProjectScreenshot, ...ProjectScreenshot[]]
  feedback?: { heading: string; context: string; quote: string; emphasis?: string; attribution: string }
  traffic?: { before: string; after: string; label: string; context: string; source: string }
}
