import React from "react";
import Link from "next/link";
import { ArrowRight, Leaf, PackageCheck, ShieldCheck, Sprout } from "lucide-react";
import PlantImage from "../Components/PlantImage";
import { EXPERTS } from "../data/experts";

const VALUES = [
  {
    icon: Sprout,
    title: "Nursery-acclimated first",
    body: "Every plant spends three weeks transitioning from greenhouse humidity to indoor apartment light before shipping.",
  },
  {
    icon: PackageCheck,
    title: "Plastic-free breathable transit",
    body: "We ship in custom molded pulp sleeves and kraft insulation—zero foam peanuts, zero snapped stems.",
  },
  {
    icon: ShieldCheck,
    title: "30-day healthy arrival pledge",
    body: "If foliage arrives stressed or damaged in transit, our botanists replace it promptly and walk you through recovery.",
  },
  {
    icon: Leaf,
    title: "Care doesn’t end at delivery",
    body: "Every order unlocks complimentary botanist check-ins and lifetime access to our symptom diagnostic hub.",
  },
];

const About = () => {
  return (
    <div className="bg-gn-canvas">
      <section className="border-b border-gn-border bg-gn-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <h1 className="font-display text-4xl font-semibold leading-tight text-gn-forest sm:text-5xl">
              A calmer way to bring living nature indoors.
            </h1>
            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-gn-ink-muted">
              GreenNest started with a simple observation: most people don’t lack a “green thumb”—they are simply sold greenhouse plants with zero guidance for real indoor light. We pair resilient nursery-grown species with handcrafted ceramic planters and honest botanist support.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/plants"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-gn-terracotta px-7 py-3 text-sm font-semibold text-white hover:bg-gn-terracotta-hover"
              >
                Explore the Greenhouse
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
              <Link
                href="/consultation"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-gn-forest/25 bg-gn-canvas px-6 py-3 text-sm font-semibold text-gn-forest hover:border-gn-forest"
              >
                Meet Our Botanists
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-gn-border bg-gn-surface-subtle">
              <PlantImage
                src="https://images.unsplash.com/photo-1466781783364-36c955e42a7f?auto=format&fit=crop&w=1000&q=85"
                alt="GreenNest botanical nursery rows"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <h2 className="font-display text-3xl font-semibold text-gn-forest sm:text-4xl">
          How we grow and pack
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <article
                key={val.title}
                className="flex items-start gap-4 rounded-2xl border border-gn-border bg-gn-surface p-6"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gn-eucalyptus text-gn-forest">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-gn-ink">{val.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gn-ink-muted">{val.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-t border-gn-border bg-gn-surface py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-semibold text-gn-forest sm:text-4xl">
                Our botanical team
              </h2>
              <p className="mt-2 text-sm text-gn-ink-muted">
                Every plant order and care consultation is backed by working horticulturists.
              </p>
            </div>
            <Link
              href="/consultation"
              className="text-sm font-semibold text-gn-terracotta hover:underline"
            >
              Book a 1-on-1 session →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {EXPERTS.map((expert) => (
              <div
                key={expert.id}
                className="overflow-hidden rounded-2xl border border-gn-border bg-gn-canvas/50"
              >
                <PlantImage
                  src={expert.img}
                  alt={expert.name}
                  className="aspect-square w-full object-cover"
                />
                <div className="p-4">
                  <h3 className="font-display text-lg font-semibold text-gn-ink">{expert.name}</h3>
                  <p className="mt-0.5 text-xs font-medium text-gn-spruce">{expert.role}</p>
                  <p className="mt-2 text-xs text-gn-ink-muted">{expert.experience}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
