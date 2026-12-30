"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { toast } from "react-toastify";
import { AuthContext } from "./AuthProvider";
import { getPlantById, POT_FINISHES, POT_SIZES } from "../data/plants";
import { getVariantPrice } from "../utils/pricing";
import {
  clearUserState,
  DEFAULT_USER_STATE,
  loadUserState,
  mergeGuestIntoUserState,
  saveUserState,
} from "../services/storageService";

export const StoreContext = createContext(null);

const listeners = new Set();
const snapshotCache = new Map();

function emitStoreChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribeStore(listener) {
  listeners.add(listener);
  if (typeof window !== "undefined") {
    const onStorage = () => {
      snapshotCache.clear();
      listener();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }
  return () => listeners.delete(listener);
}

function getClientSnapshot(namespace) {
  if (typeof window === "undefined") return DEFAULT_USER_STATE;
  if (!snapshotCache.has(namespace)) {
    snapshotCache.set(namespace, loadUserState(namespace));
  }
  return snapshotCache.get(namespace);
}

function getServerSnapshot() {
  return DEFAULT_USER_STATE;
}

function updateNamespaceState(namespace, updater) {
  const current = getClientSnapshot(namespace);
  const next = typeof updater === "function" ? updater(current) : updater;
  snapshotCache.set(namespace, next);
  const saved = saveUserState(namespace, next);
  emitStoreChange();
  return saved;
}

function hasGuestData(state) {
  return (
    state.cartItems.length > 0 ||
    state.wishlistIds.length > 0 ||
    state.orders.length > 0 ||
    state.consultations.length > 0 ||
    Object.keys(state.reviews || {}).length > 0
  );
}

export const StoreProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const namespace = user?.uid || "guest";

  const storeState = useSyncExternalStore(
    subscribeStore,
    () => getClientSnapshot(namespace),
    getServerSnapshot
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeExpert, setActiveExpert] = useState(null);

  // Merge guest buffer into authenticated user namespace after commit; clear guest only on verified save
  useEffect(() => {
    if (namespace === "guest") return;
    const guestState = loadUserState("guest");
    if (!hasGuestData(guestState)) return;

    const existingUserState = loadUserState(namespace);
    const merged = mergeGuestIntoUserState(guestState, existingUserState);
    const saved = saveUserState(namespace, merged);
    if (saved) {
      snapshotCache.set(namespace, merged);
      clearUserState("guest");
      snapshotCache.delete("guest");
      emitStoreChange();
    }
  }, [namespace]);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const openExpertModal = useCallback((expert) => setActiveExpert(expert), []);
  const closeExpertModal = useCallback(() => setActiveExpert(null), []);

  const addToCart = useCallback(
    (plant, { potSize = "sm", potColor = "terracotta", quantity = 1, openDrawer = true } = {}) => {
      if (!plant) return;
      const maxStock = plant.availableStock ?? 10;
      if (maxStock <= 0) {
        toast.error(`${plant.plantName} is currently out of stock.`);
        return;
      }
      const sizeObj = POT_SIZES.find((s) => s.id === potSize) || POT_SIZES[0];
      const finishObj = POT_FINISHES.find((f) => f.id === potColor) || POT_FINISHES[0];
      const unitPrice = getVariantPrice(plant.price, sizeObj.id);
      const key = `${plant.plantId}:${sizeObj.id}:${finishObj.id}`;

      updateNamespaceState(namespace, (prev) => {
        const existingIndex = prev.cartItems.findIndex((item) => item.key === key);
        let nextCart;
        if (existingIndex >= 0) {
          nextCart = prev.cartItems.map((item, idx) =>
            idx === existingIndex
              ? { ...item, maxStock, quantity: Math.min(maxStock, item.quantity + quantity) }
              : item
          );
        } else {
          nextCart = [
            ...prev.cartItems,
            {
              key,
              plantId: plant.plantId,
              plantName: plant.plantName,
              image: plant.image,
              potSize: sizeObj.id,
              potSizeLabel: sizeObj.shortLabel,
              potColor: finishObj.id,
              potColorLabel: finishObj.label,
              unitPrice,
              quantity: Math.min(maxStock, Math.max(1, quantity)),
              maxStock,
            },
          ];
        }
        return { ...prev, cartItems: nextCart };
      });

      toast.success(`Added ${plant.plantName} (${sizeObj.shortLabel}) to your cart`);
      if (openDrawer) setIsCartOpen(true);
    },
    [namespace]
  );

  const updateQuantity = useCallback(
    (key, nextQuantity) => {
      updateNamespaceState(namespace, (prev) => {
        if (nextQuantity <= 0) {
          return { ...prev, cartItems: prev.cartItems.filter((item) => item.key !== key) };
        }
        return {
          ...prev,
          cartItems: prev.cartItems.map((item) => {
            if (item.key !== key) return item;
            const cap = item.maxStock ?? 20;
            return { ...item, quantity: Math.min(cap, nextQuantity) };
          }),
        };
      });
    },
    [namespace]
  );

  const removeFromCart = useCallback(
    (key) => {
      updateNamespaceState(namespace, (prev) => ({
        ...prev,
        cartItems: prev.cartItems.filter((item) => item.key !== key),
      }));
    },
    [namespace]
  );

  const clearCart = useCallback(() => {
    updateNamespaceState(namespace, (prev) => ({ ...prev, cartItems: [] }));
  }, [namespace]);

  const toggleWishlist = useCallback(
    (plantId) => {
      const numericId = Number(plantId);
      const wasPresent = storeState.wishlistIds.includes(numericId);

      updateNamespaceState(namespace, (prev) => {
        const currentlyPresent = prev.wishlistIds.includes(numericId);
        const nextIds = currentlyPresent
          ? prev.wishlistIds.filter((id) => id !== numericId)
          : [numericId, ...prev.wishlistIds];
        return { ...prev, wishlistIds: nextIds };
      });

      const plant = getPlantById(numericId);
      if (plant) {
        toast.info(
          wasPresent
            ? `Removed ${plant.plantName} from wishlist`
            : `Saved ${plant.plantName} to wishlist`
        );
      }
    },
    [namespace, storeState.wishlistIds]
  );

  const isWishlisted = useCallback(
    (plantId) => storeState.wishlistIds.includes(Number(plantId)),
    [storeState.wishlistIds]
  );

  const placeOrder = useCallback(
    (orderPayload) => {
      const year = new Date().getFullYear();
      const randomPart = Math.floor(1000 + Math.random() * 9000);
      const createdOrder = {
        id: orderPayload.id || `GN-${year}-${randomPart}`,
        createdAt: orderPayload.createdAt || new Date().toISOString(),
        status: orderPayload.status || "Confirmed",
        ...orderPayload,
      };

      updateNamespaceState(namespace, (prev) => ({
        ...prev,
        orders: [createdOrder, ...prev.orders],
        cartItems: [],
      }));

      return createdOrder;
    },
    [namespace]
  );

  const bookConsultation = useCallback(
    (bookingPayload) => {
      const randomPart = Math.floor(1000 + Math.random() * 9000);
      const createdBooking = {
        id: bookingPayload.id || `CON-${randomPart}`,
        createdAt: bookingPayload.createdAt || new Date().toISOString(),
        status: bookingPayload.status || "Scheduled",
        ...bookingPayload,
      };

      updateNamespaceState(namespace, (prev) => ({
        ...prev,
        consultations: [createdBooking, ...prev.consultations],
      }));

      return createdBooking;
    },
    [namespace]
  );

  const cancelConsultation = useCallback(
    (bookingId) => {
      updateNamespaceState(namespace, (prev) => ({
        ...prev,
        consultations: prev.consultations.filter((item) => item.id !== bookingId),
      }));
      toast.info("Consultation booking cancelled");
    },
    [namespace]
  );

  const getReviewsForPlant = useCallback(
    (plantId) => {
      const plant = getPlantById(plantId);
      const baseReviews = plant?.reviews || [];
      const userReviews = storeState.reviews[String(plantId)] || [];
      return [...userReviews, ...baseReviews];
    },
    [storeState.reviews]
  );

  const addPlantReview = useCallback(
    (plantId, { author, rating, comment }) => {
      const key = String(plantId);
      const newReview = {
        id: `ur-${Date.now()}`,
        author: author || "GreenNest Member",
        date: new Date().toISOString().slice(0, 10),
        rating: Number(rating) || 5,
        comment: String(comment || "").trim(),
      };
      updateNamespaceState(namespace, (prev) => ({
        ...prev,
        reviews: {
          ...prev.reviews,
          [key]: [newReview, ...(prev.reviews[key] || [])],
        },
      }));
      toast.success("Thank you for sharing your review");
      return newReview;
    },
    [namespace]
  );

  const cartCount = useMemo(
    () => storeState.cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [storeState.cartItems]
  );

  const cartSubtotal = useMemo(
    () =>
      Number(
        storeState.cartItems
          .reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
          .toFixed(2)
      ),
    [storeState.cartItems]
  );

  const value = useMemo(
    () => ({
      cartItems: storeState.cartItems,
      cartCount,
      cartSubtotal,
      isCartOpen,
      openCart,
      closeCart,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      wishlistIds: storeState.wishlistIds,
      toggleWishlist,
      isWishlisted,
      orders: storeState.orders,
      placeOrder,
      consultations: storeState.consultations,
      bookConsultation,
      cancelConsultation,
      getReviewsForPlant,
      addPlantReview,
      activeExpert,
      openExpertModal,
      closeExpertModal,
    }),
    [
      storeState,
      cartCount,
      cartSubtotal,
      isCartOpen,
      openCart,
      closeCart,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      placeOrder,
      bookConsultation,
      cancelConsultation,
      getReviewsForPlant,
      addPlantReview,
      activeExpert,
      openExpertModal,
      closeExpertModal,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
