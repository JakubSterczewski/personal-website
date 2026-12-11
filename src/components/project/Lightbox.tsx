import { useEffect } from "react";
import { motion } from "../../lib/motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

/**
 * Full-size view of one gallery still. Closes on Escape, on the backdrop and
 * on the button; arrow keys step through the rest of the gallery.
 */
export default function Lightbox({
  images,
  index,
  title,
  onClose,
  onStep,
}: {
  images: string[];
  index: number;
  title: string;
  onClose: () => void;
  onStep: (delta: number) => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    // The page behind must not scroll while the overlay is up.
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose, onStep]);

  // No backdrop blur here: blurring a full-screen layer over a playing video
  // iframe is what made opening a shot stutter.
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} - screenshot ${index + 1} of ${images.length}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/96 p-3 sm:p-6"
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-ink-900/80 text-bone-300 transition-colors hover:border-white/25 hover:text-bone-100"
      >
        <X size={18} />
      </button>

      {images.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onStep(-1);
            }}
            aria-label="Previous screenshot"
            className="absolute left-3 grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-ink-900/80 text-bone-300 transition-colors hover:border-white/25 hover:text-bone-100 sm:left-6"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onStep(1);
            }}
            aria-label="Next screenshot"
            className="absolute right-3 grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-ink-900/80 text-bone-300 transition-colors hover:border-white/25 hover:text-bone-100 sm:right-6"
          >
            <ArrowRight size={18} />
          </button>
        </>
      )}

      <motion.img
        key={images[index]}
        src={images[index]}
        alt={`${title} screenshot`}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] max-w-[94vw] rounded-xl border border-white/10 object-contain"
      />

      {images.length > 1 && (
        <span className="absolute bottom-5 font-mono text-[11px] text-bone-500">
          {index + 1} / {images.length}
        </span>
      )}
    </motion.div>
  );
}
