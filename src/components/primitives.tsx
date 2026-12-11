import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import TechIcon from "./TechIcon";

/** The one easing curve the whole site moves on. */
export const EASE = [0.22, 1, 0.36, 1] as const;

/** Vertical rhythm shared by every section below the hero. */
export const SECTION_RHYTHM = "pt-16 pb-16 lg:pt-20 lg:pb-20";

/** Section wrapper with a consistent max width and rhythm. */
export function Section({
  id,
  children,
  className = "",
  padding = "py-24 lg:py-32",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Vertical rhythm override - the section right under the hero sits tighter. */
  padding?: string;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 px-6 md:px-10 ${padding} ${className}`}
    >
      <div className="mx-auto w-full max-w-7xl">{children}</div>
    </section>
  );
}

/** Optional eyebrow + heading + optional lead paragraph. */
export function SectionHeader({
  index,
  title,
  lead,
}: {
  index?: string;
  title: string;
  lead?: string;
}) {
  return (
    // The header rises in with the cards below it, rather than standing still
    // while they move.
    <Reveal className="mb-12 block max-w-2xl">
      {index && (
        <span className="font-mono text-xs tracking-[0.2em] text-jade-500 uppercase">
          {index}
        </span>
      )}
      <h2
        className={`text-3xl font-semibold tracking-tight text-bone-100 md:text-4xl ${
          index ? "mt-3" : ""
        }`}
      >
        {title}
      </h2>
      {lead && (
        <p className="mt-4 text-[15px] leading-relaxed text-bone-500">{lead}</p>
      )}
    </Reveal>
  );
}

/** Fade + lift on scroll into view. Fires once, short distance, no bounce. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Monospace tech tag with the technology's own glyph. */
export function Tag({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-white/8 bg-white/[0.03] px-2 py-1 font-mono text-[11px] tracking-tight text-bone-500">
      <span className="text-bone-300">
        <TechIcon name={name} size={11} />
      </span>
      {name}
    </span>
  );
}

/**
 * Trailing arrow that marks something as a link out. Lives on a `group`
 * parent, and leans away from it on hover.
 */
export function OpensExternally({
  size = 14,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <ArrowUpRight
      size={size}
      className={`shrink-0 text-bone-600 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-bone-100 ${className}`}
    />
  );
}

/**
 * Quiet square control for a bare icon - a social link, a pager arrow. A class
 * string rather than a component, because the callers are a mix of `a` and
 * `button` and each picks its own size.
 */
export const ICON_BUTTON =
  "place-items-center rounded-md transition-colors hover:bg-white/5 hover:text-bone-100";

/** Titled card. The default wrapper for anything that is not loose prose. */
export function Panel({
  title,
  icon,
  level = 2,
  children,
  className = "",
}: {
  title: string;
  icon?: ReactNode;
  /** Heading level, so a card nested under a section heading can step down. */
  level?: 2 | 3;
  children: ReactNode;
  className?: string;
}) {
  const Heading = `h${level}` as const;
  return (
    <section
      className={`rounded-xl border border-white/8 bg-ink-850 p-6 ${className}`}
    >
      <Heading className="mb-5 flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-bone-600 uppercase">
        {icon}
        {title}
      </Heading>
      {children}
    </section>
  );
}
