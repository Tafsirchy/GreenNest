import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PLANTS } from "../data/plants";
import PlantImage from "./PlantImage";

const COLLECTIONS = [
  {
    title: "Low-Light Hardy",
    subtitle: "Thrives in shaded bedrooms & offices",
    to: "/plants?light=Low%20Light",
    count: PLANTS.filter((p) => p.light === "Low Light").length,
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Pet-Safe Sanctuary",
    subtitle: "Non-toxic for curious cats & dogs",
    to: "/plants?petSafe=true",
    count: PLANTS.filter((p) => p.petSafe).length,
    image:
      "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Air Purifiers",
    subtitle: "Fresh foliage for restful living rooms",
    to: "/plants?category=Air%20Purifier",
    count: PLANTS.filter((p) => p.airPurifying).length,
    image:
      "https://images.unsplash.com/photo-1512428813834-c702c7702b78?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Statement Foliage",
    subtitle: "Sculptural anchors for sunlit corners",
    to: "/plants?category=Statement%20Foliage",
    count: PLANTS.filter((p) => p.category === "Statement Foliage").length,
    image:
      "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=900&q=85",
  },
];

const CategoryShowcase = () => {
  return (
    <section className="bg-gn-surface py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.015em] text-gn-forest sm:text-4xl">
              Shop by how you live
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-gn-ink-muted sm:text-base">
              Match plants to your room’s natural light, household pets, and weekly rhythm.
            </p>
          </div>
          <Link
            href="/plants"
            className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full border border-gn-border bg-gn-canvas px-4 py-2 text-sm font-semibold text-gn-forest transition-colors hover:border-gn-spruce hover:bg-gn-eucalyptus/50"
          >
            View full collection
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COLLECTIONS.map((col) => (
            <Link
              key={col.title}
              href={col.to}
              className="group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-2xl border border-gn-border bg-gn-forest transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(18,53,36,0.45)]"
            >
              <PlantImage
                src={col.image}
                alt={col.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />

              {/* Grounded Botanical Forest Scrim for WCAG AAA legibility */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-gn-forest/95 via-gn-forest/35 to-gn-forest/10 transition-opacity duration-300 group-hover:from-gn-forest" />

              {/* Top live species count */}
              <div className="relative z-10 flex items-center justify-between p-4">
                <span className="rounded-full bg-gn-surface/92 px-3 py-1 text-xs font-semibold text-gn-forest shadow-xs backdrop-blur-xs tabular-nums">
                  {col.count} species
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-gn-forest/45 text-white backdrop-blur-xs transition-all duration-200 group-hover:border-gn-terracotta group-hover:bg-gn-terracotta group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </div>

              {/* Bottom editorial caption anchored cleanly */}
              <div className="relative z-10 p-5 pt-10 text-white">
                <h3 className="font-display text-2xl font-semibold leading-snug text-white">
                  {col.title}
                </h3>
                <p className="mt-1.5 text-sm leading-snug text-white/85">
                  {col.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;
