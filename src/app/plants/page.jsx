import React, { Suspense } from "react";
import Plants from "@/views/Plants";
import { CatalogPageSkeleton } from "@/Components/Skeletons";

export const metadata = {
  title: "Indoor Plant Shop",
  description:
    "Browse 16 nursery-grown indoor plants by light, pet safety, care difficulty, and ceramic pot style.",
};

export default function PlantsPage() {
  return (
    <Suspense fallback={<CatalogPageSkeleton />}>
      <Plants />
    </Suspense>
  );
}
