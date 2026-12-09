import { useEffect, useState } from 'react'
import { Github, Linkedin, Menu, X } from 'lucide-react'
import { profile } from '../data/portfolio'
import { Link } from '../router'

/** Section anchors on the home route — reachable from a project page too. */
const LINKS = [
  { to: '/#work', label: 'Work' },
  { to: '/#archive', label: 'Archive' },
  { to: '/#coursework', label: 'Coursework' },
  { to: '/#about', label: 'About' },
  { to: '/#contact', label: 'Contact' },
]

/** Brand mark — white logo from /public/logo.png. */
function Logo() {
  return (
    <span className="grid h-7 w-7 place-items-center rounded-md border border-white/12 bg-white/[0.04]">
      <img src="/logo.png" alt="" className="h-[18px] w-[18px] object-contain" />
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
        <Link to="/" className="flex items-center gap-3">
          <Logo />
          <span className="text-sm font-medium tracking-tight text-bone-100">{profile.name}</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-md px-3 py-2 text-sm text-bone-500 transition-colors hover:text-bone-100"
            >
              {l.label}
            </Link>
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
          <Link
            to="/#contact"
            className="hidden rounded-md border border-white/12 bg-white/[0.04] px-3.5 py-2 text-sm font-medium text-bone-100 transition-colors hover:border-white/20 hover:bg-white/[0.08] sm:block"
          >
            Get in touch
          </Link>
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
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-sm text-bone-300"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
