import { useMemo, useState, type ReactNode } from "react";
import { motion } from "../../lib/motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CATEGORY_LABEL, type Category } from "../../data/projects";
import { projects } from "../../pages/projects";
import {
  EASE,
  ICON_BUTTON,
  SECTION_RHYTHM,
  Section,
  SectionHeader,
} from "../primitives";
import ArchiveRow from "./archive/ArchiveRow";

type Filter = "all" | Category;

/** Archive cards per page - three full rows on a wide grid. */
const PER_PAGE = 9;

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "web", label: CATEGORY_LABEL.web },
  { key: "gamedev", label: CATEGORY_LABEL.gamedev },
  { key: "systems", label: CATEGORY_LABEL.systems },
];

/** Arrow control in the pager - same shape as a page number, icon instead. */
function PageButton({
  onClick,
  disabled,
  label,
  children,
}: {
  onClick: () => void;
  disabled: boolean;
  label: string;
  children: ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={`${ICON_BUTTON} grid h-8 w-8 text-bone-500 disabled:pointer-events-none disabled:opacity-35`}
    >
      {children}
    </button>
  );
}

export default function Archive() {
  const [filter, setFilter] = useState<Filter>("all");
  const [page, setPage] = useState(1);
  // Cards rise into view on the first pass; after the first filter or page
  // click they only cross-fade, so nothing slides around under the cursor.
  const [swapped, setSwapped] = useState(false);

  const rest = useMemo(() => projects.filter((p) => !p.featured), []);
  const shown = useMemo(
    () => (filter === "all" ? rest : rest.filter((p) => p.category === filter)),
    [filter, rest],
  );

  const pages = Math.max(1, Math.ceil(shown.length / PER_PAGE));
  // A filter change can leave the old page out of range before the reset lands.
  const current = Math.min(page, pages);
  const visible = shown.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  function pick(next: Filter) {
    setSwapped(true);
    setFilter(next);
    setPage(1);
  }

  function goTo(next: number) {
    setSwapped(true);
    setPage(next);
  }

  return (
    <Section
      id="archive"
      className="border-t border-white/8"
      padding={SECTION_RHYTHM}
    >
      <SectionHeader
        title="Everything else"
        lead="Commissions, side projects, experiments and older work. Smaller in scope than the four above, kept here in full rather than quietly deleted."
      />

      <div className="mb-8 flex flex-wrap gap-1.5">
        {FILTERS.map((f) => {
          const active = filter === f.key;
          const count =
            f.key === "all"
              ? rest.length
              : rest.filter((p) => p.category === f.key).length;
          return (
            <button
              key={f.key}
              onClick={() => pick(f.key)}
              className={`relative rounded-md px-3.5 py-2 text-[13px] transition-colors ${
                active ? "text-ink-950" : "text-bone-500 hover:text-bone-100"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="archive-filter-pill"
                  className="absolute inset-0 rounded-md bg-bone-100"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
              <span className="relative">
                {f.label}
                <span
                  className={`ml-1.5 font-mono text-[10px] ${active ? "text-ink-950/60" : "text-bone-600"}`}
                >
                  {count}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p, i) => (
          <ArchiveRow key={p.id} project={p} reveal={!swapped} index={i} />
        ))}
      </div>

      {pages > 1 && (
        // `layout` slides the pager up to meet a short last page instead of
        // teleporting; the cards themselves never move.
        <motion.nav
          layout
          transition={{ duration: 0.25, ease: EASE }}
          aria-label="Archive pages"
          className="mt-10 flex items-center justify-center gap-1.5"
        >
          <PageButton
            onClick={() => goTo(current - 1)}
            disabled={current === 1}
            label="Previous page"
          >
            <ChevronLeft size={15} />
          </PageButton>

          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              onClick={() => goTo(n)}
              aria-current={n === current ? "page" : undefined}
              className={`h-8 min-w-8 rounded-md px-2 font-mono text-[12px] transition-colors ${
                n === current
                  ? "bg-bone-100 text-ink-950"
                  : "text-bone-500 hover:bg-white/5 hover:text-bone-100"
              }`}
            >
              {n}
            </button>
          ))}

          <PageButton
            onClick={() => goTo(current + 1)}
            disabled={current === pages}
            label="Next page"
          >
            <ChevronRight size={15} />
          </PageButton>
        </motion.nav>
      )}
    </Section>
  );
}
