/**
 * Writes one real HTML file per project route into dist/.
 *
 * Without this every route would share index.html's title and description,
 * so a pasted project link would unfurl as the home page and a search result
 * would show the wrong text. A direct hit on /projects/<id> also lands on a
 * real file, so these paths need no SPA rewrite rule.
 *
 * Runs under Node's type stripping (see the build script), which is what lets
 * it import the app's own data instead of re-deriving it.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { projects } from '../src/pages/projects/index.ts'
import { projectMeta } from '../src/lib/seo.ts'

const dist = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'dist')

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

const template = await readFile(resolve(dist, 'index.html'), 'utf8')

for (const project of projects) {
  const meta = projectMeta(project)
  const title = escapeHtml(meta.title)
  const description = escapeHtml(meta.description)

  const html = template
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

  const out = resolve(dist, 'projects', project.id, 'index.html')
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, html)
}

console.log(`prerender: wrote ${projects.length} project pages`)
