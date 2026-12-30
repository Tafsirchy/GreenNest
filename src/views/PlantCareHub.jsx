"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Droplets,
  Leaf,
  Sprout,
  Sun,
  Wind,
} from "lucide-react";
import { CARE_PILLARS, DIAGNOSTIC_SYMPTOMS } from "../data/careGuides";
import { getPlantById } from "../data/plants";
import PlantCard from "../Components/PlantCard";

const PILLAR_ICONS = {
  watering: Droplets,
  light: Sun,
  soil: Sprout,
  fertilizing: Leaf,
  humidity: Wind,
};

const PlantCareHub = () => {
  const [selectedSymptomId, setSelectedSymptomId] = useState(DIAGNOSTIC_SYMPTOMS[0].id);

  const activeSymptom =
    DIAGNOSTIC_SYMPTOMS.find((s) => s.id === selectedSymptomId) || DIAGNOSTIC_SYMPTOMS[0];
  const recommendedPlants = activeSymptom.recommendedPlantIds
    .map((id) => getPlantById(id))
    .filter(Boolean);

  return (
    <div className="bg-gn-canvas">
      {/* Header */}
      <section className="border-b border-gn-border bg-gn-surface">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-display text-4xl font-semibold text-gn-forest sm:text-5xl">
                Plant Care &amp; Diagnostic Hub
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-gn-ink-muted sm:text-base">
                Spot what your plant is telling you, follow step-by-step recovery routines, or bring a stubborn case directly to our botanists.
              </p>
            </div>
            <Link
              href="/consultation?session=plant-rescue"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-gn-terracotta px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-gn-terracotta-hover"
            >
              <Calendar className="h-4 w-4" strokeWidth={1.75} />
              Book Plant Rescue Diagnosis
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Symptom Diagnostic */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <h2 className="font-display text-3xl font-semibold text-gn-ink sm:text-4xl">
          What symptom are you noticing?
        </h2>
        <p className="mt-2 text-sm text-gn-ink-muted">
          Select a visible sign below to review the most likely causes and immediate recovery steps.
        </p>

        <div className="mt-6 flex flex-wrap gap-2.5" role="tablist" aria-label="Plant symptoms">
          {DIAGNOSTIC_SYMPTOMS.map((symptom) => {
            const active = symptom.id === activeSymptom.id;
            return (
              <button
                key={symptom.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedSymptomId(symptom.id)}
                className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-gn-forest text-white"
                    : "border border-gn-border bg-gn-surface text-gn-ink hover:border-gn-spruce/60"
                }`}
              >
                {symptom.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 rounded-3xl border border-gn-border bg-gn-surface p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="font-display text-2xl font-semibold text-gn-forest">
                {activeSymptom.label}
              </h3>
              <span className="rounded-full bg-gn-eucalyptus px-3 py-1 text-xs font-semibold text-gn-forest">
                {activeSymptom.urgency}
              </span>
            </div>

            <h4 className="mt-5 font-sans text-xs font-semibold uppercase tracking-wider text-gn-ink-muted">
              Most likely causes
            </h4>
            <ul className="mt-3 space-y-2.5">
              {activeSymptom.likelyCauses.map((cause) => (
                <li key={cause} className="flex items-start gap-2.5 text-sm text-gn-ink">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-gn-terracotta"
                    strokeWidth={1.75}
                  />
                  <span>{cause}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-gn-border pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-gn-ink-muted">
              Step-by-step recovery plan
            </h4>
            <ol className="mt-3 space-y-3.5">
              {activeSymptom.steps.map((step, idx) => (
                <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-gn-ink">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gn-forest text-xs font-bold text-white tabular-nums">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gn-canvas p-4">
              <p className="text-xs text-gn-ink-muted">
                Still unsure? Show your foliage on a 30-minute live call with a GreenNest botanist.
              </p>
              <Link
                href="/consultation?session=plant-rescue"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-gn-terracotta hover:underline"
              >
                Schedule rescue call
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </div>

        {/* Resilient Plants Recommended for This Topic */}
        {recommendedPlants.length > 0 && (
          <div className="mt-12">
            <h3 className="font-display text-2xl font-semibold text-gn-ink">
              Hardy species that recover effortlessly
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {recommendedPlants.map((plant) => (
                <PlantCard key={plant.plantId} plant={plant} />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 5 Essential Care Pillars */}
      <section className="border-t border-gn-border bg-gn-surface py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-gn-forest sm:text-4xl">
            Five pillars of indoor plant longevity
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-gn-ink-muted sm:text-base">
            Master these five rhythms and virtually any indoor species becomes predictable.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CARE_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id] || Sprout;
              return (
                <article
                  key={pillar.id}
                  id={pillar.id}
                  className="scroll-mt-24 flex flex-col rounded-2xl border border-gn-border bg-gn-canvas/60 p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gn-eucalyptus text-gn-forest">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <h3 className="font-display text-xl font-semibold text-gn-ink">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-gn-ink-muted">
                    {pillar.summary}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-gn-border/80 pt-4 text-xs leading-relaxed text-gn-ink">
                    {pillar.rules.map((rule) => (
                      <li key={rule} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gn-spruce"
                          strokeWidth={1.75}
                        />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PlantCareHub;
