import type { Metadata } from "next";
import { MapPin, Phone, MessageCircle, Clock, User, ExternalLink } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { buildQuickInquiryWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact Showroom",
  description:
    "Visit A1 Sofa showroom at Dharma Chowk, Bharatpur, Chitwan. Call or chat on WhatsApp for custom sofa orders.",
};

export default function ContactPage() {
  const whatsappUrl = buildQuickInquiryWhatsAppUrl("en");

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
          Visit Our Showroom
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-espresso">
          Contact A1 Sofa
        </h1>
        <p className="mt-3 text-base text-espresso-muted">
          Visit us in person at Dharma Chowk, Bharatpur, Chitwan, or reach out directly via call or WhatsApp for custom designs and pricing.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Contact Cards */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-3xl border border-border-warm bg-cream-card p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cream-soft text-gold-dark border border-border-warm">
                <User className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-espresso-muted">
                  Showroom Owner
                </p>
                <p className="mt-1 text-lg font-semibold text-espresso">
                  {siteConfig.ownerName}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cream-soft text-gold-dark border border-border-warm">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-espresso-muted">
                  Calling Number
                </p>
                <a
                  href={`tel:${siteConfig.contact.phoneRaw}`}
                  className="mt-1 block text-lg font-semibold text-espresso hover:text-gold-dark transition-colors"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cream-soft text-whatsapp border border-border-warm">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-espresso-muted">
                  WhatsApp Orders
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-lg font-semibold text-espresso hover:text-gold-dark transition-colors"
                >
                  {siteConfig.contact.whatsappDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cream-soft text-gold-dark border border-border-warm">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-espresso-muted">
                  Showroom Location
                </p>
                <p className="mt-1 text-base font-medium text-espresso">
                  {siteConfig.contact.address.en}
                </p>
                <p className="text-sm text-espresso-muted">
                  {siteConfig.contact.address.ne}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cream-soft text-gold-dark border border-border-warm">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-espresso-muted">
                  Opening Hours
                </p>
                <p className="mt-1 text-base font-medium text-espresso">
                  {siteConfig.contact.hours.en}
                </p>
                <p className="text-sm text-espresso-muted">
                  {siteConfig.contact.hours.ne}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={`tel:${siteConfig.contact.phoneRaw}`}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-espresso px-5 text-sm font-semibold text-cream hover:bg-espresso-light transition-colors"
              >
                <Phone className="h-4 w-4 text-gold-light" />
                Call Now
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-whatsapp px-5 text-sm font-semibold text-white hover:opacity-95 transition-opacity"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Right: Google Map */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="relative h-[420px] lg:h-full min-h-[400px] w-full overflow-hidden rounded-3xl border border-border-warm bg-cream-soft shadow-sm">
            <iframe
              title="A1 Sofa Location Map - Dharma Chowk, Bharatpur, Chitwan"
              src={siteConfig.contact.googleMapEmbedUrl}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <a
            href={siteConfig.contact.googleMapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full border border-espresso/20 bg-cream-card px-5 text-xs font-semibold text-espresso hover:border-gold transition-colors"
          >
            Open in Google Maps
            <ExternalLink className="h-3.5 w-3.5 text-gold-dark" />
          </a>
        </div>
      </div>
    </div>
  );
}