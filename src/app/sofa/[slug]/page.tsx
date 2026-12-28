import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Ruler, MessageCircle, ShieldCheck, Layers } from "lucide-react";
import { SOFAS, getSofaBySlug } from "@/data/sofas";
import SofaGallery from "@/components/sofa/SofaGallery";
import SofaCard from "@/components/sofa/SofaCard";
import { buildQuickInquiryWhatsAppUrl } from "@/lib/whatsapp";

export async function generateStaticParams() {
  return SOFAS.map((sofa) => ({ slug: sofa.slug }));
}

export default async function SofaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sofa = getSofaBySlug(slug);

  if (!sofa) {
    notFound();
  }

  const related = SOFAS.filter((s) => s.slug !== sofa.slug).slice(0, 3);
  const priceText =
    sofa.startingPriceNpr !== null
      ? `Rs. ${sofa.startingPriceNpr.toLocaleString("en-NP")}`
      : sofa.priceLabel.en;
  const whatsappUrl = buildQuickInquiryWhatsAppUrl("en", sofa.name.en);

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Back Link */}
      <Link
        href="/collection"
        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-espresso-muted hover:text-espresso transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Collection
      </Link>

      {/* Main Product Grid */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Zoomable Gallery */}
        <div className="lg:col-span-7">
          <SofaGallery images={sofa.images} name={sofa.name.en} />
        </div>

        {/* Right: Details */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="rounded-3xl border border-border-warm bg-cream-card p-6 sm:p-8 shadow-sm">
            <span className="inline-flex rounded-full bg-espresso px-3.5 py-1 text-xs font-medium text-cream uppercase tracking-wider">
              {sofa.category.replace("-", " ")}
            </span>

            <h1 className="mt-4 font-display text-3xl sm:text-4xl font-semibold leading-tight text-espresso">
              {sofa.name.en}
            </h1>
            <p className="mt-1 text-sm font-medium text-espresso-muted">
              {sofa.name.ne}
            </p>

            <div className="mt-5 pb-5 border-b border-border-warm">
              <p className="text-xs uppercase tracking-[0.16em] text-espresso-muted">
                Starting Price
              </p>
              <p className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-gold-dark">
                {priceText}
              </p>
            </div>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-espresso-light">
              {sofa.description.en}
            </p>

            {/* Specifications */}
            <dl className="mt-6 space-y-3 border-t border-border-warm pt-5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-espresso-muted flex items-center gap-1.5">
                  <Ruler className="h-4 w-4 text-gold-dark" />
                  Standard Size
                </dt>
                <dd className="font-semibold text-espresso text-right">
                  {sofa.standardSizeInches.length}&quot; × {sofa.standardSizeInches.depth}&quot; ×{" "}
                  {sofa.standardSizeInches.height}&quot; ({sofa.standardSizeInches.seating})
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-espresso-muted flex items-center gap-1.5">
                  <Layers className="h-4 w-4 text-gold-dark" />
                  Fabric
                </dt>
                <dd className="font-medium text-espresso text-right">
                  {sofa.fabric.en}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-espresso-muted flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-gold-dark" />
                  Frame
                </dt>
                <dd className="font-medium text-espresso text-right">
                  {sofa.frameMaterial.en}
                </dd>
              </div>
            </dl>

            {/* Colours */}
            <div className="mt-6 pt-5 border-t border-border-warm">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-espresso-muted mb-3">
                Available Colours
              </p>
              <div className="flex flex-wrap gap-2.5">
                {sofa.colors.map((c) => (
                  <span
                    key={c.hex}
                    className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-cream px-3 py-1.5 text-xs font-medium text-espresso"
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-espresso/20"
                      style={{ backgroundColor: c.hex }}
                    />
                    {c.name.en}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-col gap-3">
              <Link
                href={`/measure?sofa=${sofa.slug}`}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-espresso px-6 text-sm font-semibold text-cream hover:bg-espresso-light transition-colors shadow-sm"
              >
                <Ruler className="h-4 w-4 text-gold-light" />
                Order with Custom Measurements
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border-2 border-espresso/20 bg-cream px-6 text-sm font-semibold text-espresso hover:border-gold transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-whatsapp" />
                Ask Price on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Related Sofas */}
      <section className="mt-18 pt-12 border-t border-border-warm">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
            More Designs
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-espresso">
            You May Also Like
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {related.map((item) => (
            <SofaCard key={item.id} sofa={item} />
          ))}
        </div>
      </section>
    </div>
  );
}