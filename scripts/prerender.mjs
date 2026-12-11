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
import { pages, render } from '../dist-ssr/entry-server.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')

/**
 * Preload tags for the two woff2 files.
 *
 * Without them a browser only learns the fonts exist after it has fetched
 * and parsed the stylesheet, which is a round trip too late: the text is
 * already painted in the fallback face and visibly reflows when the real one
 * lands. Their names are content-hashed, so they are read off disk rather
 * than written down.
 */
async function fontPreloads() {
  const files = await readdir(resolve(dist, 'assets'))
  return files
    .filter((file) => file.endsWith('.woff2'))
    .map(
      (file) =>
        `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`,
    )
    .join('\n    ')
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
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

const preloads = await fontPreloads()
if (!preloads) throw new Error('no woff2 in dist/assets; did the font imports change?')

const template = built.replace('</head>', `  ${preloads}\n  </head>`)

for (const page of pages) {
  const body = await render(page.url)

  const html = applyMeta(template, page.meta).replace(
    '<div id="root"></div>',
    `<div id="root">${body}</div>`,
  )

  const out = resolve(dist, page.file)
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, html)
}

// The SSR bundle is a build artefact, not something to deploy.
await rm(resolve(root, 'dist-ssr'), { recursive: true, force: true })

console.log(`prerender: wrote ${pages.length} pages with rendered markup`)
