"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { TileVariant } from "@/data/property";

interface PhotoTileProps {
  caption: string;
  variant: TileVariant;
  image?: string;
}

export default function PhotoTile({ caption, variant, image }: PhotoTileProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const gradient =
    variant === "forest"
      ? "linear-gradient(135deg, var(--color-forest-light) 0%, var(--color-forest) 100%)"
      : "linear-gradient(135deg, var(--color-gold-light) 0%, var(--color-gold) 100%)";

  return (
    <>
      <button
        type="button"
        onClick={() => image && setIsOpen(true)}
        disabled={!image}
        aria-label={image ? `View ${caption} fullscreen` : undefined}
        className={`relative h-24 sm:h-28 w-full overflow-hidden rounded-lg text-left ${
          image ? "cursor-zoom-in" : "cursor-default"
        }`}
        style={{ background: gradient }}
      >
        {image ? (
          <Image
            src={image}
            alt={caption}
            fill
            sizes="(max-width: 640px) 50vw, 352px"
            className="object-cover transition-transform duration-300 hover:scale-105"
          />
        ) : (
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #fff 0px, #fff 1px, transparent 1px, transparent 12px)",
            }}
          />
        )}
        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/70 to-transparent" />
        <span className="absolute bottom-1.5 left-2 right-2 text-[9px] sm:text-[10px] font-bold uppercase tracking-wide text-white">
          {caption}
        </span>
      </button>

      {isOpen && image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-3 sm:p-6"
          onClick={() => setIsOpen(false)}
        >
          <button
            type="button"
            aria-label="Close image"
            onClick={() => setIsOpen(false)}
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-3xl leading-none text-white transition hover:bg-white/25"
          >
            &times;
          </button>
          <div
            className="relative h-full w-full"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={image}
              alt={caption}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>
        </div>
      )}
    </>
  );
}
