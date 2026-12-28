import type { Metadata } from "next";
import Link from "next/link";
import { Lock } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How A1 Sofa Bharatpur collects and uses your measurement order details.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="rounded-3xl border border-border-warm bg-cream-card p-6 sm:p-10 shadow-sm space-y-6">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cream-soft text-gold-dark border border-border-warm">
          <Lock className="h-6 w-6" />
        </div>
        <h1 className="font-display text-4xl font-semibold text-espresso">
          Privacy Policy
        </h1>
        <p className="text-base leading-relaxed text-espresso-light">
          {siteConfig.fullBusinessName.en} respects your privacy. Any details you submit through our custom measurement form (name, phone number, address, and room dimensions) are used solely to prepare your sofa quote, confirm your order, and coordinate delivery.
        </p>

        <div className="space-y-4 text-sm leading-relaxed text-espresso-light">
          <div>
            <h2 className="font-display text-xl font-semibold text-espresso">
              Data Storage &amp; Security
            </h2>
            <p className="mt-1">
              Order requests are stored securely and are never sold or shared with third-party advertisers.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-espresso">
              Contact for Data Requests
            </h2>
            <p className="mt-1">
              To update or delete your submitted order details, contact us at{" "}
              <a
                href={`tel:${siteConfig.contact.phoneRaw}`}
                className="font-semibold text-espresso underline decoration-gold"
              >
                {siteConfig.contact.phoneDisplay}
              </a>{" "}
              or visit our showroom at {siteConfig.contact.address.en}.
            </p>
          </div>
        </div>

        <Link
          href="/contact"
          className="inline-flex min-h-[48px] items-center rounded-full border border-espresso/20 bg-cream px-6 text-sm font-semibold text-espresso hover:border-gold transition-colors"
        >
          Contact Showroom
        </Link>
      </div>
    </div>
  );
}