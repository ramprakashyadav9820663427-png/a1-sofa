import { Suspense } from "react";
import type { Metadata } from "next";
import CollectionClient from "@/components/sofa/CollectionClient";

export const metadata: Metadata = {
  title: "Sofa Collection",
  description:
    "Browse L-shape, straight, Chesterfield, recliner, and sofa cum bed designs available for custom order in Bharatpur, Chitwan.",
};

export default function CollectionPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-16 text-center text-espresso-muted">
          Loading collection...
        </div>
      }
    >
      <CollectionClient />
    </Suspense>
  );
}