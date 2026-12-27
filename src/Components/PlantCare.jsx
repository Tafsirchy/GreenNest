import React from "react";
import Link from "next/link";
import { ArrowRight, Droplets, Sprout, Stethoscope, Sun } from "lucide-react";
import { CARE_PILLARS } from "../data/careGuides";

const PILLAR_ICONS = {
  watering: Droplets,
  light: Sun,
  soil: Sprout,
};

const PlantCare = () => {
  const highlights = CARE_PILLARS.slice(0, 3);

  return (
    <section className="bg-gn-surface py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-semibold leading-[1.15] tracking-[-0.015em] text-gn-forest sm:text-4xl">
              Practical care, minus the guesswork
            </h2>
            <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-gn-ink-muted sm:text-base">
              Every GreenNest plant ships with a tailored care card, and our online Care Hub helps you diagnose yellowing leaves, crispy tips, or pests in under a minute.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/care"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gn-forest px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gn-spruce"
              >
                <Stethoscope className="h-4 w-4" strokeWidth={1.75} />
                Open Care &amp; Diagnostic Hub
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-gn-border rounded-3xl bg-gn-canvas">
              {highlights.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.id] || Sprout;
                return (
                  <Link
                    key={pillar.id}
                    href={`/care#${pillar.id}`}
                    className="group flex items-start gap-4 p-6 transition-colors first:rounded-t-3xl last:rounded-b-3xl hover:bg-gn-surface-subtle/60 sm:p-7"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gn-eucalyptus text-gn-forest transition-colors group-hover:bg-gn-forest group-hover:text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-xl font-semibold text-gn-ink group-hover:text-gn-spruce">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-gn-ink-muted">
                        {pillar.summary}
                      </p>
                    </div>
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-gn-spruce transition-transform group-hover:translate-x-0.5 group-hover:text-gn-forest">
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlantCare;
