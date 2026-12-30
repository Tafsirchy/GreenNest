import React from "react";
import PlantDetails from "@/views/PlantDetails";
import { getPlantById, PLANTS } from "@/data/plants";

export function generateStaticParams() {
  return PLANTS.map((plant) => ({ id: String(plant.plantId) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const plant = getPlantById(id);

  if (!plant) {
    return {
      title: "Plant Not Found",
      description: "The requested indoor plant could not be found in the GreenNest catalog.",
    };
  }

  return {
    title: `${plant.plantName} (${plant.botanicalName})`,
    description: plant.description,
    openGraph: {
      title: `${plant.plantName} — GreenNest`,
      description: plant.description,
      images: [{ url: plant.image, alt: plant.plantName }],
    },
  };
}

export default async function PlantDetailsPage({ params }) {
  const { id } = await params;
  return <PlantDetails id={id} />;
}
