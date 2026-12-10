import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Github, Linkedin, Menu, X } from 'lucide-react'
import { profile } from '../data/portfolio'
import { Link } from 'react-router-dom'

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

  /* Escape closes the sheet; crossing into the desktop breakpoint drops it too. */
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = () => mq.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onChange)
    return () => {
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onChange)
    }
  }, [open])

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

      <AnimatePresence>
        {open && (
          <>
            {/* Tap-away target. Plain opacity fade — no backdrop-filter, which flickers
                when it animates on top of the bar's own blur. */}
            <motion.button
              type="button"
              aria-hidden
              tabIndex={-1}
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: 'linear' }}
              className="fixed inset-0 top-16 -z-10 cursor-default bg-ink-950/55 md:hidden"
            />

            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{ willChange: 'transform, opacity' }}
              className="px-4 pb-4 md:hidden"
            >
              <div className="overflow-hidden rounded-xl border border-white/10 bg-ink-850 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.8)]">
                <div className="p-1.5">
                  {LINKS.map((l) => (
                    <Link
                      key={l.to}
                      to={l.to}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-3.5 py-3 text-sm text-bone-300 transition-colors hover:bg-white/5 hover:text-bone-100"
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>

                {/* Socials — hidden in the bar on the smallest widths, so surfaced here. */}
                <div className="flex items-center gap-2 border-t border-white/8 p-3 sm:hidden">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] py-2.5 text-[13px] text-bone-300 transition-colors hover:border-white/20 hover:text-bone-100"
                  >
                    <Github size={15} /> GitHub
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] py-2.5 text-[13px] text-bone-300 transition-colors hover:border-white/20 hover:text-bone-100"
                  >
                    <Linkedin size={15} /> LinkedIn
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
