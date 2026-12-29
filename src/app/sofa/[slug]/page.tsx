export const instant = false;

import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle, Phone, Ruler } from "lucide-react";
import { SOFAS, getSofaBySlug } from "@/data/sofas";
import { getDatabase, isMongoConfigured } from "@/lib/mongodb";
import SofaGallery from "@/components/sofa/SofaGallery";
import SofaCard from "@/components/sofa/SofaCard";
import type { LocalizedText, Sofa, SofaCategorySlug } from "@/types";

function toLocalized(val: unknown, fallbackEn: string, fallbackNe?: string): LocalizedText {
  if (val && typeof val === "object" && "en" in val) {
    const obj = val as { en?: unknown; ne?: unknown };
    const en = typeof obj.en === "string" && obj.en.trim() ? obj.en.trim() : fallbackEn;
    const ne = typeof obj.ne === "string" && obj.ne.trim() ? obj.ne.trim() : (fallbackNe || en);
    return { en, ne };
  }
  const en = typeof val === "string" && val.trim() ? val.trim() : fallbackEn;
  return { en, ne: fallbackNe || en };
}

function slugToTitle(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

async function getProductBySlug(slug: string): Promise<Sofa | null> {
  const staticSofa = getSofaBySlug(slug);
  if (staticSofa) return staticSofa;

  if (!isMongoConfigured()) return null;

  try {
    const db = await getDatabase();
    const doc = await db.collection("products").findOne({ slug });
    if (!doc) return null;

    const images = Array.isArray(doc.images)
      ? doc.images.filter((img): img is string => typeof img === "string" && img.length > 0)
      : [];

    const fallbackTitle = slugToTitle(String(doc.slug ?? slug));
    const nameLoc = toLocalized(
      doc.name ?? doc.nameEn ?? doc.title,
      fallbackTitle,
      typeof doc.nameNe === "string" && doc.nameNe.trim() ? doc.nameNe.trim() : fallbackTitle
    );

    const descLoc = toLocalized(
      doc.shortDescription ?? doc.description ?? doc.shortDesc ?? doc.details,
      "",
      typeof doc.descriptionNe === "string"
        ? doc.descriptionNe
        : typeof doc.shortDescriptionNe === "string"
          ? doc.shortDescriptionNe
          : ""
    );

    const priceNum =
      typeof doc.price === "number" && doc.price > 0
        ? doc.price
        : typeof doc.startingPriceNpr === "number" && doc.startingPriceNpr > 0
          ? doc.startingPriceNpr
          : null;

    return {
      id: String(doc._id ?? slug),
      slug: String(doc.slug ?? slug),
      name: nameLoc,
      category: (doc.category ?? "l-shape") as SofaCategorySlug,
      shortDescription: descLoc,
      description: descLoc,
      startingPriceNpr: priceNum,
      priceLabel: priceNum
        ? { en: `NPR ${priceNum.toLocaleString("en-IN")}`, ne: `रु. ${priceNum.toLocaleString("en-IN")}` }
        : { en: "Price on Inquiry", ne: "मूल्यको लागि सम्पर्क गर्नुहोस्" },
      fabric: toLocalized(doc.fabric, "Premium Velvet / Fabric", "प्रिमियम भेलभेट / फ्याब्रिक"),
      frameMaterial: { en: "Solid Hardwood Frame", ne: "बलियो काठको फ्रेम" },
      colours:
        Array.isArray(doc.colours) && doc.colours.length > 0
          ? doc.colours.map(String)
          : ["Cream"],
      images: images.length > 0 ? images : ["/images/hero/hero-sofa.jpg"],
      featured: Boolean(doc.featured),
    } as unknown as Sofa;
  } catch (error) {
    console.error("MongoDB product lookup error:", error);
    return null;
  }
}

async function SofaDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sofa = await getProductBySlug(slug);

  if (!sofa) {
    notFound();
  }

  const nameText = typeof sofa.name === "string" ? sofa.name : sofa.name.en;
  const descText =
    typeof sofa.shortDescription === "string"
      ? sofa.shortDescription
      : sofa.shortDescription.en;
  const fabricText = typeof sofa.fabric === "string" ? sofa.fabric : sofa.fabric.en;

  const related = SOFAS.filter((s) => s.slug !== sofa.slug).slice(0, 3);
  const waText = encodeURIComponent(
    `Hello A1 Sofa House & Furniture, I am interested in "${nameText}". Please share price and customization details.`
  );
  const whatsappUrl = `https://wa.me/9779744341821?text=${waText}`;
  const priceText =
    sofa.startingPriceNpr && sofa.startingPriceNpr > 0
      ? `NPR ${sofa.startingPriceNpr.toLocaleString("en-IN")}`
      : "Price on Inquiry";

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href="/collection"
        className="mb-6 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#2B1A12]/80 transition hover:text-[#2B1A12]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Collection
      </Link>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <SofaGallery images={sofa.images} name={nameText} />
        </div>

        <div className="flex flex-col">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#F3EEE4] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#2B1A12]">
              {sofa.category.replace(/-/g, " ")}
            </span>
            <span className="rounded-full bg-[#E3C77F]/30 px-3 py-1 text-xs font-medium text-[#2B1A12]">
              Custom Size Available
            </span>
          </div>

          <h1 className="font-serif text-3xl font-semibold text-[#2B1A12] sm:text-4xl">
            {nameText}
          </h1>

          {descText ? (
            <p className="mt-4 text-sm leading-relaxed text-[#2B1A12]/80 sm:text-base">
              {descText}
            </p>
          ) : null}

          <div className="mt-6 rounded-2xl border border-[#E5DED2] bg-[#FFFCF7] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2B1A12]/60">
              Starting Price
            </p>
            <p className="mt-1 font-serif text-2xl font-semibold text-[#2B1A12]">
              {priceText}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-4 border-t border-[#E5DED2] pt-4 text-sm">
              <div>
                <p className="text-xs text-[#2B1A12]/60">Size</p>
                <p className="mt-0.5 font-medium text-[#2B1A12]">
                  Custom in Inches
                </p>
              </div>
              <div>
                <p className="text-xs text-[#2B1A12]/60">Fabric</p>
                <p className="mt-0.5 font-medium text-[#2B1A12]">
                  {fabricText}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#2B1A12] px-6 text-sm font-semibold text-[#F8F5EF] transition hover:bg-[#3F261A]"
            >
              <MessageCircle className="h-4 w-4" />
              Order on WhatsApp
            </a>
            <a
              href="tel:+9779866203463"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#2B1A12]/25 bg-[#FFFCF7] px-6 text-sm font-semibold text-[#2B1A12] transition hover:border-[#2B1A12]"
            >
              <Phone className="h-4 w-4" />
              Call Showroom
            </a>
          </div>

          <Link
            href="/measure"
            className="mt-3 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#C69A45]/60 bg-[#F3EEE4]/70 px-6 text-sm font-semibold text-[#2B1A12] transition hover:bg-[#F3EEE4]"
          >
            <Ruler className="h-4 w-4" />
            Send Custom Room Measurement
          </Link>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-[#E5DED2] pt-10">
          <h2 className="mb-6 font-serif text-2xl font-semibold text-[#2B1A12] sm:text-3xl">
            Related Designs
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <SofaCard key={item.slug} sofa={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default function SofaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-16 text-center text-sm text-[#2B1A12]/70">
          Loading sofa details...
        </div>
      }
    >
      <SofaDetailContent params={params} />
    </Suspense>
  );
}