"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedSofas } from "@/data/sofas";
import SofaCard from "@/components/sofa/SofaCard";
import { useLanguage } from "@/context/LanguageContext";

export default function FeaturedSofas() {
  const { t } = useLanguage();
  const featured = getFeaturedSofas();

  return (
    <section className="bg-cream py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
              {t.featured.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-espresso">
              {t.featured.title}
            </h2>
          </div>

          <Link
            href="/collection"
            className="inline-flex min-h-[44px] items-center gap-1.5 self-start sm:self-auto rounded-full bg-espresso px-6 text-xs sm:text-sm font-semibold text-cream hover:bg-espresso-light transition-colors"
          >
            {t.categories.viewAll}
            <ArrowRight className="h-4 w-4 text-gold-light" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {featured.map((sofa) => (
            <SofaCard key={sofa.id} sofa={sofa} />
          ))}
        </div>
      </div>
    </section>
  );
}