import { Suspense } from "react";
import type { Metadata } from "next";
import MeasurementForm from "@/components/measure/MeasurementForm";

export const metadata: Metadata = {
  title: "Custom Sofa Measurements",
  description:
    "Submit exact straight or L-shape sofa measurements in inches and confirm your custom order with A1 Sofa showroom in Bharatpur, Chitwan.",
};

export default function MeasurePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
          Custom Order Form
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-espresso">
          Submit Your Measurements
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-espresso-muted">
          Enter your sofa, room, door, and stair dimensions in inches. Review everything carefully before sending to WhatsApp.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-border-warm bg-cream-card p-10 text-center text-espresso-muted">
            Loading measurement form...
          </div>
        }
      >
        <MeasurementForm />
      </Suspense>
    </div>
  );
}