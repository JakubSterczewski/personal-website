/**
 * Writes one real HTML file per project route into dist/.
 *
 * The app is a client-side SPA, so every route would otherwise share
 * index.html's title and description. Here each project gets a file with its
 * own <title>, description and Open Graph tags — which is what a recruiter
 * sees in a search result, and what Slack or LinkedIn renders when the link is
 * pasted. The React app still takes over on load; this only fixes what
 * crawlers and link unfurlers read before any JavaScript runs.
 *
 * It also means a direct hit on /projects/<id> serves a real file, so the
 * server does not even need an SPA rewrite rule for these paths.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/**
 * Reads the project list out of the data file without compiling TypeScript:
 * we only need `id`, `title`, `hook`, `image` and the first few stack entries.
 */
async function readProjects() {
  const source = await readFile(resolve(root, 'src/data/portfolio.ts'), 'utf8')
  const body = source.slice(
    source.indexOf('export const projects'),
    source.indexOf('export interface CourseRepo'),
  )

  const projects = []
  for (const block of body.split(/\n  \{\n/).slice(1)) {
    const id = block.match(/id: '([^']+)'/)?.[1]
    // Entries whose text contains an apostrophe are written with double
    // quotes in the data file, so accept either delimiter.
    const title = block.match(/title: (?:'(.+?)'|"(.+?)"),\n/)?.slice(1).find(Boolean)
    const hook = block.match(/hook:\s*\n?\s*(?:'(.+?)'|"(.+?)"),\n/s)?.slice(1).find(Boolean)
    const image = block.match(/image: '([^']+)'/)?.[1]
    const stack = block.match(/stack: \[([^\]]+)\]/s)?.[1]
    if (!id || !title || !hook) continue

    const tech = (stack ?? '')
      .split(',')
      .map((s) => s.trim().replace(/^'|'$/g, ''))
      .filter(Boolean)
      .slice(0, 4)

    projects.push({
      id,
      title: title.replace(/\\'/g, "'"),
      hook: hook.replace(/\\'/g, "'"),
      image,
      tech,
    })
  }
  return projects
}

const template = await readFile(resolve(dist, 'index.html'), 'utf8')
const projects = await readProjects()

if (projects.length === 0) {
  console.error('prerender: parsed no projects — leaving dist/ untouched')
  process.exit(1)
}

for (const project of projects) {
  const title = escapeHtml(`${project.title} — Jakub Sterczewski`)
  const description = escapeHtml(
    project.tech.length
      ? `${project.hook} Built with ${project.tech.join(', ')}.`
      : project.hook,
  )
  const image = project.image ?? '/thumbs/LYOAIZwsDiQ.jpg'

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
      `<meta property="og:image" content="${image}" />`,
    )

  const out = resolve(dist, 'projects', project.id, 'index.html')
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, html)
}

console.log(`prerender: wrote ${projects.length} project pages`)
