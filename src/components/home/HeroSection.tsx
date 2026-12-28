"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Ruler, MapPin, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function HeroSection() {
  const { lang, t } = useLanguage();
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative overflow-hidden bg-cream">
      {/* Subtle warm luxury radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[480px] w-[480px] rounded-full bg-gold/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full bg-cream-soft blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-cream-card px-4 py-1.5 text-xs font-semibold text-espresso-light shadow-sm">
              <MapPin className="h-3.5 w-3.5 text-gold-dark" />
              <span>{t.hero.eyebrow}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.1] tracking-tight text-espresso">
              {t.hero.title}
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-espresso-muted">
              {t.hero.subtitle}
            </p>

            {/* Primary & Secondary Touch-Friendly Buttons */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <Link
                href="/collection"
                className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full bg-espresso px-7 text-sm sm:text-base font-semibold text-cream shadow-md shadow-espresso/15 transition-all duration-200 hover:bg-espresso-light active:scale-[0.98]"
              >
                {t.hero.primaryCta}
                <ArrowRight className="h-4 w-4 text-gold-light" />
              </Link>

              <Link
                href="/measure"
                className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full border-2 border-espresso/20 bg-cream-card px-7 text-sm sm:text-base font-semibold text-espresso transition-all duration-200 hover:border-gold hover:bg-cream-soft active:scale-[0.98]"
              >
                <Ruler className="h-4 w-4 text-gold-dark" />
                {t.hero.secondaryCta}
              </Link>
            </div>

            {/* Subtle Trust Strip */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs font-medium text-espresso-light">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-gold-dark" />
                {lang === "ne" ? "इन्च अनुसार कस्टम साइज" : "Custom Size in Inches"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-gold-dark" />
                {lang === "ne" ? "कपडा र रङको छनोट" : "Fabric & Colour Choice"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-gold-dark" />
                {lang === "ne" ? "नेपाली र इंग्लिश" : "Nepali & English"}
              </span>
            </div>
          </motion.div>

          {/* Right Hero Showcase Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-gold/30 bg-cream-soft shadow-2xl shadow-espresso/10">
              {!imgError ? (
                <Image
                  src="/images/hero/hero-sofa.jpg"
                  alt="A1 Sofa Luxury Showroom Collection in Bharatpur"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2b1d14] via-[#3e2a1e] to-[#21150e] p-8 text-center text-cream">
                  <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold/60 bg-espresso-light font-display text-2xl font-bold text-gold">
                    A1
                  </span>
                  <p className="font-display text-3xl sm:text-4xl font-semibold text-cream">
                    {lang === "ne" ? "A1 सोफा शोरूम" : "A1 Sofa Showroom"}
                  </p>
                  <p className="mt-2 max-w-sm text-sm text-gold-light/90">
                    {lang === "ne"
                      ? "भरतपुर, चितवन • यहाँ तपाईंको प्रमुख शोरूम सोफाको फोटो राखिनेछ"
                      : "Bharatpur, Chitwan • Place your hero photo at public/images/hero/hero-sofa.jpg"}
                  </p>
                </div>
              )}

              {/* Bottom Glass Badge */}
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto flex items-center gap-3 rounded-2xl border border-cream/25 bg-espresso/80 px-4 py-3 text-cream backdrop-blur-md">
                <div className="h-2.5 w-2.5 rounded-full bg-gold animate-pulse shrink-0" />
                <p className="text-xs sm:text-sm font-medium">
                  {lang === "ne"
                    ? "भरतपुर शोरूमबाट सिधै कस्टम अर्डर"
                    : "Direct Custom Orders from Bharatpur Showroom"}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}