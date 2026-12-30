"use client";

import React, { useContext, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Droplets,
  Heart,
  Minus,
  Plus,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Sun,
  Wind,
} from "lucide-react";
import { getPlantById, PLANTS, POT_FINISHES, POT_SIZES } from "../data/plants";
import { formatCurrency, getVariantPrice } from "../utils/pricing";
import { useStore } from "../Provider/StoreProvider";
import { AuthContext } from "../Provider/AuthProvider";
import PlantImage from "../Components/PlantImage";
import PlantCard from "../Components/PlantCard";

const CARE_TABS = [
  { id: "watering", label: "Watering" },
  { id: "sunlight", label: "Sunlight" },
  { id: "soil", label: "Soil & Repotting" },
  { id: "fertilizing", label: "Fertilizing" },
];

const PlantDetailsContent = ({ plant }) => {
  const { user } = useContext(AuthContext);
  const { addToCart, toggleWishlist, isWishlisted, getReviewsForPlant, addPlantReview } =
    useStore();

  const [selectedSize, setSelectedSize] = useState("sm");
  const [selectedFinish, setSelectedFinish] = useState("terracotta");
  const [quantity, setQuantity] = useState(1);
  const [activeCareTab, setActiveCareTab] = useState("watering");

  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewError, setReviewError] = useState("");

  const maxStock = plant.availableStock ?? 0;
  const inStock = maxStock > 0;
  const saved = isWishlisted(plant.plantId);
  const unitPrice = getVariantPrice(plant.price, selectedSize);
  const reviews = getReviewsForPlant(plant.plantId);
  const relatedPlants = PLANTS.filter(
    (p) => p.plantId !== plant.plantId && (p.category === plant.category || p.light === plant.light)
  ).slice(0, 3);

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (reviewComment.trim().length < 8) {
      setReviewError("Please share at least a short sentence about your plant.");
      return;
    }
    setReviewError("");
    addPlantReview(plant.plantId, {
      author: user?.displayName || "GreenNest Member",
      rating: reviewRating,
      comment: reviewComment.trim(),
    });
    setReviewComment("");
    setReviewRating(5);
  };

  return (
    <div className="bg-gn-canvas">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-gn-ink-muted">
          <Link href="/" className="hover:text-gn-forest">
            Home
          </Link>
          <span>/</span>
          <Link href="/plants" className="hover:text-gn-forest">
            Plants
          </Link>
          <span>/</span>
          <span className="font-semibold text-gn-ink">{plant.plantName}</span>
        </nav>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-gn-border bg-gn-surface-subtle">
              <PlantImage
                src={plant.image}
                alt={plant.plantName}
                loading="eager"
                className="aspect-[4/5] w-full object-cover"
              />
              {plant.badge && (
                <span className="absolute left-5 top-5 rounded-full bg-gn-surface/95 px-4 py-1.5 text-xs font-semibold text-gn-forest shadow-sm">
                  {plant.badge}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col lg:col-span-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="font-display text-4xl font-semibold text-gn-forest sm:text-5xl">
                  {plant.plantName}
                </h1>
                <p className="mt-1 text-base italic text-gn-ink-muted">{plant.botanicalName}</p>
              </div>
              <button
                type="button"
                onClick={() => toggleWishlist(plant.plantId)}
                aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
                aria-pressed={saved}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  saved
                    ? "border-gn-terracotta bg-gn-terracotta text-white"
                    : "border-gn-border bg-gn-surface text-gn-forest hover:border-gn-spruce"
                }`}
              >
                <Heart className={`h-5 w-5 ${saved ? "fill-current" : ""}`} strokeWidth={1.75} />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
              <span className="inline-flex items-center gap-1.5 font-semibold text-gn-ink tabular-nums">
                <Star className="h-4 w-4 fill-gn-gold text-gn-gold" strokeWidth={1.75} />
                {plant.rating.toFixed(1)}
                <span className="font-normal text-gn-ink-muted">
                  ({plant.reviewCount + Math.max(0, reviews.length - (plant.reviews?.length || 0))} reviews)
                </span>
              </span>
              <span className="text-gn-border">|</span>
              <span className="inline-flex items-center gap-1.5 text-gn-spruce font-medium tabular-nums">
                <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} />
                {plant.availableStock} in nursery stock
              </span>
              <span className="text-gn-border">|</span>
              <span className="text-gn-ink-muted">Grown by {plant.providerName}</span>
            </div>

            <p className="mt-5 font-display text-3xl font-semibold text-gn-ink tabular-nums">
              {formatCurrency(unitPrice)}
            </p>

            <p className="mt-4 max-w-[58ch] text-sm leading-relaxed text-gn-ink-muted sm:text-base">
              {plant.description}
            </p>

            {/* Pot Size Selector */}
            <div className="mt-7">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gn-ink">Pot Size</span>
                <span className="text-xs text-gn-ink-muted">
                  Height: {POT_SIZES.find((s) => s.id === selectedSize)?.heightRange}
                </span>
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-3">
                {POT_SIZES.map((size) => {
                  const active = selectedSize === size.id;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSelectedSize(size.id)}
                      className={`rounded-xl border px-3 py-3 text-left transition-all ${
                        active
                          ? "border-gn-spruce bg-gn-eucalyptus/55 text-gn-forest"
                          : "border-gn-border bg-gn-surface text-gn-ink hover:border-gn-spruce/50"
                      }`}
                    >
                      <span className="block text-sm font-semibold">{size.shortLabel}</span>
                      <span className="block text-xs text-gn-ink-muted tabular-nums">
                        {size.priceDelta === 0 ? "Included" : `+$${size.priceDelta}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Ceramic Pot Finish */}
            <div className="mt-6">
              <span className="text-sm font-semibold text-gn-ink">
                Ceramic Planter Finish:{" "}
                <span className="font-normal text-gn-ink-muted">
                  {POT_FINISHES.find((f) => f.id === selectedFinish)?.label}
                </span>
              </span>
              <div className="mt-2.5 flex flex-wrap gap-3">
                {POT_FINISHES.map((finish) => {
                  const active = selectedFinish === finish.id;
                  return (
                    <button
                      key={finish.id}
                      type="button"
                      onClick={() => setSelectedFinish(finish.id)}
                      className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? "border-gn-spruce bg-gn-surface text-gn-forest ring-2 ring-gn-spruce/20"
                          : "border-gn-border bg-gn-surface text-gn-ink-muted hover:border-gn-spruce/50"
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-black/15"
                        style={{ backgroundColor: finish.swatch }}
                      />
                      {finish.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="inline-flex h-12 items-center justify-between rounded-full border border-gn-border bg-gn-surface px-2 sm:w-36">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-gn-ink hover:bg-gn-canvas"
                >
                  <Minus className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <span className="text-sm font-bold text-gn-ink tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(Math.max(1, maxStock), q + 1))}
                  disabled={!inStock || quantity >= maxStock}
                  aria-label="Increase quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-gn-ink hover:bg-gn-canvas disabled:opacity-40"
                >
                  <Plus className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>

              <button
                type="button"
                disabled={!inStock}
                onClick={() =>
                  addToCart(plant, {
                    potSize: selectedSize,
                    potColor: selectedFinish,
                    quantity,
                  })
                }
                className="inline-flex h-12 flex-1 items-center justify-center gap-2.5 rounded-full bg-gn-terracotta px-8 text-sm font-semibold text-white transition-colors hover:bg-gn-terracotta-hover active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                {inStock ? (
                  <>
                    Add to Cart · <span className="tabular-nums">{formatCurrency(unitPrice * quantity)}</span>
                  </>
                ) : (
                  "Out of Stock"
                )}
              </button>
            </div>

            {/* Consultation Link */}
            <div className="mt-4">
              <Link
                href={`/consultation?plant=${plant.plantId}`}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-gn-forest/25 bg-gn-surface px-6 py-2.5 text-sm font-semibold text-gn-forest transition-colors hover:border-gn-forest hover:bg-gn-eucalyptus/40"
              >
                <Calendar className="h-4 w-4" strokeWidth={1.75} />
                Book Care Consultation for {plant.plantName}
              </Link>
            </div>

            {/* 4-Metric Care Strip */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-gn-border bg-gn-surface p-3.5">
                <Sun className="h-4 w-4 text-gn-spruce" strokeWidth={1.75} />
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-gn-ink-muted">
                  Light
                </p>
                <p className="mt-0.5 text-xs font-semibold text-gn-ink">{plant.light}</p>
              </div>
              <div className="rounded-xl border border-gn-border bg-gn-surface p-3.5">
                <Droplets className="h-4 w-4 text-gn-spruce" strokeWidth={1.75} />
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-gn-ink-muted">
                  Water
                </p>
                <p className="mt-0.5 text-xs font-semibold text-gn-ink">{plant.water}</p>
              </div>
              <div className="rounded-xl border border-gn-border bg-gn-surface p-3.5">
                <Wind className="h-4 w-4 text-gn-spruce" strokeWidth={1.75} />
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-gn-ink-muted">
                  Humidity
                </p>
                <p className="mt-0.5 text-xs font-semibold text-gn-ink">{plant.humidity}</p>
              </div>
              <div className="rounded-xl border border-gn-border bg-gn-surface p-3.5">
                {plant.petSafe ? (
                  <ShieldCheck className="h-4 w-4 text-gn-spruce" strokeWidth={1.75} />
                ) : (
                  <ShieldAlert className="h-4 w-4 text-gn-terracotta" strokeWidth={1.75} />
                )}
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-gn-ink-muted">
                  Pets
                </p>
                <p className="mt-0.5 text-xs font-semibold text-gn-ink">
                  {plant.petSafe ? "Non-Toxic" : "Keep out of reach"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Care Guide + Botanist Tip */}
        <section className="mt-16 rounded-3xl border border-gn-border bg-gn-surface p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-gn-border pb-6 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-semibold text-gn-ink">
                Care guide for {plant.plantName}
              </h2>
              <p className="mt-1 text-sm text-gn-ink-muted">
                Practical habits to keep foliage vibrant year-round.
              </p>
            </div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Plant care topics">
              {CARE_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCareTab === tab.id}
                  onClick={() => setActiveCareTab(tab.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    activeCareTab === tab.id
                      ? "bg-gn-forest text-white"
                      : "bg-gn-canvas text-gn-ink-muted hover:text-gn-ink"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="max-w-[65ch] text-base leading-relaxed text-gn-ink">
                {plant.careGuide[activeCareTab]}
              </p>
            </div>
            <div className="rounded-2xl bg-gn-eucalyptus/70 p-5 lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gn-forest">
                <Sparkles className="h-4 w-4 text-gn-spruce" strokeWidth={1.75} />
                Botanist Tip
              </div>
              <p className="mt-2 text-sm leading-relaxed text-gn-forest">
                {plant.careGuide.proTip}
              </p>
            </div>
          </div>
        </section>

        {/* Customer Reviews */}
        <section className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-semibold text-gn-ink">
              Customer reviews ({reviews.length})
            </h2>
            {reviews.length === 0 ? (
              <p className="mt-4 rounded-2xl border border-gn-border bg-gn-surface p-6 text-sm text-gn-ink-muted">
                No written reviews yet for {plant.plantName}. Be the first to share how it settled into your home.
              </p>
            ) : (
              <div className="mt-5 space-y-4">
                {reviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="rounded-2xl border border-gn-border bg-gn-surface p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-gn-ink">{rev.author}</p>
                      <span className="text-xs text-gn-ink-muted tabular-nums">{rev.date}</span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-0.5 text-gn-gold">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-current" strokeWidth={1.75} />
                      ))}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-gn-ink-muted">{rev.comment}</p>
                  </article>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-gn-border bg-gn-surface p-6">
              <h3 className="font-display text-2xl font-semibold text-gn-ink">Write a review</h3>
              {user ? (
                <form onSubmit={handleReviewSubmit} className="mt-4 space-y-4">
                  <div>
                    <span className="block text-xs font-semibold text-gn-ink">Your rating</span>
                    <div className="mt-2 flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((starVal) => (
                        <button
                          key={starVal}
                          type="button"
                          onClick={() => setReviewRating(starVal)}
                          aria-label={`Rate ${starVal} stars`}
                          className="p-1"
                        >
                          <Star
                            className={`h-6 w-6 ${
                              starVal <= reviewRating
                                ? "fill-gn-gold text-gn-gold"
                                : "text-gn-border"
                            }`}
                            strokeWidth={1.75}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="review-comment" className="block text-xs font-semibold text-gn-ink">
                      Your experience
                    </label>
                    <textarea
                      id="review-comment"
                      rows={4}
                      value={reviewComment}
                      onChange={(e) => {
                        setReviewComment(e.target.value);
                        setReviewError("");
                      }}
                      placeholder="How did the plant arrive, and how is it thriving in your light?"
                      className="mt-1.5 w-full rounded-xl border border-gn-border bg-gn-canvas p-3 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                    />
                    {reviewError && <p className="mt-1 text-xs text-gn-error">{reviewError}</p>}
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-gn-forest py-3 text-sm font-semibold text-white transition-colors hover:bg-gn-spruce"
                  >
                    Publish Review
                  </button>
                </form>
              ) : (
                <div className="mt-3">
                  <p className="text-sm text-gn-ink-muted">
                    Sign in (or use our 1-click Demo Account) to share your experience with {plant.plantName}.
                  </p>
                  <Link
                    href={`/auth/login?next=${encodeURIComponent(`/plants/${plant.plantId}`)}`}
                    className="mt-4 inline-flex rounded-full bg-gn-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-gn-spruce"
                  >
                    Sign In to Review
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Related Plants */}
        {relatedPlants.length > 0 && (
          <section className="mt-16 border-t border-gn-border pt-14">
            <h2 className="font-display text-3xl font-semibold text-gn-ink">
              Pairs well with {plant.plantName}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPlants.map((rel) => (
                <PlantCard key={rel.plantId} plant={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

const PlantDetails = ({ id }) => {
  const plant = useMemo(() => getPlantById(id), [id]);

  if (!plant) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="font-display text-4xl font-semibold text-gn-forest">Plant not found</h1>
        <p className="mt-3 text-sm text-gn-ink-muted">
          The plant you are looking for may have moved out of season or the link may be outdated.
        </p>
        <Link
          href="/plants"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-gn-terracotta px-6 py-3 text-sm font-semibold text-white hover:bg-gn-terracotta-hover"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          Back to Plant Shop
        </Link>
      </div>
    );
  }

  return <PlantDetailsContent key={plant.plantId} plant={plant} />;
};

export default PlantDetails;
