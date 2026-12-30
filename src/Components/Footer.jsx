"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUp,
  Clock,
  Instagram,
  Lock,
  Mail,
  MapPin,
  ShieldCheck,
  Youtube,
} from "lucide-react";
import BrandLogo from "./BrandLogo";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-gn-forest text-white">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        {/* Top 4-Column Flagship Directory */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="GreenNest Home" className="inline-flex items-center">
              <BrandLogo tone="dark" size="lg" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              A home for your plants. Nursery-acclimated houseplants, kiln-fired ceramic planters, and real botanist guidance tailored to the daylight in your rooms.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href="https://instagram.com/greenneststudio"
                target="_blank"
                rel="noreferrer"
                aria-label="GreenNest on Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 transition-colors hover:border-gn-eucalyptus hover:bg-white/15 hover:text-white"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.75} />
              </a>
              <a
                href="https://pinterest.com/greenneststudio"
                target="_blank"
                rel="noreferrer"
                aria-label="GreenNest on Pinterest"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 transition-colors hover:border-gn-eucalyptus hover:bg-white/15 hover:text-white"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8 20l4-9" />
                  <path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7" />
                </svg>
              </a>
              <a
                href="https://youtube.com/@greenneststudio"
                target="_blank"
                rel="noreferrer"
                aria-label="GreenNest on YouTube"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 transition-colors hover:border-gn-eucalyptus hover:bg-white/15 hover:text-white"
              >
                <Youtube className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div className="lg:col-span-2 lg:col-start-6">
            <p className="font-sans text-sm font-semibold text-gn-eucalyptus">Shop</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/plants" className="transition-colors hover:text-white">
                  All Indoor Plants
                </Link>
              </li>
              <li>
                <Link href="/plants?petSafe=true" className="transition-colors hover:text-white">
                  Pet-Safe Plants
                </Link>
              </li>
              <li>
                <Link href="/plants?light=Low%20Light" className="transition-colors hover:text-white">
                  Low-Light Hardy
                </Link>
              </li>
              <li>
                <Link
                  href="/plants?category=Statement%20Foliage"
                  className="transition-colors hover:text-white"
                >
                  Statement Foliage
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="transition-colors hover:text-white">
                  Saved Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Care & Services Column */}
          <div className="lg:col-span-3">
            <p className="font-sans text-sm font-semibold text-gn-eucalyptus">
              Care &amp; Botanists
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/care" className="transition-colors hover:text-white">
                  Symptom Diagnostic Hub
                </Link>
              </li>
              <li>
                <Link href="/consultation" className="transition-colors hover:text-white">
                  Book a Consultation
                </Link>
              </li>
              <li>
                <Link
                  href="/consultation?session=home-styling"
                  className="transition-colors hover:text-white"
                >
                  Home Plant Styling
                </Link>
              </li>
              <li>
                <Link href="/profile" className="transition-colors hover:text-white">
                  Orders &amp; Dashboard
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  About Our Nursery
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio & Support Column */}
          <div className="lg:col-span-2">
            <p className="font-sans text-sm font-semibold text-gn-eucalyptus">
              Studio &amp; Help
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/contact" className="transition-colors hover:text-white">
                  Contact Nursery
                </Link>
              </li>
              <li>
                <Link href="/privacy#shipping" className="transition-colors hover:text-white">
                  Shipping &amp; Guarantee
                </Link>
              </li>
              <li>
                <Link href="/privacy#privacy" className="transition-colors hover:text-white">
                  Privacy Policy
                </Link>
              </li>
            </ul>
            <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-white/75">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gn-eucalyptus" strokeWidth={1.75} />
                412 Botanical Row, Studio B
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 shrink-0 text-gn-eucalyptus" strokeWidth={1.75} />
                Mon–Sat · 9 AM – 7 PM
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-gn-eucalyptus" strokeWidth={1.75} />
                care@greennest.shop
              </p>
            </div>
          </div>
        </div>

        {/* Trust, Payments & Back-to-Top Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-7 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-2 text-xs text-white/80">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1">
              <ShieldCheck className="h-3.5 w-3.5 text-gn-eucalyptus" strokeWidth={1.75} />
              30-Day Healthy Arrival
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1">
              <Lock className="h-3.5 w-3.5 text-gn-eucalyptus" strokeWidth={1.75} />
              SSL Checkout
            </span>
            <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-semibold tracking-wider text-white/85">
              VISA
            </span>
            <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-semibold tracking-wider text-white/85">
              MASTERCARD
            </span>
            <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-semibold tracking-wider text-white/85">
              APPLE PAY
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-5 py-2 text-xs font-semibold text-white/90 transition-colors hover:border-gn-eucalyptus hover:bg-white/15"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>

        {/* Architectural Editorial Close */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/65 sm:flex-row">
          <p>© {new Date().getFullYear()} GreenNest Botanical Studio. All rights reserved.</p>
          <p>Plastic-free transit · Grown with care</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
