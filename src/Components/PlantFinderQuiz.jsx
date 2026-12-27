"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CloudSun,
  Droplets,
  Leaf,
  PawPrint,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sprout,
  Sun,
  SunMedium,
} from "lucide-react";
import { PLANTS } from "../data/plants";
import { useStore } from "../Provider/StoreProvider";
import { formatCurrency } from "../utils/pricing";
import PlantImage from "./PlantImage";

const STEPS = [
  {
    id: "light",
    shortTitle: "Sunlight",
    question: "How much natural light reaches the spot?",
    options: [
      {
        value: "Low Light",
        label: "Shaded or North-Facing",
        hint: "Soft ambient daylight with no direct sunbeams.",
        icon: CloudSun,
      },
      {
        value: "Bright Indirect",
        label: "Bright Filtered Daylight",
        hint: "Near an east or west window, or sheer curtains.",
        icon: SunMedium,
      },
      {
        value: "Direct Sun",
        label: "Sunny Windowsill",
        hint: "Four or more hours of warm, direct sunshine.",
        icon: Sun,
      },
    ],
  },
  {
    id: "care",
    shortTitle: "Routine",
    question: "What kind of care routine fits your week?",
    options: [
      {
        value: "Easy",
        label: "Keep it forgiving",
        hint: "Thrives even if you forget to water occasionally.",
        icon: Droplets,
      },
      {
        value: "Moderate",
        label: "Weekly check-ins",
        hint: "Comfortable with a steady watering and misting habit.",
        icon: Calendar,
      },
      {
        value: "Any",
        label: "Hands-on collector",
        hint: "Open to humidity lovers and architectural varieties.",
        icon: Sprout,
      },
    ],
  },
  {
    id: "pets",
    shortTitle: "Pets",
    question: "Do curious pets share this room?",
    options: [
      {
        value: "yes",
        label: "Yes — Pet-Safe Only",
        hint: "Strictly non-toxic species safe around cats and dogs.",
        icon: PawPrint,
      },
      {
        value: "no",
        label: "No pets in reach",
        hint: "Show all resilient varieties across our greenhouse.",
        icon: Leaf,
      },
    ],
  },
];

const PlantFinderQuiz = () => {
  const { addToCart } = useStore();
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({ light: null, care: null, pets: null });
  const [showResults, setShowResults] = useState(false);

  const allAnswered = Boolean(answers.light && answers.care && answers.pets);

  const handleSelect = (stepId, value) => {
    const nextAnswers = { ...answers, [stepId]: value };
    setAnswers(nextAnswers);

    const firstUnanswered = STEPS.findIndex((s) => !nextAnswers[s.id]);
    if (firstUnanswered === -1) {
      setShowResults(true);
    } else {
      setStepIndex(firstUnanswered);
      setShowResults(false);
    }
  };

  const handleStepClick = (idx) => {
    setStepIndex(idx);
    setShowResults(false);
  };

  const resetQuiz = () => {
    setAnswers({ light: null, care: null, pets: null });
    setStepIndex(0);
    setShowResults(false);
  };

  const { matches, hasExactMatch } = useMemo(() => {
    if (!allAnswered) return { matches: [], hasExactMatch: true };
    const pool = answers.pets === "yes" ? PLANTS.filter((p) => p.petSafe) : PLANTS;

    const exactPool = pool.filter(
      (p) =>
        p.light === answers.light &&
        (answers.care === "Any" || p.careLevel === answers.care)
    );

    const scored = pool.map((plant) => {
      let score = 0;
      const reasons = [];

      if (plant.light === answers.light) {
        score += 4;
        reasons.push(`Matches ${answers.light.toLowerCase()}`);
      } else if (answers.light === "Bright Indirect" && plant.light === "Low Light") {
        score += 2;
        reasons.push("Adapts to bright indirect light");
      } else if (answers.light === "Direct Sun" && plant.light === "Bright Indirect") {
        score += 2;
        reasons.push("Thrives near sunny windows (filtered)");
      }

      if (answers.care === "Any" || plant.careLevel === answers.care) {
        score += 3;
        reasons.push(`${plant.careLevel} routine`);
      } else if (answers.care === "Moderate" && plant.careLevel === "Easy") {
        score += 2;
        reasons.push("Low-stress weekly care");
      }

      if (answers.pets === "yes" && plant.petSafe) {
        score += 3;
        reasons.push("Non-toxic for pets");
      }

      score += plant.rating * 0.2;
      return {
        plant,
        score,
        reason: reasons.slice(0, 2).join(" · ") || "Resilient indoor favorite",
      };
    });

    return {
      matches: scored.sort((a, b) => b.score - a.score).slice(0, 3),
      hasExactMatch: exactPool.length > 0,
    };
  }, [answers, allAnswered]);

  const catalogLink = useMemo(() => {
    if (!allAnswered) return "/plants";
    const params = new URLSearchParams();
    const careFilter = answers.care && answers.care !== "Any" ? answers.care : null;

    const exactFull = PLANTS.filter(
      (p) =>
        p.light === answers.light &&
        (!careFilter || p.careLevel === careFilter) &&
        (answers.pets !== "yes" || p.petSafe)
    ).length;

    if (exactFull > 0) {
      params.set("light", answers.light);
      if (careFilter) params.set("care", careFilter);
      if (answers.pets === "yes") params.set("petSafe", "true");
      return `/plants?${params.toString()}`;
    }

    const lightPetCount = PLANTS.filter(
      (p) => p.light === answers.light && (answers.pets !== "yes" || p.petSafe)
    ).length;
    if (lightPetCount > 0) {
      params.set("light", answers.light);
      if (answers.pets === "yes") params.set("petSafe", "true");
      return `/plants?${params.toString()}`;
    }

    if (answers.pets === "yes") return "/plants?petSafe=true";
    params.set("light", answers.light);
    return `/plants?${params.toString()}`;
  }, [answers, allAnswered]);

  const currentStep = STEPS[stepIndex];

  const getStepSummary = (step) => {
    const val = answers[step.id];
    if (!val) return step.shortTitle;
    if (step.id === "pets") return val === "yes" ? "Pet-Safe" : "All Species";
    if (val === "Any") return "All Care";
    return val;
  };

  return (
    <section id="plant-finder" className="bg-gn-eucalyptus py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Narrative & Interactive Step Rail */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl font-semibold leading-[1.15] tracking-[-0.015em] text-gn-forest sm:text-4xl">
              Find the right plant for your exact room
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gn-ink-muted sm:text-base">
              Answer three quick questions about your daylight, schedule, and pets—we’ll narrow our nursery to the three species built to thrive there.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {STEPS.map((step, idx) => {
                const done = Boolean(answers[step.id]);
                const active = !showResults && idx === stepIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => handleStepClick(idx)}
                    aria-current={active ? "step" : undefined}
                    className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                      active
                        ? "bg-gn-forest text-white shadow-xs"
                        : done
                        ? "border border-gn-spruce/35 bg-gn-surface text-gn-forest hover:border-gn-forest"
                        : "border border-gn-border/80 bg-gn-surface/75 text-gn-ink-muted hover:bg-gn-surface hover:text-gn-ink"
                    }`}
                  >
                    {done ? (
                      <Check className="h-3.5 w-3.5 text-gn-spruce" strokeWidth={2.25} />
                    ) : (
                      <span className="tabular-nums opacity-75">{idx + 1}.</span>
                    )}
                    <span>{getStepSummary(step)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Interactive Stage */}
          <div className="lg:col-span-8">
            <div className="rounded-3xl border border-gn-border bg-gn-surface p-6 shadow-[0_18px_40px_-24px_rgba(18,53,36,0.18)] sm:p-8">
              {!showResults ? (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-semibold text-gn-forest">
                      {currentStep.question}
                    </h3>
                    <span className="text-xs font-semibold text-gn-ink-muted tabular-nums">
                      Step {stepIndex + 1} of {STEPS.length}
                    </span>
                  </div>

                  <div
                    className={`mt-6 grid grid-cols-1 gap-3.5 ${
                      currentStep.options.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"
                    }`}
                  >
                    {currentStep.options.map((opt) => {
                      const Icon = opt.icon;
                      const selected = answers[currentStep.id] === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => handleSelect(currentStep.id, opt.value)}
                          aria-pressed={selected}
                          className={`group flex flex-col items-start rounded-2xl p-5 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                            selected
                              ? "bg-gn-eucalyptus/75 ring-2 ring-gn-spruce"
                              : "bg-gn-canvas hover:bg-gn-surface-subtle/80"
                          }`}
                        >
                          <div className="flex w-full items-center justify-between">
                            <span
                              className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                                selected
                                  ? "bg-gn-forest text-white"
                                  : "bg-gn-eucalyptus text-gn-forest group-hover:bg-gn-forest group-hover:text-white"
                              }`}
                            >
                              <Icon className="h-5 w-5" strokeWidth={1.75} />
                            </span>
                            <ArrowRight
                              className={`h-4 w-4 transition-all ${
                                selected
                                  ? "text-gn-spruce opacity-100"
                                  : "text-gn-ink-muted opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100"
                              }`}
                              strokeWidth={1.75}
                            />
                          </div>

                          <span className="mt-4 text-sm font-semibold text-gn-ink">
                            {opt.label}
                          </span>
                          <span className="mt-1.5 text-xs leading-relaxed text-gn-ink-muted">
                            {opt.hint}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {(stepIndex > 0 || allAnswered) && (
                    <div className="mt-5 flex items-center justify-between border-t border-gn-border/70 pt-4">
                      {stepIndex > 0 ? (
                        <button
                          type="button"
                          onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                          className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-gn-spruce hover:text-gn-forest"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                          Previous step
                        </button>
                      ) : (
                        <span />
                      )}
                      {allAnswered && (
                        <button
                          type="button"
                          onClick={() => setShowResults(true)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-gn-forest hover:underline"
                        >
                          View matches
                          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gn-border pb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-gn-spruce" strokeWidth={1.75} />
                        <h3 className="font-display text-2xl font-semibold text-gn-forest">
                          {hasExactMatch ? "Your top nursery matches" : "Closest adaptable matches"}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs text-gn-ink-muted">
                        Click any step pill on the left to adjust your room preferences.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={resetQuiz}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-gn-border bg-gn-canvas px-4 py-2 text-xs font-semibold text-gn-forest transition-colors hover:border-gn-spruce"
                    >
                      <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
                      Retake Quiz
                    </button>
                  </div>

                  {!hasExactMatch && (
                    <div
                      role="status"
                      className="mt-4 flex items-start gap-2.5 rounded-2xl bg-gn-canvas px-4 py-3 text-xs leading-relaxed text-gn-ink"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-gn-terracotta"
                        strokeWidth={1.75}
                      />
                      <span>
                        We don’t currently carry a strictly{" "}
                        <strong>
                          {answers.light} + {answers.pets === "yes" ? "Pet-Safe" : answers.care}
                        </strong>{" "}
                        species—here are our closest adaptable{" "}
                        {answers.pets === "yes" ? "100% pet-safe" : "indoor"} alternatives that thrive just slightly back from harsh glass.
                      </span>
                    </div>
                  )}

                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {matches.map(({ plant, reason }) => {
                      const inStock = (plant.availableStock ?? 0) > 0;
                      return (
                        <div
                          key={plant.plantId}
                          className="flex flex-col overflow-hidden rounded-2xl bg-gn-canvas"
                        >
                          <Link
                            href={`/plants/${plant.plantId}`}
                            className="aspect-[5/4] overflow-hidden bg-gn-surface-subtle"
                          >
                            <PlantImage
                              src={plant.image}
                              alt={plant.plantName}
                              className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                            />
                          </Link>
                          <div className="flex flex-1 flex-col p-4">
                            <h4 className="font-display text-lg font-semibold text-gn-ink line-clamp-2">
                              <Link
                                href={`/plants/${plant.plantId}`}
                                className="hover:text-gn-spruce"
                              >
                                {plant.plantName}
                              </Link>
                            </h4>
                            <p className="mt-0.5 text-xs font-medium text-gn-spruce">{reason}</p>
                            <div className="mb-3 mt-2 flex flex-wrap items-center gap-2 text-xs text-gn-ink-muted">
                              <span className="inline-flex items-center gap-1">
                                <Sun className="h-3 w-3 text-gn-spruce" strokeWidth={1.75} />
                                {plant.light}
                              </span>
                              {plant.petSafe && (
                                <span className="inline-flex items-center gap-1 font-medium text-gn-forest">
                                  <ShieldCheck className="h-3 w-3" strokeWidth={1.75} />
                                  Pet Safe
                                </span>
                              )}
                            </div>
                            <div className="mt-auto flex items-center justify-between border-t border-gn-border/70 pt-3">
                              <span className="text-sm font-bold text-gn-ink tabular-nums">
                                {formatCurrency(plant.price)}
                              </span>
                              <button
                                type="button"
                                disabled={!inStock}
                                onClick={() => addToCart(plant)}
                                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-gn-forest px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-gn-spruce disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.75} />
                                {inStock ? "Add" : "Sold out"}
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-5 text-right">
                    <Link
                      href={catalogLink}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-gn-spruce hover:text-gn-forest hover:underline"
                    >
                      See all matching plants in catalog
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlantFinderQuiz;
