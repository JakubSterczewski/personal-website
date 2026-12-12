import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { profile } from "../../data/portfolio";
import { ICON_BUTTON } from "../primitives";
import MobileMenu from "./MobileMenu";
import SocialLinks from "./SocialLinks";

/** Section anchors on the home route - reachable from a project page too. */
const LINKS = [
  { to: "/#work", label: "Work" },
  { to: "/#archive", label: "Archive" },
  { to: "/#coursework", label: "Coursework" },
  { to: "/#about", label: "About" },
  { to: "/#contact", label: "Contact" },
];

function Logo() {
  return (
    <span className="grid h-7 w-7 place-items-center rounded-md border border-white/12 bg-white/[0.04]">
      {/* 64px for an 18px mark: enough for any pixel density, where the
          866x834 original was a hundred times more image than the slot. */}
      <img
        src="/logo-64.png"
        alt=""
        width={64}
        height={62}
        className="h-[18px] w-[18px] object-contain"
      />
    </span>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Coalesced to one read per frame; scroll events can fire far more often.
    let queued = false;
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        setScrolled(window.scrollY > 24);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? // Frosted glass only from `md` up. A backdrop-filter on a fixed,
            // full-width bar makes the GPU re-blur a snapshot of the page
            // behind it on every scrolled frame, which is what made this bar
            // stutter on phones. Below `md` an almost-opaque fill reads the
            // same and costs nothing.
            "border-b border-white/8 bg-ink-950/95 md:bg-ink-950/80 md:backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 md:px-10">
        <Link to="/" className="flex items-center gap-3">
          <Logo />
          <span className="text-sm font-medium tracking-tight text-bone-100">
            {profile.name}
          </span>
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
          <SocialLinks
            size={17}
            className={`${ICON_BUTTON} hidden h-9 w-9 text-bone-500 sm:grid`}
          />
          <Link
            to="/#contact"
            className="hidden rounded-md border border-white/12 bg-white/[0.04] px-3.5 py-2 text-sm font-medium text-bone-100 transition-colors hover:border-white/20 hover:bg-white/[0.08] sm:block"
          >
            Get in touch
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            className={`${ICON_BUTTON} grid h-9 w-9 text-bone-300 md:hidden`}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && <MobileMenu links={LINKS} onNavigate={() => setOpen(false)} />}
      </AnimatePresence>
    </header>
  );
}
