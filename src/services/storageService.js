const STORAGE_PREFIX = "greennest:v2:";

export const DEFAULT_USER_STATE = Object.freeze({
  cartItems: [],
  wishlistIds: [],
  orders: [],
  consultations: [],
  reviews: {},
});

function getDefaultStorage() {
  if (typeof window !== "undefined" && window.localStorage) {
    return window.localStorage;
  }
  return null;
}

function getKey(namespace = "guest") {
  return `${STORAGE_PREFIX}${namespace || "guest"}`;
}

function sanitizeCartItem(item) {
  if (!item || typeof item !== "object" || typeof item.key !== "string" || !item.key) {
    return null;
  }
  const rawMax = item.maxStock ?? 99;
  const maxStock = Number.isFinite(Number(rawMax)) ? Math.max(0, Number(rawMax)) : 99;
  if (maxStock <= 0) return null;
  const rawQty = Number(item.quantity);
  const quantity = Math.min(maxStock, Math.max(1, Number.isFinite(rawQty) ? Math.floor(rawQty) : 1));
  return { ...item, maxStock, quantity };
}

function sanitizeWishlistIds(list) {
  if (!Array.isArray(list)) return [];
  const seen = new Set();
  const result = [];
  for (const val of list) {
    if (val === null || val === undefined || val === "") continue;
    const num = Number(val);
    if (Number.isInteger(num) && num > 0 && !seen.has(num)) {
      seen.add(num);
      result.push(num);
    }
  }
  return result;
}

function sanitizeReviewsMap(rawReviews) {
  if (!rawReviews || typeof rawReviews !== "object" || Array.isArray(rawReviews)) {
    return {};
  }
  const clean = {};
  for (const [plantId, list] of Object.entries(rawReviews)) {
    if (!Array.isArray(list)) continue;
    const valid = list.filter((r) => r && typeof r === "object" && typeof r.id === "string" && r.id);
    if (valid.length > 0) {
      clean[String(plantId)] = valid;
    }
  }
  return clean;
}

function normalizeState(raw) {
  if (!raw || typeof raw !== "object") {
    return {
      cartItems: [],
      wishlistIds: [],
      orders: [],
      consultations: [],
      reviews: {},
    };
  }
  return {
    cartItems: Array.isArray(raw.cartItems)
      ? raw.cartItems.map(sanitizeCartItem).filter(Boolean)
      : [],
    wishlistIds: sanitizeWishlistIds(raw.wishlistIds),
    orders: Array.isArray(raw.orders)
      ? raw.orders.filter((o) => o && typeof o === "object" && typeof o.id === "string" && o.id)
      : [],
    consultations: Array.isArray(raw.consultations)
      ? raw.consultations.filter(
          (c) => c && typeof c === "object" && typeof c.id === "string" && c.id
        )
      : [],
    reviews: sanitizeReviewsMap(raw.reviews),
  };
}

export function loadUserState(namespace = "guest", storage = getDefaultStorage()) {
  if (!storage) return normalizeState(null);
  try {
    const raw = storage.getItem(getKey(namespace));
    if (!raw) return normalizeState(null);
    return normalizeState(JSON.parse(raw));
  } catch {
    return normalizeState(null);
  }
}

export function saveUserState(namespace = "guest", state, storage = getDefaultStorage()) {
  if (!storage) return false;
  try {
    storage.setItem(getKey(namespace), JSON.stringify(normalizeState(state)));
    return true;
  } catch {
    return false;
  }
}

export function clearUserState(namespace = "guest", storage = getDefaultStorage()) {
  if (!storage) return;
  try {
    storage.removeItem(getKey(namespace));
  } catch {
    // Ignore storage removal errors
  }
}

export function mergeGuestIntoUserState(guestStateRaw, userStateRaw) {
  const guest = normalizeState(guestStateRaw);
  const user = normalizeState(userStateRaw);

  // Merge cart items by unique variant key, summing quantities and capping at maxStock
  const cartMap = new Map();
  for (const item of user.cartItems) {
    cartMap.set(item.key, { ...item });
  }
  for (const gItem of guest.cartItems) {
    const existing = cartMap.get(gItem.key);
    if (existing) {
      const cap = existing.maxStock ?? gItem.maxStock ?? 99;
      if (cap <= 0) {
        cartMap.delete(gItem.key);
      } else {
        existing.maxStock = cap;
        existing.quantity = Math.min(cap, Math.max(1, existing.quantity + gItem.quantity));
      }
    } else {
      cartMap.set(gItem.key, { ...gItem });
    }
  }

  // Deduplicate numeric wishlist IDs
  const wishlistIds = sanitizeWishlistIds([...user.wishlistIds, ...guest.wishlistIds]);

  // Deduplicate orders by id
  const orderMap = new Map();
  for (const o of [...guest.orders, ...user.orders]) {
    if (!orderMap.has(o.id)) {
      orderMap.set(o.id, o);
    }
  }

  // Deduplicate consultations by id
  const consultMap = new Map();
  for (const c of [...guest.consultations, ...user.consultations]) {
    if (!consultMap.has(c.id)) {
      consultMap.set(c.id, c);
    }
  }

  // Merge reviews per plantId deduplicating by review id
  const reviews = { ...user.reviews };
  for (const [plantId, guestReviews] of Object.entries(guest.reviews)) {
    const existingList = Array.isArray(reviews[plantId]) ? reviews[plantId] : [];
    const seen = new Set(existingList.map((r) => r.id));
    const uniqueGuest = guestReviews.filter((r) => !seen.has(r.id));
    reviews[plantId] = [...uniqueGuest, ...existingList];
  }

  return {
    cartItems: Array.from(cartMap.values()),
    wishlistIds,
    orders: Array.from(orderMap.values()),
    consultations: Array.from(consultMap.values()),
    reviews,
  };
}
