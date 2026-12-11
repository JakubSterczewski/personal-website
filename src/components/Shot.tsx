import { SHOTS } from '../data/shots'

/**
 * A screenshot, in the narrowest WebP the viewport actually needs.
 *
 * The originals are 1268-1568 px wide, and before this every phone
 * downloaded all of one -- 138 kB to fill a card about 360 px across. The
 * 480 px WebP for that card is 19 kB.
 *
 * The JPEG stays as the `img` src, so anything without WebP still gets a
 * picture, and `scripts/images.mjs` keeps the variants in step. An image
 * with no manifest entry -- added but not yet processed -- renders as a
 * plain `img` rather than breaking.
 */
export default function Shot({
  src,
  alt,
  sizes,
  className,
  eager = false,
}: {
  src: string
  alt: string
  /** What width this will be displayed at, so the browser can choose. */
  sizes: string
  className?: string
  /** Set on an image that is visible without scrolling. */
  eager?: boolean
}) {
  const shot = SHOTS[src]

  const img = (
    <img
      src={src}
      alt={alt}
      // Intrinsic size, so the box is reserved before the bytes arrive and
      // nothing below it jumps.
      width={shot?.width}
      height={shot?.height}
      loading={eager ? 'eager' : 'lazy'}
      // Lowercase and spread: React 18 does not know the camelCase prop and
      // drops it with a warning. React 19 adds `fetchPriority` proper.
      {...(eager ? ({ fetchpriority: 'high' } as Record<string, string>) : null)}
      decoding="async"
      className={className}
    />
  )

  if (!shot) return img

  return (
    // `contents` keeps the picture element out of the layout entirely, so the
    // img still answers to whatever the parent sizes it with.
    <picture className="contents">
      <source
        type="image/webp"
        sizes={sizes}
        srcSet={shot.variants.map((v) => `${v.src} ${v.width}w`).join(', ')}
      />
      {img}
    </picture>
  )
}
