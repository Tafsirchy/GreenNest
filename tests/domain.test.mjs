import test from "node:test";
import assert from "node:assert/strict";

import {
  PLANTS,
  PLANT_CATEGORIES,
  POT_SIZES,
  POT_FINISHES,
  getPlantById,
} from "../src/data/plants.js";
import { EXPERTS, SESSION_TYPES, getExpertBySlug } from "../src/data/experts.js";
import { CARE_PILLARS, DIAGNOSTIC_SYMPTOMS } from "../src/data/careGuides.js";
import { TESTIMONIALS } from "../src/data/testimonials.js";
import {
  getVariantPrice,
  validatePromoCode,
  calculateOrderTotals,
  formatCurrency,
} from "../src/utils/pricing.js";
import {
  loadUserState,
  saveUserState,
  mergeGuestIntoUserState,
  DEFAULT_USER_STATE,
} from "../src/services/storageService.js";

function createMemoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: (key) => map.delete(key),
  };
}

test("plants catalog has 16 valid entries preserving legacy IDs 1-6", () => {
  assert.equal(PLANTS.length, 16);
  const ids = new Set(PLANTS.map((p) => p.plantId));
  assert.equal(ids.size, 16);

  for (let legacyId = 1; legacyId <= 6; legacyId++) {
    assert.ok(getPlantById(legacyId), `Legacy plantId ${legacyId} must exist`);
  }
  assert.equal(getPlantById("4").plantName, "Aloe Vera");
  assert.equal(getPlantById("999"), undefined);

  for (const plant of PLANTS) {
    assert.ok(plant.plantName && plant.botanicalName);
    assert.ok(typeof plant.price === "number" && plant.price > 0);
    assert.ok(["Easy", "Moderate", "Expert"].includes(plant.careLevel));
    assert.ok(["Low Light", "Bright Indirect", "Direct Sun"].includes(plant.light));
    assert.equal(typeof plant.petSafe, "boolean");
    assert.ok(plant.careGuide?.watering && plant.careGuide?.sunlight);
  }
  assert.ok(PLANT_CATEGORIES.length >= 6);
  assert.equal(POT_SIZES.length, 3);
  assert.equal(POT_FINISHES.length, 3);
});

test("experts, care guides, and testimonials schemas are complete", () => {
  assert.equal(EXPERTS.length, 4);
  const expertIds = new Set(EXPERTS.map((e) => e.id));
  assert.equal(expertIds.size, 4);
  assert.ok(getExpertBySlug(EXPERTS[0].slug));
  assert.equal(SESSION_TYPES.length, 3);
  assert.equal(CARE_PILLARS.length, 5);
  assert.equal(DIAGNOSTIC_SYMPTOMS.length, 6);
  assert.ok(TESTIMONIALS.length >= 3);
});

test("variant pricing scales cleanly by pot size", () => {
  assert.equal(getVariantPrice(18, "sm"), 18);
  assert.equal(getVariantPrice(18, "md"), 26);
  assert.equal(getVariantPrice(18, "lg"), 38);
  assert.equal(getVariantPrice(18, "unknown"), 18);
  assert.equal(formatCurrency(26), "$26.00");
});

test("promo code validation handles whitespace, casing, and invalid codes", () => {
  const valid10 = validatePromoCode(" green10 ", 100);
  assert.equal(valid10.valid, true);
  assert.equal(valid10.code, "GREEN10");
  assert.equal(valid10.discount, 10);

  const valid15 = validatePromoCode("Welcome15", 80);
  assert.equal(valid15.valid, true);
  assert.equal(valid15.discount, 12);

  const invalid = validatePromoCode("BOGUS99", 100);
  assert.equal(invalid.valid, false);
  assert.equal(invalid.discount, 0);
  assert.ok(invalid.error.length > 0);
});

test("order totals apply free shipping threshold and clamp total >= 0", () => {
  const freeStd = calculateOrderTotals({
    subtotal: 60,
    deliveryMethod: "standard",
    promoCode: "GREEN10",
  });
  assert.equal(freeStd.shipping, 0);
  assert.equal(freeStd.discount, 6);
  assert.equal(freeStd.total, 54);

  const paidStd = calculateOrderTotals({
    subtotal: 30,
    deliveryMethod: "standard",
    promoCode: "",
  });
  assert.equal(paidStd.shipping, 8);
  assert.equal(paidStd.total, 38);

  const express = calculateOrderTotals({
    subtotal: 100,
    deliveryMethod: "express",
    promoCode: "WELCOME15",
  });
  assert.equal(express.shipping, 16);
  assert.equal(express.discount, 15);
  assert.equal(express.total, 101);
});

test("storageService recovers cleanly from corrupted localStorage JSON", () => {
  const storage = createMemoryStorage({
    "greennest:v2:guest": "{not valid json!!!",
  });
  const loaded = loadUserState("guest", storage);
  assert.deepEqual(loaded, DEFAULT_USER_STATE);

  saveUserState("guest", { ...DEFAULT_USER_STATE, wishlistIds: [1, 4] }, storage);
  const reloaded = loadUserState("guest", storage);
  assert.deepEqual(reloaded.wishlistIds, [1, 4]);
});

test("mergeGuestIntoUserState merges duplicate cart items (capped at stock) and deduplicates records", () => {
  const guestState = {
    cartItems: [
      {
        key: "1:md:terracotta",
        plantId: 1,
        potSize: "md",
        potColor: "terracotta",
        quantity: 4,
        maxStock: 5,
      },
      {
        key: "4:sm:chalk",
        plantId: 4,
        potSize: "sm",
        potColor: "chalk",
        quantity: 1,
        maxStock: 12,
      },
    ],
    wishlistIds: [1, 3],
    orders: [{ id: "GN-2026-1001", total: 42 }],
    consultations: [{ id: "CON-101", expertSlug: "maya-lin" }],
    reviews: { 1: [{ id: "rev-1", rating: 5, comment: "Great" }] },
  };

  const userState = {
    cartItems: [
      {
        key: "1:md:terracotta",
        plantId: 1,
        potSize: "md",
        potColor: "terracotta",
        quantity: 3,
        maxStock: 5,
      },
    ],
    wishlistIds: [3, 6],
    orders: [
      { id: "GN-2026-1001", total: 42 },
      { id: "GN-2026-0999", total: 28 },
    ],
    consultations: [{ id: "CON-101", expertSlug: "maya-lin" }],
    reviews: { 1: [{ id: "rev-1", rating: 5, comment: "Great" }] },
  };

  const merged = mergeGuestIntoUserState(guestState, userState);

  assert.equal(merged.cartItems.length, 2);
  const snakeItem = merged.cartItems.find((i) => i.key === "1:md:terracotta");
  assert.equal(snakeItem.quantity, 5); // 3 + 4 capped at maxStock 5
  assert.deepEqual(merged.wishlistIds.sort(), [1, 3, 6]);
  assert.equal(merged.orders.length, 2);
  assert.equal(merged.consultations.length, 1);
  assert.equal(merged.reviews[1].length, 1);
});

test("storageService sanitizes corrupted array elements, coerces wishlistIds, and clamps non-colliding cart quantities", () => {
  const storage = createMemoryStorage({
    "greennest:v2:guest": JSON.stringify({
      cartItems: [
        null,
        { invalid: true },
        { key: "2:sm:chalk", plantId: 2, quantity: 99, maxStock: 4 },
        { key: "5:sm:chalk", plantId: 5, quantity: 1, maxStock: 0 },
      ],
      wishlistIds: ["1", 1, "bad", null, 4],
      orders: [null, { id: "GN-1" }],
      consultations: [null, { id: "CON-1" }],
      reviews: { 1: [null, { id: "r1", rating: 5, comment: "ok" }] },
    }),
  });

  const guest = loadUserState("guest", storage);
  const merged = mergeGuestIntoUserState(guest, DEFAULT_USER_STATE);

  assert.equal(merged.cartItems.length, 1);
  assert.equal(merged.cartItems[0].key, "2:sm:chalk");
  assert.equal(merged.cartItems[0].quantity, 4);
  assert.deepEqual(merged.wishlistIds, [1, 4]);
  assert.equal(merged.orders.length, 1);
  assert.equal(merged.consultations.length, 1);
  assert.equal(merged.reviews[1].length, 1);
});

