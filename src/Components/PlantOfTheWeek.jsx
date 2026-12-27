"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Droplets, ShoppingBag, Sun } from "lucide-react";
import { getPlantById } from "../data/plants";
import { useStore } from "../Provider/StoreProvider";
import { formatCurrency } from "../utils/pricing";
import PlantImage from "./PlantImage";

const PlantOfTheWeek = () => {
  const { addToCart } = useStore();
  const aloe = getPlantById(4);

  if (!aloe) return null;
  const inStock = (aloe.availableStock ?? 0) > 0;

  return (
    <section className="bg-gn-surface py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 overflow-hidden rounded-3xl border border-gn-border bg-gn-canvas lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <PlantImage
              src="/images/alovera.jpg"
              alt="Aloe Vera — Plant of the Week"
              className="h-[340px] w-full object-cover sm:h-[440px] lg:h-[520px]"
            />
            <span className="absolute left-5 top-5 rounded-full bg-gn-surface/95 px-4 py-1.5 text-xs font-semibold text-gn-forest shadow-sm">
              Plant of the Week
            </span>
          </div>

          <div className="p-7 sm:p-10 lg:col-span-6 lg:p-12">
            <h2 className="font-display text-3xl font-semibold leading-[1.15] tracking-[-0.015em] text-gn-forest sm:text-4xl">
              {aloe.plantName}
            </h2>
            <p className="mt-1 text-sm italic text-gn-ink-muted">{aloe.botanicalName}</p>

            <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-gn-ink-muted sm:text-base">
              {aloe.description} Ready to anchor a bright kitchen windowsill with sculptural symmetry and natural soothing gel on hand.
            </p>

            <div className="mt-6 grid max-w-md grid-cols-2 gap-3">
              <div className="rounded-xl bg-gn-surface p-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-gn-forest">
                  <Sun className="h-4 w-4 text-gn-spruce" strokeWidth={1.75} />
                  Sunlight
                </div>
                <p className="mt-1 text-sm text-gn-ink">{aloe.light}</p>
              </div>
              <div className="rounded-xl bg-gn-surface p-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-gn-forest">
                  <Droplets className="h-4 w-4 text-gn-spruce" strokeWidth={1.75} />
                  Watering
                </div>
                <p className="mt-1 text-sm text-gn-ink">{aloe.water}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div>
                <span className="block font-display text-3xl font-semibold text-gn-forest tabular-nums">
                  {formatCurrency(aloe.price)}
                </span>
                <span className="block text-xs text-gn-ink-muted">4&quot; Kiln Terracotta pot</span>
              </div>

              <button
                type="button"
                disabled={!inStock}
                onClick={() =>
                  addToCart(aloe, { potSize: "sm", potColor: "terracotta", quantity: 1 })
                }
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gn-terracotta px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-gn-terracotta-hover disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                {inStock ? "Add to Cart" : "Out of Stock"}
              </button>

              <Link
                href={`/plants/${aloe.plantId}`}
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-full border border-gn-border bg-gn-surface px-5 py-3 text-sm font-semibold text-gn-forest transition-colors hover:border-gn-spruce hover:bg-gn-eucalyptus/45"
              >
                Full Care Guide
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlantOfTheWeek;
