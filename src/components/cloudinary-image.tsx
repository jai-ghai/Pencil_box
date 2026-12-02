"use client";

import Image from "next/image";
import { cloudinaryLoader, isCloudinary } from "@/lib/images";

/**
 * Product photo served straight from Cloudinary (f_auto, q_auto, sized width).
 * The LCP frame is in the server HTML at full opacity, with a matching preload.
 */
export function CloudinaryImage({
  src,
  alt,
  sizes,
  lcp = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  lcp?: boolean;
}) {
  if (!isCloudinary(src)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        width={800}
        height={800}
        decoding={lcp ? "sync" : "async"}
        fetchPriority={lcp ? "high" : "auto"}
        loading={lcp ? "eager" : "lazy"}
        className={lcp ? "pb-lcp" : undefined}
      />
    );
  }
  if (lcp) {
    return (
      <Image
        loader={cloudinaryLoader}
        src={src}
        alt={alt}
        width={800}
        height={800}
        sizes={sizes}
        preload
        fetchPriority="high"
        decoding="sync"
        className="pb-lcp"
      />
    );
  }
  return (
    <Image
      loader={cloudinaryLoader}
      src={src}
      alt={alt}
      width={800}
      height={800}
      sizes={sizes}
      loading="eager"
      decoding="async"
    />
  );
}
