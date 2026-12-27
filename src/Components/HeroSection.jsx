import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Leaf, PackageCheck, ShieldCheck, Sprout } from "lucide-react";
import { PLANTS } from "../data/plants";
import { EXPERTS } from "../data/experts";
import PlantImage from "./PlantImage";
import MascotTree from "./MascotTree";

const TRUST_ITEMS = [
  { icon: ShieldCheck, text: "30-day healthy arrival guarantee" },
  { icon: Sprout, text: "Nursery-acclimated root systems" },
  { icon: PackageCheck, text: "Plastic-free breathable transit" },
  { icon: Leaf, text: "Complimentary 20-min botanist check" },
];

const TOTAL_REVIEWS = PLANTS.reduce((sum, p) => sum + (p.reviewCount || 0), 0);
const WEIGHTED_RATING =
  TOTAL_REVIEWS > 0
    ? (
        PLANTS.reduce((sum, p) => sum + p.rating * (p.reviewCount || 0), 0) / TOTAL_REVIEWS
      ).toFixed(1)
    : "4.8";
const TOTAL_SESSIONS =
  Math.floor(EXPERTS.reduce((sum, e) => sum + (e.sessionsCompleted || 0), 0) / 100) * 100;

const HeroSection = () => {
  return (
    <section className="bg-gn-canvas">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-gn-forest sm:text-5xl lg:text-[3.5rem]">
              Bring living calm into every room you inhabit.
            </h1>

            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-gn-ink-muted sm:text-lg">
              Nursery-grown indoor plants paired with kiln-fired ceramic planters and honest, room-matched guidance from working botanists—so your foliage thrives long after delivery day.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/plants"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-gn-terracotta px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-gn-terracotta-hover sm:text-base"
              >
                Shop Indoor Plants
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>

              <Link
                href="/consultation"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-gn-forest/30 bg-gn-surface px-6 py-3 text-sm font-semibold text-gn-forest transition-colors hover:border-gn-forest hover:bg-gn-eucalyptus/40 sm:text-base"
              >
                <Calendar className="h-4 w-4" strokeWidth={1.75} />
                Book a Botanist
              </Link>
            </div>

            <div className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-gn-border pt-7">
              <div>
                <p className="font-display text-2xl font-semibold text-gn-forest tabular-nums sm:text-3xl">
                  {PLANTS.length}
                </p>
                <p className="mt-0.5 text-xs text-gn-ink-muted">Curated species</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-gn-forest tabular-nums sm:text-3xl">
                  {WEIGHTED_RATING}
                </p>
                <p className="mt-0.5 text-xs text-gn-ink-muted">Average plant rating</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-gn-forest tabular-nums sm:text-3xl">
                  {TOTAL_SESSIONS.toLocaleString()}+
                </p>
                <p className="mt-0.5 text-xs text-gn-ink-muted">Botanist sessions</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
              <div className="overflow-hidden rounded-3xl border border-gn-border bg-gn-surface-subtle shadow-[0_24px_48px_-24px_rgba(18,53,36,0.28)] sm:col-span-8">
                <PlantImage
                  src="https://images.unsplash.com/photo-1463320898484-cdee8141c787?auto=format&fit=crop&w=1000&q=85"
                  alt="Sunlit interior with indoor houseplants in ceramic planters"
                  loading="eager"
                  className="aspect-[4/3] w-full object-cover sm:aspect-[4/5]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 sm:col-span-4 sm:flex sm:flex-col">
                <div className="overflow-hidden rounded-2xl border border-gn-border bg-gn-surface-subtle">
                  <PlantImage
                    src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=600&q=80"
                    alt="Hand-potted houseplant foliage detail"
                    loading="eager"
                    className="h-full min-h-[160px] w-full object-cover sm:aspect-square sm:h-auto"
                  />
                </div>
                <a
                  href="#plant-finder"
                  className="group flex flex-1 flex-col justify-between rounded-2xl bg-gn-forest p-4 text-white transition-colors duration-200 hover:bg-gn-spruce sm:p-5"
                >
                  <div className="flex flex-1 items-center justify-center py-1">
                    <MascotTree className="h-24 w-24 transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-[1.04] sm:h-32 sm:w-32" />
                  </div>
                  <div className="mt-2">
                    <p className="font-display text-base font-medium leading-snug text-white sm:text-lg">
                      Not sure what suits your light?
                    </p>
                    <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-gn-eucalyptus underline-offset-4 group-hover:underline">
                      Take the 30-sec quiz
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        strokeWidth={1.75}
                      />
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grounded Deep Forest Trust Strip */}
      <div className="bg-gn-forest text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.text} className="flex items-center gap-3 text-sm text-white/90">
                <Icon className="h-4 w-4 shrink-0 text-gn-eucalyptus" strokeWidth={1.75} />
                <span>{item.text}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
