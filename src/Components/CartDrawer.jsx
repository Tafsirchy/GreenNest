"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, Truck, X, ArrowRight } from "lucide-react";
import { useStore } from "../Provider/StoreProvider";
import PlantImage from "./PlantImage";
import { FREE_SHIPPING_THRESHOLD, formatCurrency } from "../utils/pricing";
import { useDialogA11y } from "../hooks/useDialogA11y";

const CartDrawer = () => {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
  } = useStore();
  const drawerRef = useRef(null);

  useDialogA11y(isCartOpen, closeCart, drawerRef);

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const shippingProgress = Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          key="cart-drawer-overlay"
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
        >
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onClick={closeCart}
            className="fixed inset-0 bg-gn-forest/50"
          />

          <Motion.aside
            ref={drawerRef}
            tabIndex={-1}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-gn-surface shadow-2xl will-change-transform focus:outline-none"
          >
            <div className="flex items-center justify-between border-b border-gn-border px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-gn-forest" strokeWidth={1.75} />
                <h2 className="font-display text-2xl font-semibold text-gn-ink">
                  Your Cart{" "}
                  <span className="font-sans text-base font-medium text-gn-ink-muted tabular-nums">
                    ({cartCount})
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="flex h-10 w-10 items-center justify-center rounded-full text-gn-ink-muted transition-colors hover:bg-gn-canvas hover:text-gn-ink"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            {cartItems.length > 0 && (
              <div className="border-b border-gn-border bg-gn-canvas px-6 py-3.5">
                <div className="flex items-center gap-2 text-xs font-medium text-gn-forest">
                  <Truck className="h-4 w-4 shrink-0 text-gn-spruce" strokeWidth={1.75} />
                  {remainingForFreeShipping === 0 ? (
                    <span>You unlocked complimentary standard nursery shipping.</span>
                  ) : (
                    <span>
                      Add <strong className="tabular-nums">{formatCurrency(remainingForFreeShipping)}</strong> more for free standard shipping.
                    </span>
                  )}
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-gn-border">
                  <div
                    className="h-full rounded-full bg-gn-spruce transition-all duration-300"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gn-eucalyptus text-gn-forest">
                    <ShoppingBag className="h-7 w-7" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-gn-ink">
                    Your plant basket is empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-gn-ink-muted">
                    Explore hardy low-light greens, pet-safe foliage, and ceramic planters handpicked from our nursery.
                  </p>
                  <Link
                    href="/plants"
                    onClick={closeCart}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-gn-terracotta px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-gn-terracotta-hover"
                  >
                    Browse Plants
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-gn-border">
                  {cartItems.map((item) => (
                    <li key={item.key} className="flex gap-4 py-4 first:pt-0">
                      <Link
                        href={`/plants/${item.plantId}`}
                        onClick={closeCart}
                        className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-gn-surface-subtle"
                      >
                        <PlantImage
                          src={item.image}
                          alt={item.plantName}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              href={`/plants/${item.plantId}`}
                              onClick={closeCart}
                              className="font-display text-lg font-semibold text-gn-ink hover:text-gn-spruce"
                            >
                              {item.plantName}
                            </Link>
                            <p className="text-xs text-gn-ink-muted">
                              {item.potSizeLabel} · {item.potColorLabel}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Remove ${item.plantName}`}
                            className="rounded-lg p-1.5 text-gn-ink-muted transition-colors hover:bg-gn-error-bg hover:text-gn-error"
                          >
                            <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-gn-border bg-gn-canvas">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity - 1)}
                              aria-label={`Decrease quantity for ${item.plantName}`}
                              className="flex h-8 w-8 items-center justify-center text-gn-ink transition-colors hover:text-gn-spruce"
                            >
                              <Minus className="h-3.5 w-3.5" strokeWidth={1.75} />
                            </button>
                            <span className="min-w-[28px] text-center text-sm font-semibold text-gn-ink tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity + 1)}
                              disabled={item.quantity >= (item.maxStock ?? 20)}
                              aria-label={`Increase quantity for ${item.plantName}`}
                              className="flex h-8 w-8 items-center justify-center text-gn-ink transition-colors hover:text-gn-spruce disabled:opacity-40"
                            >
                              <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                            </button>
                          </div>
                          <span className="text-sm font-bold text-gn-ink tabular-nums">
                            {formatCurrency(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="border-t border-gn-border bg-gn-canvas px-6 py-5">
                <div className="flex items-center justify-between text-sm text-gn-ink-muted">
                  <span>Subtotal</span>
                  <span className="text-xl font-bold text-gn-ink tabular-nums">
                    {formatCurrency(cartSubtotal)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-gn-ink-muted">
                  Promo codes (try GREEN10) and shipping calculated at checkout.
                </p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gn-terracotta px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-gn-terracotta-hover"
                  >
                    Proceed to Checkout
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="w-full rounded-full py-2 text-sm font-medium text-gn-spruce hover:underline"
                  >
                    Continue browsing
                  </button>
                </div>
              </div>
            )}
          </Motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
