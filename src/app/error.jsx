"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, RotateCcw } from "lucide-react";

export default function GlobalError({ reset }) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-gn-canvas px-4 py-16 text-gn-ink">
      <div className="max-w-md rounded-3xl border border-gn-border bg-gn-surface p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gn-error-bg text-gn-error">
          <AlertTriangle className="h-6 w-6" strokeWidth={1.75} />
        </div>
        <h1 className="mt-5 font-display text-3xl font-semibold text-gn-forest">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm text-gn-ink-muted">
          An unexpected error interrupted this page. Try reloading or return home to continue browsing GreenNest.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset?.()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gn-terracotta px-5 py-2 text-sm font-semibold text-white hover:bg-gn-terracotta-hover"
          >
            <RotateCcw className="h-4 w-4" strokeWidth={1.75} />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gn-forest px-5 py-2 text-sm font-semibold text-white hover:bg-gn-spruce"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
