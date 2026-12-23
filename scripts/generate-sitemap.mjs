import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const require = createRequire(import.meta.url)

// Read visibility flags from CommonJS module
const { isProjectVisible } = require(
  path.join(rootDir, 'lib/works-visibility.js')
)

// Extract exported arrays cleanly via dynamic import of data modules
const { projects } = await import(path.join(rootDir, 'data/projects.js'))
const { posts } = await import(path.join(rootDir, 'data/posts.js'))

const BASE_URL = 'https://aalvaropc.vercel.app'
const today = new Date().toISOString().split('T')[0]

const staticRoutes = [
  { path: '', changefreq: 'weekly', priority: '1.0' },
  { path: '/works', changefreq: 'monthly', priority: '0.9' },
  { path: '/posts', changefreq: 'monthly', priority: '0.7' },
  { path: '/certificates', changefreq: 'yearly', priority: '0.6' },
  { path: '/cv', changefreq: 'monthly', priority: '0.8' }
]

const visibleProjects = projects.filter(project => isProjectVisible(project.id))

const urls = [
  ...staticRoutes.map(route => ({
    loc: `${BASE_URL}${route.path}`,
    lastmod: today,
    changefreq: route.changefreq,
    priority: route.priority,
    alternates: true
  })),
  ...visibleProjects.map(project => ({
    loc: `${BASE_URL}/works/${project.id}`,
    lastmod: project.date ? `${project.date}-01` : today,
    changefreq: 'monthly',
    priority: '0.8',
    alternates: false
  })),
  ...posts.map(post => ({
    loc: `${BASE_URL}/posts/${post.id}`,
    lastmod: post.date || today,
    changefreq: 'yearly',
    priority: '0.6',
    alternates: false
  }))
]

const xmlEntries = urls
  .map(entry => {
    const alternates = entry.alternates
      ? `
    <xhtml:link rel="alternate" hreflang="es" href="${entry.loc}" />
    <xhtml:link rel="alternate" hreflang="en" href="${entry.loc}?lang=en" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${entry.loc}" />`
      : ''

    return `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>${alternates}
  </url>`
  })
  .join('\n')

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${xmlEntries}
</urlset>
`

const outputPath = path.join(rootDir, 'public/sitemap.xml')
fs.writeFileSync(outputPath, sitemap, 'utf8')
console.log(`Generated ${outputPath} with ${urls.length} URLs.`)
