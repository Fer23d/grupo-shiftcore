// Gera public/sitemap.xml e public/robots.txt antes do build.
import { writeFileSync } from 'node:fs'
import { posts } from '../src/blog.js'
import { SITE_URL, STATIC_PATHS, SUPPORTED_LANGS, localizedPath } from '../src/site.js'

const paths = [...STATIC_PATHS, ...posts.map((post) => `/blog/${post.slug}`)]
const lastmod = new Date().toISOString().slice(0, 10)

const entries = paths.flatMap((path) =>
  SUPPORTED_LANGS.map((lang) => {
    const alternates = [
      ...SUPPORTED_LANGS.map((code) => [code === 'pt' ? 'pt-BR' : code, code]),
      ['x-default', 'pt'],
    ]
      .map(([hreflang, code]) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${SITE_URL}${localizedPath(code, path)}"/>`)
      .join('\n')

    return `  <url>\n    <loc>${SITE_URL}${localizedPath(lang, path)}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}\n  </url>`
  }),
)

writeFileSync(
  new URL('../public/sitemap.xml', import.meta.url),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`,
)
writeFileSync(new URL('../public/robots.txt', import.meta.url), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
console.log(`sitemap: ${entries.length} URLs (${SITE_URL})`)
