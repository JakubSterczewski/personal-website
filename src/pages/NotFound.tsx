import { Link } from "react-router-dom";
import { profile } from "../data/portfolio";
import { useDocumentMeta } from "../lib/meta";

export default function NotFound() {
  useDocumentMeta(`Not found - ${profile.name}`, "This page does not exist.");
  return (
    <main className="grid min-h-[70vh] place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-xs tracking-[0.2em] text-jade-500 uppercase">
          404
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-bone-100">
          That page does not exist
        </h1>
        <Link
          to="/"
          className="mt-7 inline-block rounded-md bg-bone-100 px-5 py-2.5 text-sm font-medium text-ink-950 transition-colors hover:bg-white"
        >
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
