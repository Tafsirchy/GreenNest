"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Star } from "lucide-react";
import { EXPERTS } from "../data/experts";
import { useStore } from "../Provider/StoreProvider";
import PlantImage from "./PlantImage";

const PlantExpert = () => {
  const { openExpertModal } = useStore();

  return (
    <section className="bg-gn-canvas py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-semibold leading-[1.15] tracking-[-0.015em] text-gn-forest sm:text-4xl">
              Meet our resident botanists
            </h2>
            <p className="mt-2 max-w-xl text-sm text-gn-ink-muted sm:text-base">
              Real plant scientists and interior stylists ready to diagnose yellowing leaves, plan room light, or rescue struggling roots.
            </p>
          </div>
          <Link
            href="/consultation"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-gn-border bg-gn-surface px-5 py-2.5 text-sm font-semibold text-gn-forest transition-colors hover:border-gn-spruce hover:bg-gn-eucalyptus/45"
          >
            <Calendar className="h-4 w-4" strokeWidth={1.75} />
            Schedule a Session
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERTS.map((expert) => (
            <article
              key={expert.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gn-border bg-gn-surface transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-16px_rgba(18,53,36,0.2)]"
            >
              <button
                type="button"
                onClick={() => openExpertModal(expert)}
                className="relative aspect-[4/4] w-full overflow-hidden bg-gn-surface-subtle text-left"
                aria-label={`View full profile for ${expert.name}`}
              >
                <PlantImage
                  src={expert.img}
                  alt={expert.name}
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </button>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-gn-ink">
                    <button
                      type="button"
                      onClick={() => openExpertModal(expert)}
                      className="text-left hover:text-gn-spruce"
                    >
                      {expert.name}
                    </button>
                  </h3>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gn-canvas px-2 py-0.5 text-xs font-semibold text-gn-ink tabular-nums">
                    <Star className="h-3.5 w-3.5 fill-gn-gold text-gn-gold" strokeWidth={1.75} />
                    {expert.rating.toFixed(1)}
                  </span>
                </div>

                <p className="mt-1 text-xs font-semibold text-gn-spruce">{expert.role}</p>
                <p className="mb-4 mt-2.5 text-sm leading-relaxed text-gn-ink-muted line-clamp-3">
                  {expert.specialization}
                </p>

                <div className="mt-auto flex items-center justify-between gap-2 border-t border-gn-border/70 pt-3">
                  <button
                    type="button"
                    onClick={() => openExpertModal(expert)}
                    className="inline-flex min-h-[44px] items-center rounded-full px-2 text-xs font-semibold text-gn-forest hover:underline"
                  >
                    View profile
                  </button>
                  <Link
                    href={`/consultation?expert=${expert.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-full px-3 text-xs font-semibold text-gn-spruce transition-colors hover:bg-gn-eucalyptus/60 hover:text-gn-forest"
                  >
                    Book now
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlantExpert;
