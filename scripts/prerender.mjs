import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer, loadEnv } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const mode = 'production'
const env = loadEnv(mode, root, 'VITE_')
const templatePath = path.join(dist, 'index.html')

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])
}

function escapeXml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&apos;',
  })[character])
}

function setMeta(html, attribute, name, content) {
  const selector = new RegExp(`<meta\\s+${attribute}="${name}"[^>]*>`, 'i')
  if (!content) return html.replace(selector, '')
  const tag = `<meta ${attribute}="${name}" content="${escapeHtml(content)}" />`
  if (selector.test(html)) return html.replace(selector, tag)
  return html.replace('</head>', `    ${tag}\n  </head>`)
}

function setCanonical(html, href) {
  const selector = /<link\s+rel="canonical"[^>]*>/i
  if (!href) return html.replace(selector, '')
  const tag = `<link rel="canonical" href="${escapeHtml(href)}" />`
  if (selector.test(html)) return html.replace(selector, tag)
  return html.replace('</head>', `    ${tag}\n  </head>`)
}

function applyPageMetadata(template, pathname, page, siteUrl, seo) {
  const canonical = seo.getCanonicalUrl(pathname, siteUrl)
  const image = seo.getSocialImage(pathname, siteUrl)
  const schema = JSON.stringify(seo.getStructuredData(pathname, siteUrl)).replace(/</g, '\\u003c')
  let html = template.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(page.title)}</title>`)

  html = setMeta(html, 'name', 'description', page.description)
  html = setMeta(html, 'name', 'robots', page.noIndex ? 'noindex, nofollow' : undefined)
  html = setMeta(html, 'property', 'og:title', page.title)
  html = setMeta(html, 'property', 'og:description', page.description)
  html = setMeta(html, 'property', 'og:type', pathname.startsWith('/products/') ? 'product' : 'website')
  html = setMeta(html, 'property', 'og:url', canonical)
  html = setMeta(html, 'property', 'og:image', image)
  html = setMeta(html, 'name', 'twitter:card', image ? 'summary_large_image' : 'summary')
  html = setMeta(html, 'name', 'twitter:title', page.title)
  html = setMeta(html, 'name', 'twitter:description', page.description)
  html = setMeta(html, 'name', 'twitter:image', image)
  html = setCanonical(html, canonical)
  html = html.replace(
    /<script type="application\/ld\+json" data-seo-schema>[\s\S]*?<\/script>/i,
    '',
  )
  html = html.replace('</head>', `    <script type="application/ld+json" data-seo-schema>${schema}</script>\n  </head>`)
  return html
}

function outputPath(pathname) {
  return pathname === '/' ? templatePath : path.join(dist, `${pathname.slice(1)}.html`)
}

async function writePrerenderedPage(template, pathname, html, seo, siteUrl, target = outputPath(pathname)) {
  const page = seo.getPageSeo(pathname)
  const resourceHints = [...html.matchAll(/<link\b[^>]*\brel="preload"[^>]*>/gi)].map(([hint]) => hint)
  const markup = html.replace(/<link\b[^>]*\brel="preload"[^>]*>/gi, '')
  const document = applyPageMetadata(template, pathname, page, siteUrl, seo)
    .replace('</head>', `${resourceHints.join('\n    ')}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${markup}</div>`)

  if (document === template || !document.includes('<main id="main">')) {
    throw new Error(`Pre-rendered page is missing application content: ${pathname}`)
  }

  await mkdir(path.dirname(target), { recursive: true })
  await writeFile(target, document, 'utf8')
}

async function main() {
  const vite = await createServer({
    configFile: path.join(root, 'vite.config.ts'),
    appType: 'custom',
    mode,
    server: { middlewareMode: true },
  })

  try {
    const [template, seo, renderer] = await Promise.all([
      readFile(templatePath, 'utf8'),
      vite.ssrLoadModule('/src/lib/seo.ts'),
      vite.ssrLoadModule('/src/entry-server.tsx'),
    ])
    const siteUrl = seo.normalizeSiteUrl(env.VITE_SITE_URL)
    const routes = seo.getPrerenderPaths()

    for (const route of routes) {
      const markup = await renderer.render(route)
      await writePrerenderedPage(template, route, markup, seo, siteUrl)
      console.log(`Pre-rendered ${route}`)
    }

    const notFoundMarkup = await renderer.render('/__not-found__')
    await writePrerenderedPage(
      template,
      '/__not-found__',
      notFoundMarkup,
      seo,
      siteUrl,
      path.join(dist, '404.html'),
    )

    const robotsPath = path.join(dist, 'robots.txt')
    const robots = await readFile(robotsPath, 'utf8')
    const robotsLines = robots.split(/\r?\n/).filter((line) => !/^sitemap:/i.test(line))
    if (siteUrl) {
      robotsLines.push(`Sitemap: ${siteUrl}/sitemap.xml`)
      const entries = routes.map((route) => {
        const loc = `${siteUrl}${route === '/' ? '/' : route}`
        return `  <url><loc>${escapeXml(loc)}</loc></url>`
      })
      const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...entries,
        '</urlset>',
        '',
      ].join('\n')
      await writeFile(path.join(dist, 'sitemap.xml'), sitemap, 'utf8')
    } else {
      console.warn('VITE_SITE_URL is unset; production canonicals and sitemap.xml are skipped until the live domain is configured.')
    }
    await writeFile(robotsPath, `${robotsLines.join('\n').trimEnd()}\n`, 'utf8')
  } finally {
    await vite.close()
  }
}

await main()
