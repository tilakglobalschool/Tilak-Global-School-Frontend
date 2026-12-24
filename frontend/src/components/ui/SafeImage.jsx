"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

/**
 * SafeImage — Next.js Image with automatic local fallback.
 *
 * Priority:
 *   1. `src`           — primary URL (Cloudinary, API, etc.)
 *   2. `fallbackSrc`   — local /fallback/... path bundled in public/
 *   3. Final empty state (renders nothing — prevents broken img icons)
 *
 * Props:
 *   src          — primary image URL
 *   fallbackSrc  — local fallback path e.g. "/fallback/home/hero.webp"
 *   alt          — alt text
 *   fill         — Next.js fill prop
 *   ...rest      — all other Next.js Image props (sizes, quality, etc.)
 *
 * Resets fallback state when `src` prop changes so newly assigned
 * Admin Panel images are always tried first.
 */
export default function SafeImage({ src, fallbackSrc, alt = "", ...rest }) {
  const [imgSrc,   setImgSrc]   = useState(src || fallbackSrc || "");
  const [hasFailed, setHasFailed] = useState(false);

  // Reset when src prop changes (e.g. admin assigns a new image)
  useEffect(() => {
    setImgSrc(src || fallbackSrc || "");
    setHasFailed(false);
  }, [src, fallbackSrc]);

  const handleError = () => {
    if (!hasFailed && fallbackSrc && imgSrc !== fallbackSrc) {
      setHasFailed(true);
      setImgSrc(fallbackSrc);
    } else {
      // Both primary and fallback failed — render nothing to avoid broken icon
      setImgSrc("");
    }
  };

  if (!imgSrc) return null;

  return (
    <Image
      src={imgSrc}
      alt={alt}
      onError={handleError}
      {...rest}
    />
  );
}
