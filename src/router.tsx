import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

/**
 * Minimal history router — two route shapes, no dependency.
 *
 * `BASE` lets the whole site live in a subdirectory (set `base` in
 * vite.config.ts); every URL we push is prefixed with it, and every path we
 * read has it stripped, so route matching never has to know about it.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

function readPath() {
  const p = window.location.pathname
  const stripped = p.startsWith(BASE) ? p.slice(BASE.length) : p
  return stripped || '/'
}

type NavigateOptions = { replace?: boolean }

const RouterContext = createContext<{
  path: string
  navigate: (to: string, options?: NavigateOptions) => void
}>({ path: '/', navigate: () => {} })

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(readPath)

  useEffect(() => {
    const onPop = () => setPath(readPath())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = useCallback((to: string, options: NavigateOptions = {}) => {
    const [pathname, hash] = to.split('#')
    const next = pathname || '/'
    const url = BASE + next + (hash ? `#${hash}` : '')

    window.history[options.replace ? 'replaceState' : 'pushState']({}, '', url)
    setPath(next)

    // Wait for the new route to paint before moving the viewport.
    requestAnimationFrame(() => {
      if (hash) {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.scrollTo({ top: 0 })
      }
    })
  }, [])

  const value = useMemo(() => ({ path, navigate }), [path, navigate])
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter() {
  return useContext(RouterContext)
}

/** Resolves an app path to a real href, so links work with middle-click. */
export function href(to: string) {
  const [pathname, hash] = to.split('#')
  return BASE + (pathname || '/') + (hash ? `#${hash}` : '')
}

/**
 * Internal link. Renders a real anchor — modifier-clicks and middle-clicks
 * keep their native "open in new tab" behaviour.
 */
export function Link({
  to,
  children,
  className,
  onClick,
  ...rest
}: {
  to: string
  children: ReactNode
  className?: string
  onClick?: () => void
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'>) {
  const { navigate } = useRouter()
  return (
    <a
      href={href(to)}
      className={className}
      onClick={(e) => {
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
          return
        e.preventDefault()
        onClick?.()
        navigate(to)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}

/** Keeps the tab title and meta description in step with the current route. */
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
