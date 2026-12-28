import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Admin panel for A1 Sofa showroom orders and catalogue management.",
};

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-20 text-center">
      <div className="rounded-3xl border border-border-warm bg-cream-card p-8 sm:p-12 shadow-sm">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-cream-soft text-gold-dark border border-border-warm">
          <ShieldCheck className="h-7 w-7" />
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-espresso">
          A1 Sofa Admin Panel
        </h1>
        <p className="mt-3 text-sm sm:text-base text-espresso-muted leading-relaxed">
          This area is reserved for managing custom sofa orders, prices, and inventory once MongoDB authentication is connected.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-espresso px-6 text-sm font-semibold text-cream hover:bg-espresso-light transition-colors"
        >
          <ArrowLeft className="h-4 w-4 text-gold-light" />
          Back to Showroom
        </Link>
      </div>
    </div>
  );
}