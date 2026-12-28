"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SOFA_CATEGORIES } from "@/data/sofas";
import { useLanguage } from "@/context/LanguageContext";
import type { SofaCategorySlug } from "@/types";

function CategoryCard({
  slug,
  image,
  label,
}: {
  slug: SofaCategorySlug;
  image: string;
  label: string;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link
      href={`/collection?category=${slug}`}
      className="showroom-card group relative flex flex-col overflow-hidden rounded-2xl"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-soft">
        {!imgError ? (
          <Image
            src={image}
            alt={label}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cream-soft via-[#eee3d2] to-[#dfd0b8]">
            <span className="font-display text-2xl font-bold text-espresso/50">
              A1
            </span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/15 to-transparent"
        />
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-cream">
          <span className="font-display text-lg sm:text-xl font-semibold leading-tight">
            {label}
          </span>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream/20 backdrop-blur-sm transition-colors group-hover:bg-gold group-hover:text-espresso">
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function CategoriesSection() {
  const { t } = useLanguage();

  return (
    <section className="bg-cream-soft/60 border-y border-border-warm/80 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
              {t.categories.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-espresso">
              {t.categories.title}
            </h2>
          </div>

          <Link
            href="/collection"
            className="inline-flex min-h-[44px] items-center gap-1.5 self-start sm:self-auto rounded-full border border-espresso/20 bg-cream-card px-5 text-xs sm:text-sm font-semibold text-espresso hover:border-gold transition-colors"
          >
            {t.categories.viewAll}
            <ArrowRight className="h-4 w-4 text-gold-dark" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
          {SOFA_CATEGORIES.map((cat) => (
            <CategoryCard
              key={cat.slug}
              slug={cat.slug}
              image={cat.image}
              label={t.categories.items[cat.slug]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}