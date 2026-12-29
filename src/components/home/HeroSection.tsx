"use client";

import Link from "next/link";
import { ArrowRight, Palette, Ruler, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function HeroSection() {
  const { lang } = useLanguage();

  return (
    <section className="relative isolate overflow-hidden bg-[#1F120B]">
      {/* Background luxury showroom photo */}
      <img
        src="/images/hero/hero-sofa.jpg"
        alt="A1 Sofa House Luxury Living Room Sofa"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />

      {/* Rich espresso gradient overlay for dramatic luxury contrast */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(95deg, rgba(31,18,11,0.92) 0%, rgba(43,26,18,0.78) 45%, rgba(31,18,11,0.32) 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-32"
        style={{
          background:
            "linear-gradient(to top, rgba(31,18,11,0.75) 0%, rgba(31,18,11,0) 100%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
        <div className="max-w-2xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E3C77F]/40 bg-[#2B1A12]/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#E3C77F] backdrop-blur-sm">
            {lang === "ne"
              ? "भरतपुर • चितवनको लक्ज़री शोरूम"
              : "Bharatpur • Chitwan Luxury Showroom"}
          </p>

          <h1 className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#FBF7F0] sm:text-5xl lg:text-6xl">
            {lang === "ne" ? (
              <>
                सदाबहार आराम, <br />
                तपाईंको घरको लागि{" "}
                <span className="text-[#E3C77F]">विशेष सोफा</span>
              </>
            ) : (
              <>
                Timeless Comfort, <br />
                Crafted for Your{" "}
                <span className="text-[#E3C77F]">Living Room</span>
              </>
            )}
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#F3EEE4]/90 sm:text-base">
            {lang === "ne"
              ? "आकर्षक सोफा डिजाइनहरू हेर्नुहोस्, इन्चमा सही नाप पठाउनुहोस्, र भरतपुर शोरूमबाट सिधै कस्टम अर्डर कन्फर्म गर्नुहोस्।"
              : "Explore luxury sofa designs, submit exact measurements in inches, and confirm your custom order directly with our Bharatpur showroom."}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/collection"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AA55] to-[#B88935] px-7 text-sm font-semibold text-[#1F120B] shadow-lg shadow-black/25 transition hover:brightness-105"
            >
              {lang === "ne" ? "कलेक्सन हेर्नुहोस्" : "Explore Collection"}
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/measure"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#FBF7F0]/35 bg-[#2B1A12]/45 px-7 text-sm font-semibold text-[#FBF7F0] backdrop-blur-sm transition hover:border-[#E3C77F] hover:text-[#E3C77F]"
            >
              <Ruler className="h-4 w-4" />
              {lang === "ne" ? "कस्टम नाप पठाउनुहोस्" : "Submit Measurements"}
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#FBF7F0]/15 pt-5 text-xs font-medium text-[#F3EEE4]/90 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <Ruler className="h-4 w-4 text-[#E3C77F]" />
              {lang === "ne" ? "इन्चमा कस्टम साइज" : "Custom Size in Inches"}
            </span>
            <span className="inline-flex items-center gap-2">
              <Palette className="h-4 w-4 text-[#E3C77F]" />
              {lang === "ne" ? "कपडा र रंग छनोट" : "Fabric & Colour Choice"}
            </span>
            <span className="inline-flex items-center gap-2">
              <Globe className="h-4 w-4 text-[#E3C77F]" />
              {lang === "ne" ? "नेपाली र अंग्रेजी" : "Nepali & English"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}