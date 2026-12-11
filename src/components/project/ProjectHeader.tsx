import { ArrowLeft, Briefcase, Lock, User } from "lucide-react";
import { Link } from "react-router-dom";
import type { ProjectMeta } from "../../data/projects";
import { formatPeriod } from "../../lib/period";
import { availability } from "../links";
import { OpensExternally, Tag } from "../primitives";

/**
 * Static chip for a fact about the project. Deliberately not styled like the
 * link buttons next to it - dashed and muted, so nobody tries to click it.
 */
function Fact({
  icon: Icon,
  children,
}: {
  icon: typeof Lock;
  children: string;
}) {
  return (
    <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-white/10 px-3.5 py-2 font-mono text-[12px] text-bone-600">
      <Icon size={13} />
      {children}
    </span>
  );
}

export default function ProjectHeader({ project }: { project: ProjectMeta }) {
  const links = availability(project);

  return (
    <>
      <Link
        to={project.featured ? "/#work" : "/#archive"}
        className="inline-flex items-center gap-2 font-mono text-[12px] text-bone-600 transition-colors hover:text-bone-100"
      >
        <ArrowLeft size={14} />
        All work
      </Link>

      <header className="mt-8 max-w-4xl">
        <h1 className="text-[2.1rem] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-bone-100 sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-5 max-w-3xl text-[17px] leading-relaxed text-bone-300">
          {project.hook}
        </p>
        <p className="mt-4 font-mono text-[12px] text-bone-600">
          {formatPeriod(project)}
        </p>
      </header>

      {/* Bare chips - each one already carries its own border, so a card
          around them would be a box inside a box. */}
      <div className="mt-6 flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <Tag key={s} name={s} />
        ))}
      </div>

      {/* The links sit here, where people look for them, rather than at the
          bottom of the page. The two chips after them answer the questions the
          links leave open: can I read the code, and who was this built for.
          They are independent - a commission can be public, a personal project
          can be closed - so neither chip looks at the other's field. */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {links.map(({ key, label, icon: Icon, href }) => (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-[13.5px] font-medium text-bone-100 transition-colors hover:border-white/22 hover:bg-white/[0.08]"
          >
            <Icon size={14} className="text-jade-400" />
            {label}
            <OpensExternally size={13} />
          </a>
        ))}
        {!project.links.github && <Fact icon={Lock}>Private source</Fact>}
        {project.context ? (
          <Fact icon={Briefcase}>Client work</Fact>
        ) : (
          <Fact icon={User}>Personal project</Fact>
        )}
      </div>
    </>
  );
}
