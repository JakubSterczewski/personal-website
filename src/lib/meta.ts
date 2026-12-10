import { useEffect } from 'react'

/**
 * Keeps the tab title and the social meta tags in step with the current route.
 *
 * `scripts/prerender.mjs` writes the same values into the static HTML, so a
 * crawler sees them before any JavaScript runs; this only covers what changes
 * once the app has taken over and the visitor navigates client-side.
 */
export function useDocumentMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title
    const set = (selector: string, value: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector)
      if (el) el.content = value
    }
    set('meta[name="description"]', description)
    set('meta[property="og:title"]', title)
    set('meta[property="og:description"]', description)
  }, [title, description])
}
