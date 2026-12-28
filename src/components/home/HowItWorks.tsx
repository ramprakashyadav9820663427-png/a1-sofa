"use client";

import Link from "next/link";
import { ArrowRight, Ruler, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildQuickInquiryWhatsAppUrl } from "@/lib/whatsapp";

export default function HowItWorks() {
  const { lang, t } = useLanguage();
  const whatsappUrl = buildQuickInquiryWhatsAppUrl(lang);

  return (
    <section className="bg-cream-soft/70 border-t border-border-warm py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
            {t.howItWorks.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-espresso">
            {t.howItWorks.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.howItWorks.steps.map((step) => (
            <div
              key={step.num}
              className="showroom-card rounded-2xl p-6 sm:p-8 flex flex-col"
            >
              <span className="font-display text-4xl font-bold text-gold leading-none">
                {step.num}
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold text-espresso">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-espresso-muted">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Showroom CTA */}
        <div className="mt-12 rounded-3xl border border-gold/35 bg-cream-card p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-sm">
          <div>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-espresso">
              {lang === "ne"
                ? "आफ्नो कोठाको लागि कस्टम सोफा तयार पार्न चाहनुहुन्छ?"
                : "Ready to design a custom sofa for your home?"}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-espresso-muted max-w-xl">
              {lang === "ne"
                ? "इन्चमा सही नाप पठाउनुहोस् वा भरतपुर शोरूमसँग सिधै WhatsApp मा कुरा गर्नुहोस्।"
                : "Submit your measurements in inches or chat directly with our Bharatpur showroom team."}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-3">
            <Link
              href="/measure"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-espresso px-7 text-sm font-semibold text-cream hover:bg-espresso-light transition-colors"
            >
              <Ruler className="h-4 w-4 text-gold-light" />
              {t.hero.secondaryCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-espresso/20 bg-cream px-7 text-sm font-semibold text-espresso hover:border-gold transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-whatsapp" />
              {t.nav.whatsapp}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}