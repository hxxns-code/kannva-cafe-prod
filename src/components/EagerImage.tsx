"use client";

/**
 * Above-the-fold image (lead photos of the About and Gallery pages).
 *
 * This is a client component on purpose. React writes a "preload" hint for every
 * non-lazy image rendered in a *server* component into the route's prefetch
 * payload, and Next.js replays that hint on every page that prefetches the
 * route, so the image would be downloaded (and Chrome would warn about an
 * unused preload) on pages that do not show it. Inside a client boundary the
 * image still gets its preload in this page's own HTML, but no prefetch hint.
 * The same applies to `Photo`, which is a client component for this reason.
 */
export default function EagerImage({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
}: {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading="eager"
      decoding="async"
      fetchPriority="high"
    />
  );
}
