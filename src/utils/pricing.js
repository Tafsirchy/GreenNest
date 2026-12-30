import { POT_SIZES } from "../data/plants.js";

export const FREE_SHIPPING_THRESHOLD = 50;
export const STANDARD_SHIPPING_COST = 8;
export const EXPRESS_SHIPPING_COST = 16;

const PROMO_CODES = {
  GREEN10: { rate: 0.1, label: "10% off" },
  WELCOME15: { rate: 0.15, label: "15% off" },
};

export function getVariantPrice(basePrice, potSizeId = "sm") {
  const safeBase = Number(basePrice) || 0;
  const size = POT_SIZES.find((item) => item.id === potSizeId);
  return safeBase + (size ? size.priceDelta : 0);
}

export function validatePromoCode(rawCode, subtotal = 0) {
  const normalized = String(rawCode || "").trim().toUpperCase();
  if (!normalized) {
    return { valid: false, code: "", discount: 0, label: "", error: "Enter a promo code." };
  }

  const promo = PROMO_CODES[normalized];
  if (!promo) {
    return {
      valid: false,
      code: normalized,
      discount: 0,
      label: "",
      error: "Code not recognized. Try GREEN10 or WELCOME15.",
    };
  }

  const safeSubtotal = Math.max(0, Number(subtotal) || 0);
  const discount = Number((safeSubtotal * promo.rate).toFixed(2));
  return {
    valid: true,
    code: normalized,
    discount,
    label: promo.label,
    error: "",
  };
}

export function calculateOrderTotals({
  subtotal = 0,
  deliveryMethod = "standard",
  promoCode = "",
} = {}) {
  const safeSubtotal = Math.max(0, Number(subtotal) || 0);
  const promoResult = promoCode
    ? validatePromoCode(promoCode, safeSubtotal)
    : { valid: false, discount: 0, code: "", label: "", error: "" };

  const discount = promoResult.valid ? Math.min(safeSubtotal, promoResult.discount) : 0;

  let shipping = 0;
  if (safeSubtotal > 0) {
    if (deliveryMethod === "express") {
      shipping = EXPRESS_SHIPPING_COST;
    } else {
      shipping = safeSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_COST;
    }
  }

  const total = Math.max(0, Number((safeSubtotal - discount + shipping).toFixed(2)));
  const freeShippingRemaining = Math.max(
    0,
    Number((FREE_SHIPPING_THRESHOLD - safeSubtotal).toFixed(2))
  );

  return {
    subtotal: Number(safeSubtotal.toFixed(2)),
    discount,
    appliedPromo: promoResult.valid ? promoResult : null,
    shipping,
    total,
    freeShippingRemaining,
  };
}

export function formatCurrency(amount) {
  const num = Number(amount) || 0;
  return `$${num.toFixed(2)}`;
}
