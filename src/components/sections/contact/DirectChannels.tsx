import { useState } from "react";
import { Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../../../data/portfolio";
import { OpensExternally } from "../../primitives";

const ROW =
  "group flex items-center rounded-lg border border-white/8 bg-ink-850 px-4 py-3.5 transition-colors hover:border-white/18";

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          window.location.href = `mailto:${profile.email}`;
        }
      }}
      className={`${ROW} w-full justify-between gap-4 text-left`}
    >
      <span className="flex min-w-0 items-center gap-3">
        <Mail size={15} className="shrink-0 text-jade-500" />
        <span className="truncate font-mono text-[13px] text-bone-300">
          {profile.email}
        </span>
      </span>
      <span className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-bone-600 group-hover:text-bone-300">
        {copied ? (
          <Check size={13} className="text-jade-400" />
        ) : (
          <Copy size={13} />
        )}
        {copied ? "Copied" : "Copy"}
      </span>
    </button>
  );
}

/** Email, profiles and the plain facts - the alternative to the form. */
export default function DirectChannels() {
  return (
    <>
      <CopyEmail />

      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className={`${ROW} gap-3`}
        >
          <Github size={15} className="shrink-0 text-bone-500" />
          <span className="font-mono text-[13px] text-bone-300">
            JakubSterczewski
          </span>
          <OpensExternally className="ml-auto" />
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className={`${ROW} gap-3`}
        >
          <Linkedin size={15} className="shrink-0 text-bone-500" />
          <span className="font-mono text-[13px] text-bone-300">
            in/jakubsterczewski
          </span>
          <OpensExternally className="ml-auto" />
        </a>
      </div>

      <dl className="mt-8 space-y-4 border-t border-white/8 pt-6 text-[13.5px]">
        <div className="flex justify-between gap-4">
          <dt className="text-bone-600">Based in</dt>
          <dd className="text-bone-300">{profile.location}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-bone-600">Working in</dt>
          <dd className="text-right text-bone-300">Polish · English</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-bone-600">Open to</dt>
          <dd className="text-right text-bone-300">Employment · Freelance</dd>
        </div>
      </dl>
    </>
  );
}
