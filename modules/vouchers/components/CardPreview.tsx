"use client";

import { useEffect, useState } from "react";

/** Voucher preview that follows the form: waits for typing to pause and keeps the last image until the next one has loaded. */
export function CardPreview({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  const [wanted, setWanted] = useState(src);
  const [shown, setShown] = useState(src);

  useEffect(() => {
    const t = setTimeout(() => setWanted(src), 450);
    return () => clearTimeout(t);
  }, [src]);

  useEffect(() => {
    if (wanted === shown) return;
    const img = new Image();
    img.onload = () => setShown(wanted);
    img.src = wanted;
    return () => { img.onload = null; };
  }, [wanted, shown]);

  return (
    <figure className="ed-voucher-preview" data-loading={wanted !== shown || undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={shown} width={992} height={699} alt={alt} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
