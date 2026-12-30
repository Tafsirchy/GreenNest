import React from "react";

export const SkeletonBox = ({ className = "" }) => (
  <div aria-hidden="true" className={`gn-skeleton rounded-xl ${className}`} />
);

export const PlantCardSkeleton = () => (
  <div
    aria-hidden="true"
    className="flex flex-col overflow-hidden rounded-2xl border border-gn-border bg-gn-surface"
  >
    <SkeletonBox className="aspect-[5/4] w-full rounded-none" />
    <div className="flex flex-1 flex-col p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 space-y-2">
          <SkeletonBox className="h-5 w-3/4 rounded-md" />
          <SkeletonBox className="h-3 w-1/2 rounded-md" />
        </div>
        <SkeletonBox className="h-6 w-12 rounded-full" />
      </div>
      <div className="mb-4 mt-3 flex gap-1.5">
        <SkeletonBox className="h-5 w-20 rounded-md" />
        <SkeletonBox className="h-5 w-14 rounded-md" />
      </div>
      <div className="mt-auto flex items-center justify-between border-t border-gn-border/70 pt-3">
        <SkeletonBox className="h-5 w-16 rounded-md" />
        <SkeletonBox className="h-9 w-28 rounded-full" />
      </div>
    </div>
  </div>
);

export const CatalogPageSkeleton = () => (
  <div className="bg-gn-canvas" role="status" aria-label="Loading plant catalog">
    <span className="sr-only">Loading plant catalog...</span>
    <div className="border-b border-gn-border bg-gn-surface">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <SkeletonBox className="h-10 w-64" />
            <SkeletonBox className="h-4 w-96 max-w-full" />
          </div>
          <div className="flex gap-3">
            <SkeletonBox className="h-11 w-64 rounded-full" />
            <SkeletonBox className="h-11 w-36 rounded-full" />
          </div>
        </div>
        <div className="mt-7 flex flex-wrap gap-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <SkeletonBox key={i} className="h-9 w-24 rounded-full" />
          ))}
        </div>
      </div>
    </div>
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="hidden lg:col-span-3 lg:block">
          <div className="space-y-5 rounded-2xl border border-gn-border bg-gn-surface p-6">
            <SkeletonBox className="h-6 w-24" />
            <SkeletonBox className="h-12 w-full" />
            <SkeletonBox className="h-32 w-full" />
            <SkeletonBox className="h-20 w-full" />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-9 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <PlantCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  </div>
);

export const PlantDetailsSkeleton = () => (
  <div className="bg-gn-canvas" role="status" aria-label="Loading plant details">
    <span className="sr-only">Loading plant details...</span>
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <SkeletonBox className="mb-6 h-4 w-48" />
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SkeletonBox className="aspect-[4/5] w-full rounded-3xl" />
        </div>
        <div className="space-y-5 lg:col-span-6">
          <SkeletonBox className="h-11 w-2/3" />
          <SkeletonBox className="h-4 w-1/3" />
          <SkeletonBox className="h-8 w-28" />
          <div className="space-y-2">
            <SkeletonBox className="h-4 w-full" />
            <SkeletonBox className="h-4 w-5/6" />
          </div>
          <div className="grid grid-cols-3 gap-3 pt-2">
            <SkeletonBox className="h-16 w-full" />
            <SkeletonBox className="h-16 w-full" />
            <SkeletonBox className="h-16 w-full" />
          </div>
          <div className="flex gap-3 pt-2">
            <SkeletonBox className="h-12 w-36 rounded-full" />
            <SkeletonBox className="h-12 flex-1 rounded-full" />
          </div>
          <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
            <SkeletonBox className="h-24 w-full" />
            <SkeletonBox className="h-24 w-full" />
            <SkeletonBox className="h-24 w-full" />
            <SkeletonBox className="h-24 w-full" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const ConsultationPageSkeleton = () => (
  <div className="bg-gn-canvas" role="status" aria-label="Loading consultation booking">
    <span className="sr-only">Loading consultation booking...</span>
    <div className="border-b border-gn-border bg-gn-surface">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <SkeletonBox className="h-10 w-80 max-w-full" />
        <SkeletonBox className="mt-3 h-4 w-[32rem] max-w-full" />
      </div>
    </div>
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div className="rounded-3xl border border-gn-border bg-gn-surface p-6">
            <SkeletonBox className="h-7 w-48" />
            <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <SkeletonBox key={i} className="h-24 w-full rounded-2xl" />
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-gn-border bg-gn-surface p-6">
            <SkeletonBox className="h-7 w-44" />
            <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <SkeletonBox key={i} className="h-32 w-full rounded-2xl" />
              ))}
            </div>
          </div>
        </div>
        <div className="lg:col-span-4">
          <div className="rounded-3xl border border-gn-border bg-gn-surface p-6 space-y-4">
            <SkeletonBox className="h-7 w-40" />
            <SkeletonBox className="h-20 w-full rounded-2xl" />
            <SkeletonBox className="h-32 w-full" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const DashboardSkeleton = () => (
  <div className="bg-gn-canvas py-10 lg:py-14" role="status" aria-label="Loading account dashboard">
    <span className="sr-only">Loading account dashboard...</span>
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 rounded-3xl border border-gn-border bg-gn-surface p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex items-center gap-4">
          <SkeletonBox className="h-16 w-16 rounded-full" />
          <div className="space-y-2">
            <SkeletonBox className="h-7 w-48" />
            <SkeletonBox className="h-4 w-56" />
          </div>
        </div>
        <SkeletonBox className="h-10 w-28 rounded-full" />
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonBox key={i} className="h-10 w-32 rounded-full" />
        ))}
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-gn-border bg-gn-surface p-7 space-y-4 lg:col-span-7">
          <SkeletonBox className="h-7 w-40" />
          <SkeletonBox className="h-11 w-full" />
          <SkeletonBox className="h-11 w-full" />
          <SkeletonBox className="h-11 w-36 rounded-full" />
        </div>
        <div className="rounded-3xl border border-gn-border bg-gn-surface p-7 space-y-4 lg:col-span-5">
          <SkeletonBox className="h-7 w-40" />
          <div className="grid grid-cols-3 gap-3">
            <SkeletonBox className="h-24 w-full rounded-2xl" />
            <SkeletonBox className="h-24 w-full rounded-2xl" />
            <SkeletonBox className="h-24 w-full rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const CareHubSkeleton = () => (
  <div className="bg-gn-canvas" role="status" aria-label="Loading plant care hub">
    <span className="sr-only">Loading plant care hub...</span>
    <div className="border-b border-gn-border bg-gn-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SkeletonBox className="h-11 w-80 max-w-full" />
        <SkeletonBox className="mt-3 h-4 w-[32rem] max-w-full" />
      </div>
    </div>
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <div className="flex flex-wrap gap-2.5">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonBox key={i} className="h-10 w-36 rounded-full" />
        ))}
      </div>
      <SkeletonBox className="h-64 w-full rounded-3xl" />
    </div>
  </div>
);

export const CheckoutSkeleton = () => (
  <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" role="status" aria-label="Loading checkout">
    <span className="sr-only">Loading checkout...</span>
    <SkeletonBox className="h-10 w-40" />
    <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-7">
        <SkeletonBox className="h-72 w-full rounded-3xl" />
        <SkeletonBox className="h-44 w-full rounded-3xl" />
      </div>
      <div className="lg:col-span-5">
        <SkeletonBox className="h-96 w-full rounded-3xl" />
      </div>
    </div>
  </div>
);

export const WishlistSkeleton = () => (
  <div className="bg-gn-canvas py-10 lg:py-14" role="status" aria-label="Loading wishlist">
    <span className="sr-only">Loading wishlist...</span>
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SkeletonBox className="h-10 w-52" />
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <PlantCardSkeleton key={i} />
        ))}
      </div>
    </div>
  </div>
);

export const AuthCardSkeleton = () => (
  <div className="mx-auto w-full max-w-4xl px-4 py-4 sm:px-6 lg:py-5" role="status" aria-label="Loading sign in">
    <span className="sr-only">Loading sign in...</span>
    <SkeletonBox className="mb-3 h-9 w-32 rounded-full" />
    <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-gn-border bg-gn-surface lg:grid-cols-12">
      <SkeletonBox className="hidden min-h-[460px] rounded-none lg:col-span-5 lg:block" />
      <div className="space-y-3 p-6 sm:p-7 lg:col-span-7">
        <SkeletonBox className="h-8 w-52" />
        <SkeletonBox className="h-4 w-64" />
        <SkeletonBox className="h-16 w-full rounded-2xl" />
        <SkeletonBox className="h-11 w-full" />
        <SkeletonBox className="h-11 w-full" />
        <SkeletonBox className="h-11 w-full rounded-full" />
      </div>
    </div>
  </div>
);

export const HomePageSkeleton = () => (
  <div className="bg-gn-canvas" role="status" aria-label="Loading GreenNest">
    <span className="sr-only">Loading GreenNest...</span>
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <SkeletonBox className="h-14 w-11/12" />
          <SkeletonBox className="h-14 w-3/4" />
          <SkeletonBox className="h-5 w-full max-w-lg" />
          <div className="flex gap-3 pt-4">
            <SkeletonBox className="h-12 w-44 rounded-full" />
            <SkeletonBox className="h-12 w-40 rounded-full" />
          </div>
        </div>
        <div className="lg:col-span-6">
          <SkeletonBox className="aspect-[4/3] w-full rounded-3xl" />
        </div>
      </div>
      <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <PlantCardSkeleton key={i} />
        ))}
      </div>
    </div>
  </div>
);
