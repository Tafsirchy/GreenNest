"use client";

import React, { useContext } from "react";
import Link from "next/link";
import { ArrowRight, Heart, ShoppingBag } from "lucide-react";
import { useStore } from "../Provider/StoreProvider";
import { AuthContext } from "../Provider/AuthProvider";
import { getPlantById } from "../data/plants";
import PlantCard from "../Components/PlantCard";

const Wishlist = () => {
  const { user } = useContext(AuthContext);
  const { wishlistIds, addToCart } = useStore();

  const savedPlants = wishlistIds.map((id) => getPlantById(id)).filter(Boolean);

  const handleMoveAllToCart = () => {
    savedPlants.forEach((plant, idx) => {
      addToCart(plant, {
        potSize: "sm",
        potColor: "terracotta",
        quantity: 1,
        openDrawer: idx === savedPlants.length - 1,
      });
    });
  };

  return (
    <div className="bg-gn-canvas py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-gn-border pb-6 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-display text-4xl font-semibold text-gn-forest">
              Saved Wishlist
            </h1>
            <p className="mt-1.5 text-sm text-gn-ink-muted tabular-nums">
              {savedPlants.length} {savedPlants.length === 1 ? "plant" : "plants"} saved for your home.
            </p>
          </div>

          {savedPlants.length > 0 && (
            <button
              type="button"
              onClick={handleMoveAllToCart}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gn-terracotta px-6 py-2.5 text-sm font-semibold text-white hover:bg-gn-terracotta-hover"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
              Add All to Cart
            </button>
          )}
        </div>

        {!user && savedPlants.length > 0 && (
          <div className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-gn-border bg-gn-eucalyptus/60 p-4 sm:flex-row sm:items-center">
            <p className="text-sm text-gn-forest">
              Saved locally in this browser. Sign in to merge your wishlist into your personal dashboard.
            </p>
            <Link
              href="/auth/login?next=%2Fwishlist"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gn-forest px-4 py-2 text-xs font-semibold text-white hover:bg-gn-spruce"
            >
              Sign In
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          </div>
        )}

        {savedPlants.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-gn-border bg-gn-surface p-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gn-eucalyptus text-gn-forest">
              <Heart className="h-6 w-6" strokeWidth={1.75} />
            </div>
            <h2 className="mt-4 font-display text-2xl font-semibold text-gn-ink">
              Nothing saved yet
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-gn-ink-muted">
              Heart your favorite indoor plants while browsing so you can compare light needs and sizes side by side.
            </p>
            <Link
              href="/plants"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gn-terracotta px-6 py-3 text-sm font-semibold text-white hover:bg-gn-terracotta-hover"
            >
              Browse Indoor Plants
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedPlants.map((plant) => (
              <PlantCard key={plant.plantId} plant={plant} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
