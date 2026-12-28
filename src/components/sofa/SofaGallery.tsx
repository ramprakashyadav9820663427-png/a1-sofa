"use client";

import { useState } from "react";
import Image from "next/image";
import { ZoomIn, X } from "lucide-react";

interface SofaGalleryProps {
  images: string[];
  name: string;
}

export default function SofaGallery({ images, name }: SofaGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [failed, setFailed] = useState<Record<number, boolean>>({});

  const activeImage = images[activeIndex];
  const isCurrentBroken = !activeImage || failed[activeIndex];

  return (
    <div className="space-y-4">
      {/* Main Image Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border-warm bg-cream-soft">
        {!isCurrentBroken ? (
          <>
            <Image
              src={activeImage}
              alt={`${name} — view ${activeIndex + 1}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover transition-transform duration-500 hover:scale-105 cursor-zoom-in"
              onClick={() => setZoomOpen(true)}
              onError={() =>
                setFailed((prev) => ({ ...prev, [activeIndex]: true }))
              }
            />
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label="Zoom image"
              className="absolute bottom-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-espresso/80 text-cream backdrop-blur-sm hover:bg-gold hover:text-espresso transition-colors cursor-pointer"
            >
              <ZoomIn className="h-5 w-5" />
            </button>
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-cream-soft via-[#ede2d0] to-[#dfd0b8] p-8 text-center">
            <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-cream/80 font-display text-2xl font-bold text-espresso">
              A1
            </span>
            <p className="font-display text-2xl font-semibold text-espresso">
              {name}
            </p>
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative aspect-[4/3] overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
                idx === activeIndex
                  ? "border-gold ring-2 ring-gold/30"
                  : "border-border-warm opacity-75 hover:opacity-100"
              }`}
              aria-label={`View photo ${idx + 1}`}
            >
              {!failed[idx] ? (
                <Image
                  src={src}
                  alt={`${name} thumbnail ${idx + 1}`}
                  fill
                  sizes="120px"
                  className="object-cover"
                  onError={() => setFailed((prev) => ({ ...prev, [idx]: true }))}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-cream-soft text-xs font-semibold text-espresso-muted">
                  A1
                </div>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Zoom Modal */}
      {zoomOpen && !isCurrentBroken && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/90 p-4 backdrop-blur-sm"
          onClick={() => setZoomOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoom view"
            className="absolute right-5 top-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-cream/15 text-cream hover:bg-gold hover:text-espresso transition-colors cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>

          <div
            className="relative h-[80vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={activeImage}
              alt={`${name} zoomed`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}