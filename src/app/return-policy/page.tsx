import type { Metadata } from "next";
import Link from "next/link";
import { RotateCcw, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { buildQuickInquiryWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Return & Exchange Policy",
  description: "Return and exchange terms for custom orders at A1 Sofa Bharatpur, Chitwan.",
};

export default function ReturnPolicyPage() {
  const whatsappUrl = buildQuickInquiryWhatsAppUrl("en");

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="rounded-3xl border border-border-warm bg-cream-card p-6 sm:p-10 shadow-sm space-y-6">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cream-soft text-gold-dark border border-border-warm">
          <RotateCcw className="h-6 w-6" />
        </div>
        <h1 className="font-display text-4xl font-semibold text-espresso">
          Return &amp; Exchange Policy
        </h1>
        <p className="text-base leading-relaxed text-espresso-light">
          {siteConfig.policies.returnSummary.en}
        </p>
        <p className="text-sm leading-relaxed text-espresso-muted">
          {siteConfig.policies.returnSummary.ne}
        </p>

        <div className="rounded-2xl border border-border-warm bg-cream p-5 text-sm text-espresso-light space-y-2">
          <p className="font-semibold text-espresso">Custom-Made Orders</p>
          <p>
            Because custom sofas are crafted to your specific room measurements, fabric, and colour choices, please carefully review every detail in the confirmation step before ordering.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-espresso px-6 text-sm font-semibold text-cream hover:bg-espresso-light transition-colors"
          >
            <MessageCircle className="h-4 w-4 text-gold-light" />
            Ask on WhatsApp
          </a>
          <Link
            href="/contact"
            className="inline-flex min-h-[48px] items-center rounded-full border border-espresso/20 bg-cream px-6 text-sm font-semibold text-espresso hover:border-gold transition-colors"
          >
            Contact Showroom
          </Link>
        </div>
      </div>
    </div>
  );
}