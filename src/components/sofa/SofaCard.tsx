"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Ruler, Sparkles } from "lucide-react";
import type { Sofa } from "@/types";
import { useLanguage } from "@/context/LanguageContext";

interface SofaCardProps {
  sofa: Sofa;
}

export default function SofaCard({ sofa }: SofaCardProps) {
  const { lang, t } = useLanguage();
  const [imgError, setImgError] = useState(false);

  const primaryImage = sofa.images[0];
  const priceText =
    sofa.startingPriceNpr !== null
      ? `Rs. ${sofa.startingPriceNpr.toLocaleString("en-NP")}`
      : sofa.priceLabel[lang];

  return (
    <article className="showroom-card group flex flex-col overflow-hidden rounded-2xl">
      {/* Image Area */}
      <Link
        href={`/sofa/${sofa.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-cream-soft"
      >
        {primaryImage && !imgError ? (
          <Image
            src={primaryImage}
            alt={sofa.name[lang]}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-cream-soft via-[#ede2d0] to-[#dfd0b8] p-6 text-center">
            <span className="mb-2 flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-cream/80 font-display text-xl font-bold text-espresso">
              A1
            </span>
            <p className="font-display text-lg font-semibold text-espresso">
              {sofa.name[lang]}
            </p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-espresso-muted">
              {t.categories.items[sofa.category]}
            </p>
          </div>
        )}

        {/* Top Luxury Badges */}
        <div className="absolute left-3 top-3 right-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-espresso/85 px-3 py-1 text-[11px] font-medium text-cream backdrop-blur-sm">
            {t.categories.items[sofa.category]}
          </span>
          {sofa.customizable && (
            <span className="inline-flex items-center gap-1 rounded-full bg-gold/95 px-2.5 py-1 text-[11px] font-semibold text-espresso shadow-sm">
              <Sparkles className="h-3 w-3" />
              {t.featured.customizable}
            </span>
          )}
        </div>
      </Link>

      {/* Content Area */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <Link href={`/sofa/${sofa.slug}`} className="group/title">
            <h3 className="font-display text-2xl font-semibold leading-snug text-espresso transition-colors group-hover/title:text-gold-dark">
              {sofa.name[lang]}
            </h3>
          </Link>
        </div>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-espresso-muted">
          {sofa.shortDescription[lang]}
        </p>

        {/* Dimensions & Color Swatches */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border-warm/80 pt-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-espresso-light">
            <Ruler className="h-3.5 w-3.5 text-gold-dark" />
            {sofa.standardSizeInches.length}&quot; × {sofa.standardSizeInches.depth}&quot;
          </span>

          <div className="flex items-center gap-1.5" aria-label="Available colours">
            {sofa.colors.map((color) => (
              <span
                key={color.hex}
                title={color.name[lang]}
                className="h-4 w-4 rounded-full border border-espresso/20 shadow-inner ring-1 ring-cream-card"
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>

        {/* Price + Premium CTA */}
        <div className="mt-5 flex items-center justify-between gap-3 pt-1">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-espresso-muted">
              {lang === "ne" ? "सुरुवाती मूल्य" : "Starting"}
            </p>
            <p className="text-sm font-semibold text-espresso">{priceText}</p>
          </div>

          <Link
            href={`/sofa/${sofa.slug}`}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-espresso px-5 text-xs font-semibold text-cream transition-all duration-200 hover:bg-gold hover:text-espresso active:scale-95"
          >
            {t.featured.viewDetails}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}