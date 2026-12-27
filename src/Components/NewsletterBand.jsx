"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { toast } from "react-toastify";

const NEWSLETTER_KEY = "greennest:v2:newsletter";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const NewsletterBand = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(NEWSLETTER_KEY) === "subscribed") {
        const raf = window.requestAnimationFrame(() => setSubscribed(true));
        return () => window.cancelAnimationFrame(raf);
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!EMAIL_REGEX.test(cleaned)) {
      setError("Please enter a valid email address (for example, name@example.com).");
      return;
    }
    setError("");
    setSubscribed(true);
    setEmail("");
    try {
      window.localStorage.setItem(NEWSLETTER_KEY, "subscribed");
    } catch {
      // Ignore storage write errors
    }
    toast.success("Subscribed! Use code GREEN10 at checkout for 10% off.");
  };

  return (
    <section className="border-t border-gn-border bg-gn-surface-subtle py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl bg-gn-surface p-8 shadow-[0_18px_40px_-24px_rgba(18,53,36,0.14)] sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-semibold leading-[1.15] tracking-[-0.015em] text-gn-forest sm:text-4xl">
              Seasonal care notes &amp; 10% off your first plant
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-gn-ink-muted">
              One thoughtful botanical letter a month: seasonal watering adjustments, new nursery arrivals, and early access to rare foliage.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div
                role="status"
                className="flex items-start gap-3 rounded-2xl bg-gn-eucalyptus/70 p-5"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-gn-forest"
                  strokeWidth={1.75}
                />
                <div>
                  <p className="font-semibold text-gn-forest">You are on the list.</p>
                  <p className="mt-1 text-sm text-gn-ink-muted">
                    Use promo code{" "}
                    <strong className="rounded bg-gn-surface px-2 py-0.5 font-mono text-gn-forest">
                      GREEN10
                    </strong>{" "}
                    at checkout for 10% off your first order.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <div className="relative flex-1">
                    <Mail
                      className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gn-ink-muted"
                      strokeWidth={1.75}
                    />
                    <input
                      id="newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError("");
                      }}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? "newsletter-error" : undefined}
                      placeholder="Enter your email address"
                      className={`min-h-[50px] w-full rounded-full border bg-gn-canvas pl-11 pr-5 text-sm text-gn-ink placeholder:text-gn-ink-muted focus:bg-gn-surface focus:outline-none ${
                        error
                          ? "border-gn-error focus:border-gn-error"
                          : "border-gn-border focus:border-gn-spruce"
                      }`}
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 rounded-full bg-gn-terracotta px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-gn-terracotta-hover"
                  >
                    Get 10% Off
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                </div>
                {error && (
                  <p
                    id="newsletter-error"
                    role="alert"
                    className="mt-2 pl-4 text-xs font-medium text-gn-error"
                  >
                    {error}
                  </p>
                )}
              </form>
            )}
            <p className="mt-3 text-xs text-gn-ink-muted">
              Zero spam. Unsubscribe anytime with one click.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterBand;
