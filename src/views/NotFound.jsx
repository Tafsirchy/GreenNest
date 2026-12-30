import React from "react";
import Link from "next/link";
import { ArrowLeft, Leaf } from "lucide-react";

const NotFound = () => {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gn-eucalyptus text-gn-forest">
        <Leaf className="h-7 w-7" strokeWidth={1.75} />
      </div>
      <p className="mt-6 font-sans text-sm font-semibold text-gn-spruce tabular-nums">404</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-gn-forest sm:text-5xl">
        This path has grown over
      </h1>
      <p className="mt-3 text-sm text-gn-ink-muted">
        The page you requested doesn’t exist or may have been moved. Head back to the greenhouse to keep exploring.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gn-forest px-6 py-2.5 text-sm font-semibold text-white hover:bg-gn-spruce"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          Back to Home
        </Link>
        <Link
          href="/plants"
          className="inline-flex min-h-[46px] items-center rounded-full bg-gn-terracotta px-6 py-2.5 text-sm font-semibold text-white hover:bg-gn-terracotta-hover"
        >
          Shop Plants
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
