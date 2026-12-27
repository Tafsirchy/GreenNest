import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPlantById, PLANTS } from "../data/plants";
import PlantCard from "./PlantCard";

// Curated 4-plant showcase: 50% pet-safe, balanced across light levels, excludes Aloe Vera (#4) shown in Plant of the Week
const CURATED_HOME_IDS = [1, 8, 7, 9];

const IndoorPlants = () => {
  const topPlants = CURATED_HOME_IDS.map((id) => getPlantById(id)).filter(Boolean);

  return (
    <section className="bg-gn-canvas py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-semibold leading-[1.15] tracking-[-0.015em] text-gn-forest sm:text-4xl">
              Top-rated indoor plants
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-gn-ink-muted sm:text-base">
              Four customer favorites balanced across low-light corners, pet-safe homes, and sunlit statement rooms.
            </p>
          </div>

          <Link
            href="/plants"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-gn-border bg-gn-surface px-5 py-2.5 text-sm font-semibold text-gn-forest transition-colors hover:border-gn-spruce hover:bg-gn-eucalyptus/45"
          >
            Explore all {PLANTS.length} plants
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {topPlants.map((plant) => (
            <PlantCard key={plant.plantId} plant={plant} ctaTone="forest" />
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndoorPlants;
