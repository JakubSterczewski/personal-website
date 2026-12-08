import { useEffect, useState } from 'react'
import { Github, Linkedin, Menu, X } from 'lucide-react'
import { profile } from '../data/portfolio'

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#archive', label: 'Archive' },
  { href: '#coursework', label: 'Coursework' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

/**
 * Brand mark. Replace the inline monogram with:
 *   <img src="/logo.svg" alt="" className="h-7 w-7" />
 * once you drop your logo into /public.
 */
function Logo() {
  return (
    <span className="grid h-7 w-7 place-items-center rounded-md border border-white/12 bg-white/[0.04] font-mono text-[11px] font-medium text-bone-100">
      JS
    </span>
  )
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled ? 'border-b border-white/8 bg-ink-950/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 md:px-10">
        <a href="#top" className="flex items-center gap-3">
          <Logo />
          <span className="text-sm font-medium tracking-tight text-bone-100">{profile.name}</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-md px-3 py-2 text-sm text-bone-500 transition-colors hover:text-bone-100"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hidden h-9 w-9 place-items-center rounded-md text-bone-500 transition-colors hover:bg-white/5 hover:text-bone-100 sm:grid"
          >
            <Github size={17} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hidden h-9 w-9 place-items-center rounded-md text-bone-500 transition-colors hover:bg-white/5 hover:text-bone-100 sm:grid"
          >
            <Linkedin size={17} />
          </a>
          <a
            href="#contact"
            className="hidden rounded-md border border-white/12 bg-white/[0.04] px-3.5 py-2 text-sm font-medium text-bone-100 transition-colors hover:border-white/20 hover:bg-white/[0.08] sm:block"
          >
            Get in touch
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-9 w-9 place-items-center rounded-md text-bone-300 hover:bg-white/5 md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-white/8 bg-ink-950/95 px-6 py-3 backdrop-blur-xl md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-sm text-bone-300"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
