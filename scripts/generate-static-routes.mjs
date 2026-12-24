import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { blogPosts } from '../src/data/blogPosts.ts'
import { staticPageMetadata } from '../src/data/pageMetadata.ts'
import { projects } from '../src/data/projects.ts'
import { retiredPaths } from '../src/data/retiredPaths.ts'
import { getProjectMetadata } from '../src/utils/projectMetadata.ts'
import { pageTitle } from '../src/utils/pageTitle.ts'
import { render } from '../dist-server/entry-server.js'

const outputDirectory = join(process.cwd(), 'dist')
const siteUrl = 'https://leakproof.me'
const template = await readFile(join(outputDirectory, 'index.html'), 'utf8')
const manifest = JSON.parse(await readFile(join(outputDirectory, '.vite/manifest.json'), 'utf8'))
const socialImageUrl = new URL(manifest['assets/thumbnail.png'].file, `${siteUrl}/`).href

const routeMetadata = [
  ...staticPageMetadata,
  ...projects.map(getProjectMetadata),
  ...blogPosts.map((post) => ({
    path: `/blog/${post.slug}`,
    title: post.title,
    description: post.seoDescription,
    type: 'article',
    publishedAt: post.publishedAt,
  })),
]

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function getCanonicalUrl(path) {
  return path === '/' ? `${siteUrl}/` : `${siteUrl}${path}/`
}

function getStructuredData(route) {
  if (route.structuredData) {
    return route.structuredData
  }

  if (route.type !== 'article') {
    return null
  }

  const url = getCanonicalUrl(route.path)

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: route.title,
    description: route.description,
    datePublished: route.publishedAt,
    dateModified: route.publishedAt,
    author: { '@type': 'Organization', name: 'Leakproof', url: siteUrl },
    publisher: { '@type': 'Organization', name: 'Leakproof', url: siteUrl },
    mainEntityOfPage: url,
  }
}

function renderRouteHtml(route, options = {}) {
  const canonicalUrl = getCanonicalUrl(route.path)
  const title = escapeHtml(pageTitle(route.title))
  const description = escapeHtml(route.description)
  const structuredData = getStructuredData(route)
  const metadata = [
    `<link rel="canonical" href="${canonicalUrl}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:type" content="${route.type ?? 'website'}" />`,
    `<meta property="og:url" content="${canonicalUrl}" />`,
    '<meta property="og:site_name" content="Leakproof" />',
    `<meta property="og:image" content="${socialImageUrl}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:type" content="image/png" />',
    '<meta property="og:image:alt" content="Leakproof logo on an off-white background" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:image" content="${socialImageUrl}" />`,
    '<meta name="twitter:image:alt" content="Leakproof logo on an off-white background" />',
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
  ]

  if (options.noIndex) {
    metadata.push('<meta name="robots" content="noindex, follow" />')
  }

  if (structuredData) {
    metadata.push(`<script id="page-structured-data" type="application/ld+json">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}</script>`)
  }

  return template
    .replace('<div id="root"></div>', `<div id="root">${render(route.path)}</div>`)
    .replace(/<title>.*?<\/title>/s, `<title>${title}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/s, `<meta name="description" content="${description}" />`)
    .replace('</head>', `    ${metadata.join('\n    ')}\n  </head>`)
}

// GitHub Pages cannot send a 301; search engines treat an instant meta refresh as a permanent redirect.
function renderRedirectHtml(targetPath) {
  const targetUrl = getCanonicalUrl(targetPath)

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Page moved</title>
    <meta http-equiv="refresh" content="0; url=${targetUrl}" />
    <link rel="canonical" href="${targetUrl}" />
  </head>
  <body><a href="${targetUrl}">This page has moved</a></body>
</html>
`
}

async function writeRoutePage(path, html) {
  const routeDirectory = join(outputDirectory, path)
  await mkdir(routeDirectory, { recursive: true })
  await writeFile(join(routeDirectory, 'index.html'), html)
}

for (const route of routeMetadata) {
  await writeRoutePage(route.path, renderRouteHtml(route))
}

for (const path of retiredPaths) {
  await writeRoutePage(path, renderRedirectHtml('/services'))
}

const notFoundRoute = {
  path: '/404',
  title: 'Page Not Found',
  description: 'The page you were looking for does not exist or has moved.',
}

await writeFile(join(outputDirectory, '404.html'), renderRouteHtml(notFoundRoute, { noIndex: true }))

const sitemapUrls = routeMetadata
  .map((route) => {
    const lastModified = route.publishedAt ? `\n    <lastmod>${route.publishedAt}</lastmod>` : ''
    return `  <url>\n    <loc>${getCanonicalUrl(route.path)}</loc>${lastModified}\n  </url>`
  })
  .join('\n')

await writeFile(
  join(outputDirectory, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`,
)

await writeFile(
  join(outputDirectory, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
)
