"use client";

import { photoSrc, photoSrcSet, type PhotoDef } from "@/lib/photos";
import type { Lang } from "@/lib/types";

/**
 * Responsive built-in brand photo. `eager` is for the first screen only (LCP);
 * everything else is lazy. Plain <img> keeps the pre-generated WebP srcsets.
 *
 * Client component on purpose: React writes a preload hint for every non-lazy
 * image rendered in a server component into the route's prefetch payload, which
 * Next.js replays on every page that prefetches that route (downloading the
 * image where it is not shown). Here the image still gets its preload in the
 * page's own HTML, but no hint in the prefetch payload. See EagerImage.
 */
export function Photo({
  p,
  lang,
  sizes,
  ratio,
  eager = false,
  className,
  decorative = false,
}: {
  p: PhotoDef;
  lang: Lang;
  sizes: string;
  ratio?: string;
  eager?: boolean;
  className?: string;
  decorative?: boolean;
}) {
  return (
    <img
      className={className}
      src={photoSrc(p)}
      srcSet={photoSrcSet(p)}
      sizes={sizes}
      width={p.width}
      height={p.height}
      alt={decorative ? "" : p.alt[lang]}
      aria-hidden={decorative ? true : undefined}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={eager ? "high" : undefined}
      style={{ aspectRatio: ratio, objectPosition: p.position }}
    />
  );
}
