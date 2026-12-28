import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Ruler, Sparkles, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "About A1 Sofa",
  description:
    "Learn about A1 Sofa House & Furniture, custom sofa maker and showroom at Dharma Chowk, Bharatpur, Chitwan, Nepal.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-18">
      <div className="text-center max-w-3xl mx-auto">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
          Our Story & Craft
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-espresso">
          About {siteConfig.brandName.en}
        </h1>
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-espresso-muted">
          Based at Dharma Chowk, Bharatpur, Chitwan, Nepal,{" "}
          <strong className="text-espresso">{siteConfig.fullBusinessName.en}</strong>{" "}
          specializes in handcrafted luxury sofas and custom-sized living room furniture tailored to every home.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div className="showroom-card rounded-2xl p-6 text-center">
          <Ruler className="mx-auto h-7 w-7 text-gold-dark mb-3" />
          <h2 className="font-display text-2xl font-semibold text-espresso">
            Made to Measure
          </h2>
          <p className="mt-2 text-sm text-espresso-muted leading-relaxed">
            Every sofa is crafted around your exact room, door, and stair measurements in inches.
          </p>
        </div>

        <div className="showroom-card rounded-2xl p-6 text-center">
          <Sparkles className="mx-auto h-7 w-7 text-gold-dark mb-3" />
          <h2 className="font-display text-2xl font-semibold text-espresso">
            Custom Fabrics
          </h2>
          <p className="mt-2 text-sm text-espresso-muted leading-relaxed">
            Choose velvet, linen, suede, or leatherette finishes in shades matching your interior.
          </p>
        </div>

        <div className="showroom-card rounded-2xl p-6 text-center">
          <ShieldCheck className="mx-auto h-7 w-7 text-gold-dark mb-3" />
          <h2 className="font-display text-2xl font-semibold text-espresso">
            Direct Consultation
          </h2>
          <p className="mt-2 text-sm text-espresso-muted leading-relaxed">
            Speak directly with showroom owner {siteConfig.ownerName} before ordering.
          </p>
        </div>
      </div>

      <div className="mt-12 rounded-3xl border border-gold/35 bg-espresso text-cream p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
            <MapPin className="h-3.5 w-3.5" />
            {siteConfig.contact.address.en}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-cream">
            Visit Our Bharatpur Showroom
          </h2>
          <p className="mt-1.5 text-sm text-cream/80">
            {siteConfig.contact.hours.en}
          </p>
        </div>

        <Link
          href="/collection"
          className="inline-flex min-h-[50px] shrink-0 items-center gap-2 rounded-full bg-gold px-7 text-sm font-semibold text-espresso hover:bg-gold-light transition-colors"
        >
          Explore Collection
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}