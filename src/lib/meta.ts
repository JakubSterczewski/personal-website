import { useEffect } from 'react'

/**
 * Keeps the tab title and the social meta tags in step with the current route.
 * The static HTML already carries them for crawlers; this covers client-side
 * navigation.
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
