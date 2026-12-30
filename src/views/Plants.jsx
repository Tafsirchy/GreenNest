"use client";

import React, { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import { PLANT_CATEGORIES, PLANTS } from "../data/plants";
import PlantCard from "../Components/PlantCard";

const CARE_LEVELS = ["All", "Easy", "Moderate", "Expert"];
const LIGHT_LEVELS = ["All", "Low Light", "Bright Indirect", "Direct Sun"];
const PRICE_CAPS = [
  { value: "all", label: "Any price" },
  { value: "25", label: "Under $25" },
  { value: "35", label: "Under $35" },
  { value: "50", label: "Under $50" },
];

const PlantsCatalog = ({ searchParams, router }) => {
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [careLevel, setCareLevel] = useState(searchParams.get("care") || "All");
  const [light, setLight] = useState(searchParams.get("light") || "All");
  const [petSafeOnly, setPetSafeOnly] = useState(searchParams.get("petSafe") === "true");
  const [maxPrice, setMaxPrice] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const clearAllFilters = () => {
    setQuery("");
    setCategory("All");
    setCareLevel("All");
    setLight("All");
    setPetSafeOnly(false);
    setMaxPrice("all");
    setSortBy("featured");
    router.replace("/plants");
  };

  const filteredPlants = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = PLANTS.filter((plant) => {
      if (
        q &&
        !plant.plantName.toLowerCase().includes(q) &&
        !plant.botanicalName.toLowerCase().includes(q) &&
        !plant.category.toLowerCase().includes(q) &&
        !plant.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (category !== "All") {
        if (category === "Pet Friendly") {
          if (!plant.petSafe) return false;
        } else if (category === "Air Purifier") {
          if (!plant.airPurifying && plant.category !== "Air Purifier") return false;
        } else if (plant.category !== category) {
          return false;
        }
      }
      if (careLevel !== "All" && plant.careLevel !== careLevel) return false;
      if (light !== "All" && plant.light !== light) return false;
      if (petSafeOnly && !plant.petSafe) return false;
      if (maxPrice !== "all" && plant.price > Number(maxPrice)) return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") sorted.sort((a, b) => b.rating - a.rating);
    else sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating);

    return sorted;
  }, [query, category, careLevel, light, petSafeOnly, maxPrice, sortBy]);

  const activeFilters = [
    category !== "All" && { label: category, clear: () => setCategory("All") },
    careLevel !== "All" && { label: `${careLevel} Care`, clear: () => setCareLevel("All") },
    light !== "All" && { label: light, clear: () => setLight("All") },
    petSafeOnly && { label: "Pet Safe", clear: () => setPetSafeOnly(false) },
    maxPrice !== "all" && { label: `Under $${maxPrice}`, clear: () => setMaxPrice("all") },
    query.trim() && { label: `“${query.trim()}”`, clear: () => setQuery("") },
  ].filter(Boolean);

  return (
    <div className="bg-gn-canvas">
      {/* Catalog Header */}
      <section className="border-b border-gn-border bg-gn-surface">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-display text-4xl font-semibold text-gn-forest sm:text-5xl">
                Indoor Plant Shop
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-gn-ink-muted sm:text-base">
                Every plant is grown in breathable nursery soil and available in three ceramic pot sizes and finishes.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1 sm:w-72">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gn-ink-muted"
                  strokeWidth={1.75}
                />
                <label htmlFor="plant-search" className="sr-only">
                  Search plants
                </label>
                <input
                  id="plant-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search species, light, or name..."
                  className="min-h-[44px] w-full rounded-full border border-gn-border bg-gn-canvas pl-11 pr-4 text-sm text-gn-ink placeholder:text-gn-ink-muted focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="plant-sort" className="sr-only">
                  Sort plants
                </label>
                <select
                  id="plant-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="min-h-[44px] rounded-full border border-gn-border bg-gn-surface px-4 text-sm font-medium text-gn-ink focus:border-gn-spruce focus:outline-none"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="rating">Sort: Top Rated</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>

                <button
                  type="button"
                  onClick={() => setShowMobileFilters((prev) => !prev)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-gn-border bg-gn-surface px-4 text-sm font-medium text-gn-forest lg:hidden"
                >
                  <SlidersHorizontal className="h-4 w-4" strokeWidth={1.75} />
                  Filters
                </button>
              </div>
            </div>
          </div>

          {/* Category Quick Pills */}
          <div className="mt-7 flex flex-wrap gap-2">
            {["All", ...PLANT_CATEGORIES].map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? "bg-gn-forest text-white"
                      : "border border-gn-border bg-gn-canvas text-gn-ink-muted hover:border-gn-spruce/50 hover:text-gn-forest"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Catalog Area */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Faceted Filter Sidebar */}
          <aside className={`${showMobileFilters ? "block" : "hidden"} lg:col-span-3 lg:block`}>
            <div className="sticky top-24 space-y-6 rounded-2xl border border-gn-border bg-gn-surface p-6">
              <div className="flex items-center justify-between border-b border-gn-border pb-3">
                <h2 className="font-display text-xl font-semibold text-gn-ink">Refine</h2>
                {activeFilters.length > 0 && (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="text-xs font-semibold text-gn-terracotta hover:underline"
                  >
                    Reset all
                  </button>
                )}
              </div>

              {/* Pet Safe Toggle */}
              <div className="flex items-center justify-between gap-3 rounded-xl bg-gn-eucalyptus/60 p-3.5">
                <label
                  htmlFor="pet-safe-toggle"
                  className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-gn-forest"
                >
                  <ShieldCheck className="h-4 w-4 text-gn-spruce" strokeWidth={1.75} />
                  Pet-Safe Only
                </label>
                <input
                  id="pet-safe-toggle"
                  type="checkbox"
                  checked={petSafeOnly}
                  onChange={(e) => setPetSafeOnly(e.target.checked)}
                  className="h-5 w-5 rounded border-gn-spruce accent-gn-spruce"
                />
              </div>

              {/* Light Filter */}
              <div>
                <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-gn-ink-muted">
                  Room Light
                </h3>
                <div className="mt-2.5 flex flex-col gap-1.5">
                  {LIGHT_LEVELS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setLight(lvl)}
                      className={`rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                        light === lvl
                          ? "bg-gn-forest text-white"
                          : "text-gn-ink hover:bg-gn-canvas"
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Care Level Filter */}
              <div>
                <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-gn-ink-muted">
                  Care Level
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {CARE_LEVELS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setCareLevel(lvl)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        careLevel === lvl
                          ? "bg-gn-spruce text-white"
                          : "border border-gn-border bg-gn-canvas text-gn-ink-muted hover:text-gn-ink"
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <label
                  htmlFor="price-cap"
                  className="block font-sans text-xs font-semibold uppercase tracking-wider text-gn-ink-muted"
                >
                  Price Range
                </label>
                <select
                  id="price-cap"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="mt-2 min-h-[42px] w-full rounded-xl border border-gn-border bg-gn-canvas px-3 text-sm text-gn-ink focus:border-gn-spruce focus:outline-none"
                >
                  {PRICE_CAPS.map((cap) => (
                    <option key={cap.value} value={cap.value}>
                      {cap.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-gn-ink-muted tabular-nums">
                Showing <strong className="text-gn-ink">{filteredPlants.length}</strong> of{" "}
                {PLANTS.length} plants
              </p>

              {activeFilters.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  {activeFilters.map((f) => (
                    <button
                      key={f.label}
                      type="button"
                      onClick={f.clear}
                      className="inline-flex items-center gap-1.5 rounded-full bg-gn-eucalyptus px-3 py-1 text-xs font-semibold text-gn-forest hover:bg-gn-border"
                    >
                      {f.label}
                      <X className="h-3.5 w-3.5" strokeWidth={2} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {filteredPlants.length === 0 ? (
              <div className="rounded-3xl border border-gn-border bg-gn-surface p-12 text-center">
                <h2 className="font-display text-2xl font-semibold text-gn-ink">
                  No plants match those exact filters
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-gn-ink-muted">
                  Try widening your room light or price preference, or reset all filters to browse the full greenhouse.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-6 rounded-full bg-gn-terracotta px-6 py-3 text-sm font-semibold text-white hover:bg-gn-terracotta-hover"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredPlants.map((plant) => (
                  <PlantCard key={plant.plantId} plant={plant} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Plants = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  return (
    <PlantsCatalog
      key={searchParams.toString()}
      searchParams={searchParams}
      router={router}
    />
  );
};

export default Plants;
