/**
 * Writes one real, fully rendered HTML file per route into dist/.
 *
 * Two things depend on this. Crawlers and link unfurlers get the right title
 * and description instead of index.html's, and -- the reason it renders the
 * body rather than just the head -- a visitor sees the page immediately. The
 * bundle is around 450 kB; on a phone that is roughly a second of parsing
 * before React can paint anything, and for that second an app-shell HTML file
 * shows nothing at all.
 *
 * Runs after both Vite builds: the client build produces dist/index.html with
 * the hashed script tags, and the SSR build produces dist-ssr/entry-server.js.
 */
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { pages, render, SITE_URL } from '../dist-ssr/entry-server.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')

/**
 * A preload tag for Inter, and only Inter.
 *
 * Without one a browser learns the font exists only after it has fetched and
 * parsed the stylesheet, a round trip too late: the text is already painted
 * in the fallback face and reflows when the real one lands.
 *
 * JetBrains Mono is deliberately left out. `preload` is a high-priority
 * fetch, and on a narrow mobile link two of them compete for bandwidth with
 * the render-blocking stylesheet -- which would push the first paint later,
 * the opposite of the point. Inter carries the headline and the body copy;
 * the mono face dresses small labels and can arrive whenever it arrives.
 *
 * Names are content-hashed, so they are read off disk rather than written
 * down here.
 */
async function interPreload() {
  const files = await readdir(resolve(dist, 'assets'))
  const inter = files.find((file) => file.startsWith('inter-') && file.endsWith('.woff2'))
  if (!inter) throw new Error('no Inter woff2 in dist/assets; did the font imports change?')

  return `<link rel="preload" href="/assets/${inter}" as="font" type="font/woff2" crossorigin />`
}

/**
 * Replaces the stylesheet link with the stylesheet itself.
 *
 * CSS blocks rendering, so with a `<link>` the browser cannot paint until it
 * has parsed the HTML, discovered the tag, opened a second request and
 * waited for it to come back. On a phone that round trip is most of the
 * delay before anything appears. Inlined, the first response carries
 * everything the first paint needs.
 *
 * It costs about 9 kB gzipped on each HTML file, which is a good trade
 * against a whole round trip -- and a visitor loads one HTML file per visit,
 * since every navigation after that is client-side.
 */
async function inlineStylesheet(html) {
  const match = html.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/)
  if (!match) throw new Error('no stylesheet link in dist/index.html')

  const css = await readFile(resolve(dist, match[1].replace(/^\//, '')), 'utf8')
  return html.replace(match[0], `<style>${css}</style>`)
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/** Points canonical and og:url at this route rather than the home page. */
function applyUrl(html, url) {
  const absolute = `${SITE_URL}${url === '/' ? '/' : url}`

  return html
    .replace(
      /<link\s+rel="canonical"[\s\S]*?\/?>/,
      `<link rel="canonical" href="${absolute}" />`,
    )
    .replace(
      /<meta\s+property="og:url"[\s\S]*?\/?>/,
      `<meta property="og:url" content="${absolute}" />`,
    )
}

/** Swaps the head tags a crawler reads for this particular route's. */
function applyMeta(html, meta) {
  if (!meta) return html
  const title = escapeHtml(meta.title)
  const description = escapeHtml(meta.description)

  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/?>/,
      `<meta name="description" content="${description}" />`,
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/?>/,
      `<meta property="og:title" content="${title}" />`,
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/?>/,
      `<meta property="og:description" content="${description}" />`,
    )
    .replace(
      /<meta\s+property="og:image"[\s\S]*?\/?>/,
      `<meta property="og:image" content="${meta.image}" />`,
    )
}

const built = await readFile(resolve(dist, 'index.html'), 'utf8')

if (!built.includes('<div id="root"></div>')) {
  throw new Error('dist/index.html has no empty #root to fill; did the client build change?')
}

const template = await inlineStylesheet(
  built.replace('</head>', `  ${await interPreload()}\n  </head>`),
)

for (const page of pages) {
  const body = await render(page.url)

  const html = applyUrl(applyMeta(template, page.meta), page.url).replace(
    '<div id="root"></div>',
    `<div id="root">${body}</div>`,
  )

  const out = resolve(dist, page.file)
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, html)
}

// Generated rather than written by hand, from the same list that produced the
// pages -- so a new project cannot end up missing from it.
const listed = pages.filter((page) => page.listed)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${listed
  .map((page) => `  <url><loc>${SITE_URL}${page.url === '/' ? '/' : page.url}</loc></url>`)
  .join('\n')}
</urlset>
`
await writeFile(resolve(dist, 'sitemap.xml'), sitemap)

// The SSR bundle is a build artefact, not something to deploy.
await rm(resolve(root, 'dist-ssr'), { recursive: true, force: true })

console.log(
  `prerender: wrote ${pages.length} pages and a sitemap of ${listed.length} URLs`,
)
