"use client";

import React from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Star, ShieldCheck } from "lucide-react";
import PlantImage from "./PlantImage";
import { useStore } from "../Provider/StoreProvider";
import { formatCurrency } from "../utils/pricing";

const PlantCard = ({ plant, ctaTone = "forest" }) => {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const saved = isWishlisted(plant.plantId);
  const inStock = (plant.availableStock ?? 0) > 0;

  const ctaClasses =
    ctaTone === "terracotta"
      ? "bg-gn-terracotta text-white hover:bg-gn-terracotta-hover"
      : "bg-gn-forest text-white hover:bg-gn-spruce";

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-gn-border bg-gn-surface transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-16px_rgba(18,53,36,0.22)]">
      <div className="relative aspect-[5/4] w-full overflow-hidden bg-gn-surface-subtle">
        <Link
          href={`/plants/${plant.plantId}`}
          className="block h-full w-full"
          aria-label={`View details for ${plant.plantName}`}
        >
          <PlantImage
            src={plant.image}
            alt={plant.plantName}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {plant.badge && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-gn-surface/95 px-2.5 py-1 text-xs font-semibold text-gn-forest shadow-xs backdrop-blur-xs">
            {plant.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(plant.plantId)}
          aria-label={
            saved
              ? `Remove ${plant.plantName} from wishlist`
              : `Save ${plant.plantName} to wishlist`
          }
          aria-pressed={saved}
          className={`absolute right-2.5 top-2.5 flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
            saved
              ? "border-gn-terracotta bg-gn-terracotta text-white"
              : "border-gn-border/80 bg-gn-surface/95 text-gn-forest hover:bg-gn-surface"
          }`}
        >
          <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} strokeWidth={1.75} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-display text-lg font-semibold leading-snug text-gn-ink line-clamp-2">
              <Link
                href={`/plants/${plant.plantId}`}
                className="transition-colors hover:text-gn-spruce"
              >
                {plant.plantName}
              </Link>
            </h3>
            <p className="mt-0.5 truncate text-xs italic text-gn-ink-muted">
              {plant.botanicalName}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1 rounded-full bg-gn-canvas px-2 py-0.5 text-xs font-semibold text-gn-ink tabular-nums">
            <Star className="h-3.5 w-3.5 fill-gn-gold text-gn-gold" strokeWidth={1.75} />
            {plant.rating.toFixed(1)}
          </div>
        </div>

        <div className="mb-4 mt-2.5 flex flex-wrap items-center gap-2 text-xs text-gn-ink-muted">
          <span>
            {plant.light} · {plant.careLevel}
          </span>
          {plant.petSafe && (
            <span className="inline-flex items-center gap-1 rounded-full bg-gn-eucalyptus px-2 py-0.5 font-medium text-gn-forest">
              <ShieldCheck className="h-3 w-3" strokeWidth={1.75} />
              Pet Safe
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-gn-border/70 pt-3">
          <div>
            <span className="block text-base font-bold text-gn-ink tabular-nums">
              {formatCurrency(plant.price)}
            </span>
            <span className="block text-xs text-gn-ink-muted">4&quot; ceramic pot</span>
          </div>

          <button
            type="button"
            disabled={!inStock}
            onClick={() =>
              addToCart(plant, { potSize: "sm", potColor: "terracotta", quantity: 1 })
            }
            className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${ctaClasses}`}
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.75} />
            {inStock ? "Add to Cart" : "Out of Stock"}
          </button>
        </div>
      </div>
    </article>
  );
};

export default PlantCard;
