"use client";

import React, { useContext, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Loader2,
  Lock,
  ShoppingBag,
  Smartphone,
  Tag,
  Truck,
  Wallet,
  X,
} from "lucide-react";
import { toast } from "react-toastify";
import { useStore } from "../Provider/StoreProvider";
import { AuthContext } from "../Provider/AuthProvider";
import {
  calculateOrderTotals,
  formatCurrency,
  FREE_SHIPPING_THRESHOLD,
  validatePromoCode,
} from "../utils/pricing";
import PlantImage from "../Components/PlantImage";

const PAYMENT_METHODS = [
  { id: "card", label: "Credit / Debit Card", icon: CreditCard },
  { id: "wallet", label: "Mobile Wallet", icon: Smartphone },
  { id: "cod", label: "Cash on Delivery", icon: Wallet },
];

const Checkout = () => {
  const { user } = useContext(AuthContext);
  const { cartItems, cartSubtotal, placeOrder } = useStore();

  const [shipping, setShipping] = useState({
    fullName: user?.displayName || "",
    email: user?.email || "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });
  const [deliveryMethod, setDeliveryMethod] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardLast4, setCardLast4] = useState("4242");

  const [promoInput, setPromoInput] = useState("");
  const [appliedPromoCode, setAppliedPromoCode] = useState("");
  const [promoError, setPromoError] = useState("");
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const totals = calculateOrderTotals({
    subtotal: cartSubtotal,
    deliveryMethod,
    promoCode: appliedPromoCode,
  });

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const res = validatePromoCode(promoInput, cartSubtotal);
    if (!res.valid) {
      setPromoError(res.error);
      return;
    }
    setPromoError("");
    setAppliedPromoCode(res.code);
    setPromoInput("");
    toast.success(`Promo code ${res.code} applied (${res.label})`);
  };

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setShipping((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    const nextErrors = {};
    if (!shipping.fullName.trim()) nextErrors.fullName = "Full name is required.";
    if (!shipping.email.trim() || !shipping.email.includes("@"))
      nextErrors.email = "Enter a valid email address.";
    if (!shipping.address.trim()) nextErrors.address = "Street address is required.";
    if (!shipping.city.trim()) nextErrors.city = "City is required.";
    if (!shipping.postalCode.trim()) nextErrors.postalCode = "Postal code is required.";

    if (Object.keys(nextErrors).length > 0) {
      setFormErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const basePayload = {
        items: cartItems,
        shipping,
        deliveryMethod,
        paymentMethod,
        cardLast4: paymentMethod === "card" ? cardLast4 || "4242" : null,
        promoCode: appliedPromoCode || null,
        subtotal: totals.subtotal,
        discount: totals.discount,
        shippingCost: totals.shipping,
        total: totals.total,
      };

      let serverVerified = null;
      try {
        const res = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(basePayload),
        });
        if (res.ok) {
          serverVerified = await res.json();
        }
      } catch {
        // Fallback cleanly to local client order creation if offline
      }

      const created = placeOrder({
        ...basePayload,
        ...(serverVerified?.order || {}),
      });

      setConfirmedOrder(created);
      toast.success(`Order ${created.id} confirmed!`);
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-gn-border bg-gn-surface p-7 shadow-sm sm:p-10">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gn-eucalyptus text-gn-forest">
              <CheckCircle2 className="h-8 w-8" strokeWidth={1.75} />
            </div>
            <h1 className="mt-5 font-display text-3xl font-semibold text-gn-forest sm:text-4xl">
              Thank you — your plants are reserved
            </h1>
            <p className="mt-2 max-w-md text-sm text-gn-ink-muted">
              Confirmation sent to <strong className="text-gn-ink">{confirmedOrder.shipping.email}</strong>. Our nursery team inspects and packs each plant within 24 hours.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-gn-canvas px-4 py-1.5 text-xs font-semibold text-gn-forest tabular-nums">
              Order Reference: {confirmedOrder.id}
            </div>
          </div>

          <div className="mt-8 divide-y divide-gn-border rounded-2xl border border-gn-border bg-gn-canvas/50 p-5">
            {confirmedOrder.items.map((item) => (
              <div key={item.key} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <PlantImage
                    src={item.image}
                    alt={item.plantName}
                    className="h-14 w-12 rounded-lg object-cover"
                  />
                  <div>
                    <p className="font-display text-base font-semibold text-gn-ink">
                      {item.plantName}
                    </p>
                    <p className="text-xs text-gn-ink-muted">
                      {item.potSizeLabel} · {item.potColorLabel} × {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-gn-ink tabular-nums">
                  {formatCurrency(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-2 border-t border-gn-border pt-5 text-sm">
            <div className="flex justify-between text-gn-ink-muted">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatCurrency(confirmedOrder.subtotal)}</span>
            </div>
            {confirmedOrder.discount > 0 && (
              <div className="flex justify-between text-gn-spruce font-medium">
                <span>Promo ({confirmedOrder.promoCode})</span>
                <span className="tabular-nums">-{formatCurrency(confirmedOrder.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-gn-ink-muted">
              <span>
                Shipping ({confirmedOrder.deliveryMethod === "express" ? "Express 2-Day" : "Standard Nursery"})
              </span>
              <span className="tabular-nums">
                {confirmedOrder.shippingCost === 0 ? "Free" : formatCurrency(confirmedOrder.shippingCost)}
              </span>
            </div>
            <div className="flex justify-between text-gn-ink-muted">
              <span>Payment</span>
              <span className="tabular-nums">
                {confirmedOrder.paymentMethod === "card"
                  ? `Demo Card •••• ${confirmedOrder.cardLast4 || "4242"}`
                  : confirmedOrder.paymentMethod === "wallet"
                  ? "Mobile Wallet (Demo)"
                  : "Cash on Delivery"}
              </span>
            </div>
            <div className="flex justify-between border-t border-gn-border pt-3 text-base font-bold text-gn-ink">
              <span>Total Paid (Demo)</span>
              <span className="tabular-nums">{formatCurrency(confirmedOrder.total)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            {user ? (
              <Link
                href="/profile"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gn-forest px-7 py-3 text-sm font-semibold text-white hover:bg-gn-spruce"
              >
                View Order in Dashboard
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            ) : (
              <Link
                href="/auth/login?next=%2Fprofile"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gn-forest px-7 py-3 text-sm font-semibold text-white hover:bg-gn-spruce"
              >
                Sign In to Save Order History
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            )}
            <Link
              href="/plants"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-gn-border bg-gn-canvas px-7 py-3 text-sm font-semibold text-gn-forest hover:bg-gn-surface-subtle"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gn-eucalyptus text-gn-forest">
          <ShoppingBag className="h-7 w-7" strokeWidth={1.75} />
        </div>
        <h1 className="mt-5 font-display text-4xl font-semibold text-gn-forest">
          Your cart is currently empty
        </h1>
        <p className="mt-2 text-sm text-gn-ink-muted">
          Add an indoor plant or planter to your basket before heading to checkout.
        </p>
        <Link
          href="/plants"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-gn-terracotta px-7 py-3 text-sm font-semibold text-white hover:bg-gn-terracotta-hover"
        >
          Browse Indoor Plants
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Link
        href="/plants"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-gn-spruce hover:text-gn-forest"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
        Back to Plant Shop
      </Link>

      <h1 className="mt-4 font-display text-4xl font-semibold text-gn-forest">Checkout</h1>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <form onSubmit={handleSubmit} className="space-y-8 lg:col-span-7" noValidate>
          {/* Shipping Address */}
          <section className="rounded-3xl border border-gn-border bg-gn-surface p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-gn-ink">Shipping details</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="checkout-name" className="block text-xs font-semibold text-gn-ink">
                  Full name
                </label>
                <input
                  id="checkout-name"
                  name="fullName"
                  type="text"
                  value={shipping.fullName}
                  onChange={handleFieldChange}
                  placeholder="Amina Rahman"
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-gn-border bg-gn-canvas px-4 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                />
                {formErrors.fullName && (
                  <p className="mt-1 text-xs text-gn-error">{formErrors.fullName}</p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-email" className="block text-xs font-semibold text-gn-ink">
                  Email address
                </label>
                <input
                  id="checkout-email"
                  name="email"
                  type="email"
                  value={shipping.email}
                  onChange={handleFieldChange}
                  placeholder="you@example.com"
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-gn-border bg-gn-canvas px-4 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                />
                {formErrors.email && (
                  <p className="mt-1 text-xs text-gn-error">{formErrors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-phone" className="block text-xs font-semibold text-gn-ink">
                  Phone (for delivery updates)
                </label>
                <input
                  id="checkout-phone"
                  name="phone"
                  type="tel"
                  value={shipping.phone}
                  onChange={handleFieldChange}
                  placeholder="+1 (555) 234-5678"
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-gn-border bg-gn-canvas px-4 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="checkout-address" className="block text-xs font-semibold text-gn-ink">
                  Street address
                </label>
                <input
                  id="checkout-address"
                  name="address"
                  type="text"
                  value={shipping.address}
                  onChange={handleFieldChange}
                  placeholder="142 Elmwood Terrace, Apt 4B"
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-gn-border bg-gn-canvas px-4 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                />
                {formErrors.address && (
                  <p className="mt-1 text-xs text-gn-error">{formErrors.address}</p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-city" className="block text-xs font-semibold text-gn-ink">
                  City
                </label>
                <input
                  id="checkout-city"
                  name="city"
                  type="text"
                  value={shipping.city}
                  onChange={handleFieldChange}
                  placeholder="Austin"
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-gn-border bg-gn-canvas px-4 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                />
                {formErrors.city && (
                  <p className="mt-1 text-xs text-gn-error">{formErrors.city}</p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-postal" className="block text-xs font-semibold text-gn-ink">
                  Postal / ZIP code
                </label>
                <input
                  id="checkout-postal"
                  name="postalCode"
                  type="text"
                  value={shipping.postalCode}
                  onChange={handleFieldChange}
                  placeholder="78701"
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-gn-border bg-gn-canvas px-4 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                />
                {formErrors.postalCode && (
                  <p className="mt-1 text-xs text-gn-error">{formErrors.postalCode}</p>
                )}
              </div>
            </div>
          </section>

          {/* Delivery Method */}
          <section className="rounded-3xl border border-gn-border bg-gn-surface p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-gn-ink">Delivery method</h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setDeliveryMethod("standard")}
                className={`flex items-start justify-between rounded-2xl border p-4 text-left transition-all ${
                  deliveryMethod === "standard"
                    ? "border-gn-spruce bg-gn-eucalyptus/50"
                    : "border-gn-border bg-gn-canvas/50 hover:border-gn-spruce/50"
                }`}
              >
                <div>
                  <p className="text-sm font-semibold text-gn-ink">Standard Nursery Transit</p>
                  <p className="mt-0.5 text-xs text-gn-ink-muted">
                    3–5 business days · Free over ${FREE_SHIPPING_THRESHOLD}
                  </p>
                </div>
                <span className="text-sm font-bold text-gn-forest tabular-nums">
                  {cartSubtotal >= FREE_SHIPPING_THRESHOLD ? "Free" : "$8.00"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setDeliveryMethod("express")}
                className={`flex items-start justify-between rounded-2xl border p-4 text-left transition-all ${
                  deliveryMethod === "express"
                    ? "border-gn-spruce bg-gn-eucalyptus/50"
                    : "border-gn-border bg-gn-canvas/50 hover:border-gn-spruce/50"
                }`}
              >
                <div>
                  <p className="text-sm font-semibold text-gn-ink">Express Climate-Safe 2-Day</p>
                  <p className="mt-0.5 text-xs text-gn-ink-muted">
                    Priority insulated packing
                  </p>
                </div>
                <span className="text-sm font-bold text-gn-forest tabular-nums">$16.00</span>
              </button>
            </div>
          </section>

          {/* Payment Method (Demo-Safe) */}
          <section className="rounded-3xl border border-gn-border bg-gn-surface p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-semibold text-gn-ink">Payment method</h2>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gn-eucalyptus px-3 py-1 text-xs font-semibold text-gn-forest">
                <Lock className="h-3.5 w-3.5" strokeWidth={1.75} />
                Demo Checkout · No real charge
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {PAYMENT_METHODS.map((pm) => {
                const Icon = pm.icon;
                const active = paymentMethod === pm.id;
                return (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setPaymentMethod(pm.id)}
                    className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-colors ${
                      active
                        ? "border-gn-spruce bg-gn-eucalyptus/50 text-gn-forest"
                        : "border-gn-border bg-gn-canvas/50 text-gn-ink-muted hover:text-gn-ink"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                    {pm.label}
                  </button>
                );
              })}
            </div>

            {paymentMethod === "card" && (
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="demo-card" className="block text-xs font-semibold text-gn-ink">
                    Demo card last 4 digits (shown on your receipt)
                  </label>
                  <div className="mt-1.5 flex min-h-[44px] items-center rounded-xl border border-gn-border bg-gn-canvas px-4 text-sm text-gn-ink focus-within:border-gn-spruce focus-within:bg-gn-surface">
                    <span className="select-none text-gn-ink-muted mr-2">•••• •••• ••••</span>
                    <input
                      id="demo-card"
                      type="text"
                      inputMode="numeric"
                      maxLength={4}
                      value={cardLast4}
                      onChange={(e) => setCardLast4(e.target.value.replace(/\D/g, "").slice(0, 4))}
                      placeholder="4242"
                      className="w-20 bg-transparent text-sm font-semibold text-gn-ink tabular-nums focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              aria-busy={submitting}
              className="mt-7 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gn-terracotta px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-gn-terracotta-hover disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                  Processing order...
                </>
              ) : (
                <>
                  Complete Order · <span className="tabular-nums">{formatCurrency(totals.total)}</span>
                </>
              )}
            </button>
          </section>
        </form>

        {/* Order Summary Sidebar */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-gn-border bg-gn-surface p-6 sm:p-7">
            <h2 className="font-display text-2xl font-semibold text-gn-ink">Order summary</h2>

            <ul className="mt-5 divide-y divide-gn-border">
              {cartItems.map((item) => (
                <li key={item.key} className="flex items-center gap-3.5 py-3.5 first:pt-0">
                  <PlantImage
                    src={item.image}
                    alt={item.plantName}
                    className="h-16 w-14 shrink-0 rounded-xl object-cover bg-gn-surface-subtle"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="truncate font-display text-base font-semibold text-gn-ink">
                      {item.plantName}
                    </p>
                    <p className="text-xs text-gn-ink-muted">
                      {item.potSizeLabel} · {item.potColorLabel} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-gn-ink tabular-nums">
                    {formatCurrency(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            {/* Promo Code */}
            <div className="mt-5 border-t border-gn-border pt-5">
              {appliedPromoCode ? (
                <div className="flex items-center justify-between rounded-xl bg-gn-eucalyptus px-4 py-2.5 text-xs font-semibold text-gn-forest">
                  <span className="inline-flex items-center gap-1.5">
                    <Tag className="h-3.5 w-3.5" strokeWidth={1.75} />
                    {appliedPromoCode} applied ({totals.appliedPromo?.label})
                  </span>
                  <button
                    type="button"
                    onClick={() => setAppliedPromoCode("")}
                    aria-label="Remove promo code"
                    className="rounded p-1 hover:bg-gn-forest/10"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={2} />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <label htmlFor="promo-code" className="sr-only">
                    Promo code
                  </label>
                  <input
                    id="promo-code"
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      setPromoError("");
                    }}
                    placeholder="Promo code (try GREEN10)"
                    className="min-h-[42px] flex-1 rounded-full border border-gn-border bg-gn-canvas px-4 text-xs text-gn-ink placeholder:text-gn-ink-muted focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-gn-forest px-5 text-xs font-semibold text-white hover:bg-gn-spruce"
                  >
                    Apply
                  </button>
                </form>
              )}
              {promoError && <p className="mt-1.5 text-xs text-gn-error">{promoError}</p>}
            </div>

            <div className="mt-5 space-y-2.5 border-t border-gn-border pt-5 text-sm">
              <div className="flex justify-between text-gn-ink-muted">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatCurrency(totals.subtotal)}</span>
              </div>
              {totals.discount > 0 && (
                <div className="flex justify-between font-medium text-gn-spruce">
                  <span>Discount</span>
                  <span className="tabular-nums">-{formatCurrency(totals.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-gn-ink-muted">
                <span>Shipping</span>
                <span className="tabular-nums">
                  {totals.shipping === 0 ? "Free" : formatCurrency(totals.shipping)}
                </span>
              </div>
              <div className="flex justify-between border-t border-gn-border pt-3 text-lg font-bold text-gn-ink">
                <span>Total</span>
                <span className="tabular-nums">{formatCurrency(totals.total)}</span>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 rounded-xl bg-gn-canvas p-3 text-xs text-gn-ink-muted">
              <Truck className="h-4 w-4 shrink-0 text-gn-spruce" strokeWidth={1.75} />
              <span>Protected by GreenNest’s 30-day healthy arrival guarantee.</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
