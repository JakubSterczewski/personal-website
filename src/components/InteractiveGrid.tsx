import { useEffect, useRef } from "react";

/**
 * Two stacked grids: a base layer that is always faintly visible, and a
 * brighter layer revealed only inside a soft radius around the pointer.
 *
 * The pointer position is written straight to CSS custom properties inside a
 * rAF callback, so moving the mouse never triggers a React render. Falls back
 * to the static base grid on touch devices and for prefers-reduced-motion.
 */
export default function InteractiveGrid({
  className = "",
}: {
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const layer = glow.current;
    if (!el || !layer) return;

    const fine = window.matchMedia("(pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || calm.matches) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    let visible = false;

    const paint = () => {
      frame = 0;
      // Set on the root so every layer inherits the same centre.
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      layer.style.opacity = visible ? "1" : "0";
    };

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
      // Only light up while the pointer is actually over the hero.
      visible = y >= 0 && y <= rect.height;
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onLeave = () => {
      visible = false;
      if (!frame) frame = requestAnimationFrame(paint);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={root}
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{ "--mx": "50%", "--my": "30%" } as React.CSSProperties}
    >
      {/* Base grid - faint, always there, fading out towards the bottom. The
          mask lives in index.css so a phone can be given a cheaper one. */}
      <div className="bg-grid grid-base absolute inset-0" />

      {/* Highlight grid - same lines, brighter, clipped to a disc at the
          cursor. `grid-glow` hides it on touch devices, where the effect
          above has already bailed out: without a fine pointer this layer can
          never light up, but it would still cost a composited layer and a
          radial mask on every paint of the hero. */}
      <div
        ref={glow}
        className="grid-glow absolute inset-0 opacity-0 transition-opacity duration-500"
        style={
          {
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(260px circle at var(--mx) var(--my), black 0%, rgba(0,0,0,0.45) 40%, transparent 72%)",
            WebkitMaskImage:
              "radial-gradient(260px circle at var(--mx) var(--my), black 0%, rgba(0,0,0,0.45) 40%, transparent 72%)",
          } as React.CSSProperties
        }
      />

      {/* A very soft warm-up of the background itself, same centre. Hidden on
          touch alongside the highlight layer: with no cursor it is a static
          smudge that the jade wash behind the headline already provides, and
          one fewer layer under the entrance animation. */}
      <div
        className="grid-warm absolute inset-0"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx) var(--my), rgba(53,164,122,0.05), transparent 70%)",
        }}
      />
    </div>
  );
}
