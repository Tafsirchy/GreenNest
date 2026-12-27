import React from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles, Star } from "lucide-react";
import { TESTIMONIALS } from "../data/testimonials";
import { getPlantById, PLANTS } from "../data/plants";
import PlantImage from "./PlantImage";

const TOTAL_REVIEWS = PLANTS.reduce((sum, p) => sum + (p.reviewCount || 0), 0);
const WEIGHTED_RATING =
  TOTAL_REVIEWS > 0
    ? (
        PLANTS.reduce((sum, p) => sum + p.rating * (p.reviewCount || 0), 0) / TOTAL_REVIEWS
      ).toFixed(1)
    : "4.8";

const TestimonialsSection = () => {
  const [featured, ...secondary] = TESTIMONIALS;
  const featuredPlant = featured ? getPlantById(featured.plantId) : null;

  return (
    <section className="bg-gn-canvas py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Balanced Header with Catalog-Derived Rating Proof */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold leading-[1.15] tracking-[-0.015em] text-gn-forest sm:text-4xl">
              Grown in real apartments and studios
            </h2>
            <p className="mt-2 text-sm text-gn-ink-muted sm:text-base">
              Notes from plant owners who paired our nursery foliage with room-specific care advice.
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-3 self-start rounded-full border border-gn-border bg-gn-surface px-4 py-2.5 sm:self-auto">
            <div
              className="flex items-center gap-0.5 text-gn-gold"
              aria-label={`${WEIGHTED_RATING} out of 5 average rating`}
            >
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="h-3.5 w-3.5 fill-current" strokeWidth={1.75} />
              ))}
            </div>
            <span className="text-xs font-semibold text-gn-ink tabular-nums">
              {WEIGHTED_RATING} average · {TOTAL_REVIEWS.toLocaleString()} reviews
            </span>
          </div>
        </div>

        {/* Asymmetric Editorial Proof Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Featured Deep Forest Story */}
          {featured && (
            <figure className="flex flex-col justify-between rounded-3xl bg-gn-forest p-7 text-white shadow-[0_20px_44px_-24px_rgba(18,53,36,0.45)] sm:p-9 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="flex items-center gap-1 text-gn-eucalyptus"
                    aria-label={`${featured.rating} out of 5 stars`}
                  >
                    {Array.from({ length: featured.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" strokeWidth={1.75} />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-gn-eucalyptus/90">
                    <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />
                    Customer story
                  </span>
                </div>

                <blockquote className="mt-6 font-display text-xl font-normal italic leading-relaxed text-white sm:text-2xl">
                  “{featured.quote}”
                </blockquote>
              </div>

              <div className="mt-8 space-y-5">
                <figcaption className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-xs font-bold text-gn-eucalyptus">
                    {featured.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{featured.name}</p>
                    <p className="text-xs text-white/75">{featured.location}</p>
                  </div>
                </figcaption>

                {featuredPlant && (
                  <Link
                    href={`/plants/${featuredPlant.plantId}`}
                    className="group flex items-center justify-between gap-3 rounded-2xl bg-white/10 p-3 transition-colors hover:bg-white/15"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <PlantImage
                        src={featuredPlant.image}
                        alt={featuredPlant.plantName}
                        className="h-11 w-11 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-white">
                          {featured.plantOwned}
                        </p>
                        <p className="text-xs text-gn-eucalyptus">Shop featured plant</p>
                      </div>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-colors group-hover:bg-gn-terracotta">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                  </Link>
                )}
              </div>
            </figure>
          )}

          {/* Stacked Editorial Stories */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {secondary.map((item) => {
              const plant = getPlantById(item.plantId);
              return (
                <figure
                  key={item.id}
                  className="flex flex-1 flex-col justify-between rounded-3xl border border-gn-border bg-gn-surface p-6 transition-shadow hover:shadow-[0_14px_32px_-20px_rgba(18,53,36,0.2)] sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className="flex items-center gap-0.5 text-gn-gold"
                        aria-label={`${item.rating} out of 5 stars`}
                      >
                        {Array.from({ length: item.rating }).map((_, idx) => (
                          <Star key={idx} className="h-4 w-4 fill-current" strokeWidth={1.75} />
                        ))}
                      </div>
                      <span className="text-xs font-medium text-gn-spruce">Customer story</span>
                    </div>

                    <blockquote className="mt-4 max-w-[60ch] text-base leading-relaxed text-gn-ink">
                      “{item.quote}”
                    </blockquote>
                  </div>

                  <div className="mt-6 flex flex-col justify-between gap-4 border-t border-gn-border/80 pt-5 sm:flex-row sm:items-center">
                    <figcaption className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gn-eucalyptus text-xs font-bold text-gn-forest">
                        {item.initials}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-gn-ink">{item.name}</p>
                        <p className="text-xs text-gn-ink-muted">{item.location}</p>
                      </div>
                    </figcaption>

                    {plant && (
                      <Link
                        href={`/plants/${plant.plantId}`}
                        className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-gn-canvas py-1.5 pl-1.5 pr-3.5 transition-colors hover:bg-gn-eucalyptus/65"
                      >
                        <PlantImage
                          src={plant.image}
                          alt={plant.plantName}
                          className="h-8 w-8 rounded-full object-cover"
                        />
                        <span className="text-xs font-semibold text-gn-forest">
                          {item.plantOwned}
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-gn-spruce transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.75}
                        />
                      </Link>
                    )}
                  </div>
                </figure>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
