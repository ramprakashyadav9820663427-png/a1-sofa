"use client";

import { Ruler, Palette, MessageCircle, Truck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const ICONS = [Ruler, Palette, MessageCircle, Truck];

export default function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section className="bg-espresso text-cream py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
            {t.whyUs.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-cream">
            {t.whyUs.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.whyUs.items.map((item, idx) => {
            const Icon = ICONS[idx] ?? Ruler;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-gold/25 bg-espresso-light/60 p-6 transition-all duration-300 hover:border-gold hover:bg-espresso-light"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gold/15 text-gold-light border border-gold/30">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-cream">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-cream/75">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}