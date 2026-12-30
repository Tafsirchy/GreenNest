import React, { Suspense } from "react";
import ConsultationForm from "@/views/ConsultationForm";
import { ConsultationPageSkeleton } from "@/Components/Skeletons";

export const metadata = {
  title: "Book a Botanist Consultation",
  description:
    "Schedule a 1-on-1 video session with a GreenNest botanist for room light mapping, plant rescue, or interior styling.",
};

export default function ConsultationPage() {
  return (
    <Suspense fallback={<ConsultationPageSkeleton />}>
      <ConsultationForm />
    </Suspense>
  );
}
