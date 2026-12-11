import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { motion } from "../../../lib/motion";
import { AlertCircle, ArrowRight, Check, Loader2 } from "lucide-react";
import { profile } from "../../../data/portfolio";
import { WEB3FORMS_ACCESS_KEY, hasContactFormKey } from "../../../data/contact";
import { EASE } from "../../primitives";

type State = "idle" | "sending" | "sent" | "error";
type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

/** Deliberately loose: one @, something either side, a dot in the domain. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData): Errors {
  const value = (key: string) => String(data.get(key) ?? "").trim();
  const errors: Errors = {};

  if (!value("name")) errors.name = "Tell me who you are.";

  const email = value("email");
  if (!email) errors.email = "I need an address to reply to.";
  else if (!EMAIL.test(email))
    errors.email = "That is not a valid email address.";

  if (!value("subject")) errors.subject = "One line on what this is about.";

  const message = value("message");
  if (!message) errors.message = "The message is empty.";
  else if (message.length < 10) errors.message = "A sentence or two, please.";

  return errors;
}

function FieldError({ message }: { message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2, ease: EASE }}
          className="overflow-hidden text-[12px] text-red-400"
        >
          <span className="mt-1.5 block">{message}</span>
        </motion.p>
      )}
    </AnimatePresence>
  );
}

/** Outcome banner below the submit row. */
function Notice({
  tone,
  children,
}: {
  tone: "ok" | "bad" | "muted";
  children: React.ReactNode;
}) {
  const skin =
    tone === "ok"
      ? "border-jade-500/30 bg-jade-500/8 text-bone-200"
      : tone === "bad"
        ? "border-red-500/30 bg-red-500/8 text-bone-200"
        : "border-white/8 bg-white/[0.02] text-bone-500";

  return (
    <motion.div
      initial={{ opacity: 0, y: -6, height: 0 }}
      animate={{ opacity: 1, y: 0, height: "auto" }}
      exit={{ opacity: 0, y: -6, height: 0 }}
      transition={{ duration: 0.3, ease: EASE }}
      className="overflow-hidden"
    >
      <div
        className={`mt-5 flex items-start gap-2.5 rounded-lg border px-4 py-3 text-[13px] leading-relaxed ${skin}`}
      >
        {children}
      </div>
    </motion.div>
  );
}

function MailLink() {
  return (
    <a
      className="underline decoration-white/25 underline-offset-2"
      href={`mailto:${profile.email}`}
    >
      {profile.email}
    </a>
  );
}

const FIELD =
  "w-full rounded-lg border bg-ink-900 px-3.5 py-2.5 text-[14px] text-bone-100 placeholder:text-bone-600 transition-colors focus:outline-none";
const LABEL =
  "mb-2 block font-mono text-[11px] tracking-wide text-bone-600 uppercase";

const fieldClass = (invalid?: string) =>
  `${FIELD} ${invalid ? "border-red-500/70 focus:border-red-400" : "border-white/8 focus:border-jade-600"}`;

export default function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [errors, setErrors] = useState<Errors>({});

  const configured = hasContactFormKey();

  // The visitor-facing notice stays generic; the reason belongs in the console.
  useEffect(() => {
    if (!configured && import.meta.env.DEV) {
      console.warn(
        "[contact] VITE_WEB3FORMS_ACCESS_KEY is not set - the form falls back to the email address. Add it to .env.local and restart the dev server.",
      );
    }
  }, [configured]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Nothing is cleared on a failure - the fields keep whatever was typed.
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setState("idle");
      form
        .querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)
        ?.focus();
      return;
    }

    // Without a key there is nowhere to post - say so rather than sit silent.
    if (!configured) {
      setState("error");
      return;
    }

    setState("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      form.reset();
    } catch {
      setState("error");
    }
  }

  /** Clears a field's error as soon as it is edited, never adds one mid-typing. */
  function clearError(key: keyof Errors) {
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-xl border border-white/8 bg-ink-850 p-6 sm:p-7"
    >
      <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
      {/* Honeypot: bots fill it, humans never see it. */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={LABEL}>Name</span>
          <input
            name="name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            onChange={() => clearError("name")}
            className={fieldClass(errors.name)}
            placeholder="Your name"
          />
          <FieldError message={errors.name} />
        </label>
        <label className="block">
          <span className={LABEL}>Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            onChange={() => clearError("email")}
            className={fieldClass(errors.email)}
            placeholder="you@company.com"
          />
          <FieldError message={errors.email} />
        </label>
      </div>

      <label className="mt-4 block">
        <span className={LABEL}>Subject</span>
        <input
          name="subject"
          aria-invalid={Boolean(errors.subject)}
          onChange={() => clearError("subject")}
          className={fieldClass(errors.subject)}
          placeholder="What this is about"
        />
        <FieldError message={errors.subject} />
      </label>

      <label className="mt-4 block">
        <span className={LABEL}>Message</span>
        <textarea
          name="message"
          rows={5}
          aria-invalid={Boolean(errors.message)}
          onChange={() => clearError("message")}
          className={`${fieldClass(errors.message)} resize-y`}
          placeholder="The role, the project, or whatever brought you here."
        />
        <FieldError message={errors.message} />
      </label>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={state === "sending"}
          className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-bone-100 px-5 py-3 text-[14px] font-medium text-ink-950 transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-55 sm:w-auto"
        >
          {state === "sending" ? (
            <>
              <Loader2 size={15} className="animate-spin" />
              Sending…
            </>
          ) : (
            <>
              Send message
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </>
          )}
        </button>

        <p className="font-mono text-[11.5px] text-bone-600">
          Usually replies within 24 hours
        </p>
      </div>

      <AnimatePresence initial={false}>
        {state === "sent" && (
          <Notice key="sent" tone="ok">
            <Check size={15} className="mt-px shrink-0 text-jade-400" />
            <span>
              Message sent - thanks. I'll reply to the address you gave, usually
              within a day.
            </span>
          </Notice>
        )}

        {state === "error" && (
          <Notice key="error" tone="bad">
            <AlertCircle size={15} className="mt-px shrink-0 text-red-400" />
            <span>
              Sending failed, and nothing you typed was lost. Try again, or
              email me at <MailLink />.
            </span>
          </Notice>
        )}

        {!configured && state === "idle" && (
          <Notice key="unconfigured" tone="muted">
            <AlertCircle size={15} className="mt-px shrink-0 text-bone-600" />
            <span>
              This form is not live yet - the quickest way to reach me is{" "}
              <MailLink />.
            </span>
          </Notice>
        )}
      </AnimatePresence>
    </form>
  );
}
