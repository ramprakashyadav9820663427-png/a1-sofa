"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { SOFAS, SOFA_CATEGORIES } from "@/data/sofas";
import SofaCard from "@/components/sofa/SofaCard";
import { useLanguage } from "@/context/LanguageContext";
import type { Sofa, SofaCategorySlug } from "@/types";

interface DbProduct {
  _id?: string;
  slug: string;
  nameEn: string;
  nameNe?: string;
  category: string;
  shortDescriptionEn: string;
  shortDescriptionNe?: string;
  startingPriceNpr?: number | null;
  fabricEn?: string;
  lengthInches?: number;
  depthInches?: number;
  heightInches?: number;
  images: string[];
  featured?: boolean;
}

export default function CollectionClient() {
  const { lang, t } = useLanguage();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") as SofaCategorySlug | null;

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialCategory || "all"
  );
  const [selectedColor, setSelectedColor] = useState<string>("all");
  const [selectedBudget, setSelectedBudget] = useState<string>("all");
  const [dbSofas, setDbSofas] = useState<Sofa[]>([]);

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  // Load new products added from /admin (MongoDB)
  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (data?.ok && Array.isArray(data.products)) {
          const mapped: Sofa[] = data.products.map((p: DbProduct) => ({
            id: p._id || p.slug,
            slug: p.slug,
            name: { en: p.nameEn, ne: p.nameNe || p.nameEn },
            category: p.category as SofaCategorySlug,
            shortDescription: {
              en: p.shortDescriptionEn,
              ne: p.shortDescriptionNe || p.shortDescriptionEn,
            },
            description: {
              en: p.shortDescriptionEn,
              ne: p.shortDescriptionNe || p.shortDescriptionEn,
            },
            images: p.images || [],
            startingPriceNpr: p.startingPriceNpr ?? null,
            priceLabel: {
              en: "Price on Inquiry",
              ne: "मूल्यको लागि सम्पर्क गर्नुहोस्",
            },
            fabric: { en: p.fabricEn || "Custom Choice", ne: p.fabricEn || "छनोट अनुसार" },
            frameMaterial: { en: "Hardwood Frame", ne: "बलियो काठको फ्रेम" },
            cushionType: { en: "High-Density Foam", ne: "उच्च घनत्वको फोम" },
            standardSizeInches: {
              length: p.lengthInches || 84,
              depth: p.depthInches || 35,
              height: p.heightInches || 34,
              seating: "Custom Size",
            },
            colors: [{ name: { en: "Custom", ne: "कस्टम" }, hex: "#EFE6D5" }],
            featured: Boolean(p.featured),
            customizable: true,
            inStock: true,
          }));
          setDbSofas(mapped);
        }
      })
      .catch(() => {
        // Keep static catalog if offline
      });
  }, []);

  // Merge MongoDB products first + static catalog
  const allProducts = useMemo(() => [...dbSofas, ...SOFAS], [dbSofas]);

  const allColors = useMemo(() => {
    const map = new Map<string, { name: string; hex: string }>();
    allProducts.forEach((sofa) => {
      sofa.colors.forEach((c) => {
        if (!map.has(c.hex)) {
          map.set(c.hex, { name: c.name[lang], hex: c.hex });
        }
      });
    });
    return Array.from(map.values());
  }, [allProducts, lang]);

  const filteredSofas = useMemo(() => {
    return allProducts.filter((sofa) => {
      if (selectedCategory !== "all" && sofa.category !== selectedCategory) {
        return false;
      }

      if (
        selectedColor !== "all" &&
        !sofa.colors.some((c) => c.hex === selectedColor)
      ) {
        return false;
      }

      if (selectedBudget !== "all" && sofa.startingPriceNpr !== null) {
        const price = sofa.startingPriceNpr;
        if (selectedBudget === "under-60k" && price >= 60000) return false;
        if (selectedBudget === "60k-100k" && (price < 60000 || price > 100000)) {
          return false;
        }
        if (selectedBudget === "above-100k" && price <= 100000) return false;
      }

      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const hay = [
          sofa.name.en,
          sofa.name.ne,
          sofa.shortDescription.en,
          sofa.shortDescription.ne,
          sofa.fabric.en,
          sofa.fabric.ne,
          sofa.category,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }, [allProducts, query, selectedCategory, selectedColor, selectedBudget]);

  const hasActiveFilters =
    query.trim() !== "" ||
    selectedCategory !== "all" ||
    selectedColor !== "all" ||
    selectedBudget !== "all";

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    setSelectedColor("all");
    setSelectedBudget("all");
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
          {t.collection.eyebrow}
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-espresso">
          {t.collection.title}
        </h1>
      </div>

      {/* Filters Bar */}
      <div className="mb-10 rounded-2xl border border-border-warm bg-cream-card p-4 sm:p-6 shadow-sm">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.collection.searchPlaceholder}
              className="w-full min-h-[46px] rounded-xl border border-border-warm bg-cream pl-10 pr-4 text-sm text-espresso placeholder:text-espresso-muted focus:border-gold focus:outline-none"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            aria-label="Filter by category"
            className="w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-4 text-sm text-espresso focus:border-gold focus:outline-none"
          >
            <option value="all">{t.collection.allCategories}</option>
            {SOFA_CATEGORIES.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {t.categories.items[cat.slug]}
              </option>
            ))}
          </select>

          <select
            value={selectedColor}
            onChange={(e) => setSelectedColor(e.target.value)}
            aria-label="Filter by colour"
            className="w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-4 text-sm text-espresso focus:border-gold focus:outline-none"
          >
            <option value="all">{t.collection.allColors}</option>
            {allColors.map((c) => (
              <option key={c.hex} value={c.hex}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={selectedBudget}
            onChange={(e) => setSelectedBudget(e.target.value)}
            aria-label="Filter by budget"
            className="w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-4 text-sm text-espresso focus:border-gold focus:outline-none"
          >
            <option value="all">{t.collection.allBudgets}</option>
            <option value="under-60k">
              {lang === "ne" ? "रु. ६०,००० भन्दा कम" : "Under Rs. 60,000"}
            </option>
            <option value="60k-100k">
              {lang === "ne" ? "रु. ६०,००० – १,००,०००" : "Rs. 60,000 – 1,00,000"}
            </option>
            <option value="above-100k">
              {lang === "ne" ? "रु. १,००,००० भन्दा माथि" : "Above Rs. 1,00,000"}
            </option>
          </select>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border-warm/60 pt-4 text-xs text-espresso-muted">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <SlidersHorizontal className="h-3.5 w-3.5 text-gold-dark" />
            {filteredSofas.length}{" "}
            {lang === "ne" ? "डिजाइन भेटिए" : "designs found"}
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 rounded-full border border-border-warm bg-cream px-3 py-1.5 text-xs font-semibold text-espresso hover:border-gold cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
              {t.collection.resetFilters}
            </button>
          )}
        </div>
      </div>

      {filteredSofas.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {filteredSofas.map((sofa) => (
            <SofaCard key={sofa.id} sofa={sofa} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-border-warm bg-cream-card p-12 text-center">
          <p className="font-display text-2xl font-semibold text-espresso">
            {t.collection.noResults}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-espresso px-6 text-sm font-semibold text-cream hover:bg-espresso-light transition-colors cursor-pointer"
          >
            {t.collection.resetFilters}
          </button>
        </div>
      )}
    </div>
  );
}