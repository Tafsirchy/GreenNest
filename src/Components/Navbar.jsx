"use client";

import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion as Motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Heart,
  LogOut,
  Menu,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sun,
  UserRound,
  X,
} from "lucide-react";
import { toast } from "react-toastify";
import { AuthContext } from "../Provider/AuthProvider";
import { useStore } from "../Provider/StoreProvider";
import { useDialogA11y } from "../hooks/useDialogA11y";
import { PLANTS } from "../data/plants";
import { formatCurrency } from "../utils/pricing";
import PlantImage from "./PlantImage";
import BrandLogo from "./BrandLogo";

const SHOP_COLLECTIONS = [
  { label: "All Indoor Plants", desc: "Browse all 16 nursery species", href: "/plants" },
  { label: "Low-Light Hardy", desc: "Shaded rooms & offices", href: "/plants?light=Low%20Light" },
  { label: "Pet-Safe Sanctuary", desc: "100% non-toxic for pets", href: "/plants?petSafe=true" },
  { label: "Air Purifiers", desc: "Clean indoor foliage", href: "/plants?category=Air%20Purifier" },
  {
    label: "Statement Foliage",
    desc: "Sculptural sunlit centerpieces",
    href: "/plants?category=Statement%20Foliage",
  },
];

const QUICK_SEARCH_SUGGESTIONS = [
  { label: "Pet-Safe Plants", href: "/plants?petSafe=true" },
  { label: "Low-Light Hardy", href: "/plants?light=Low%20Light" },
  { label: "Monstera", query: "Monstera" },
  { label: "Snake Plant", query: "Snake" },
  { label: "Aloe Vera", query: "Aloe" },
];

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const { cartCount, wishlistIds, openCart } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [shopMenuOpen, setShopMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [failedAvatarUrl, setFailedAvatarUrl] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const mobileDrawerRef = useRef(null);
  const searchDialogRef = useRef(null);
  const shopMenuRef = useRef(null);
  const accountMenuRef = useRef(null);
  const router = useRouter();
  const pathname = usePathname();

  const closeMobile = useCallback(() => setMobileOpen(false), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  useDialogA11y(mobileOpen, closeMobile, mobileDrawerRef);
  useDialogA11y(searchOpen, closeSearch, searchDialogRef);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setAccountOpen(false);
        setShopMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!accountOpen) return;
    const handlePointerDown = (e) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [accountOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PLANTS.filter((p) => p.featured).slice(0, 4);
    return PLANTS.filter(
      (p) =>
        p.plantName.toLowerCase().includes(q) ||
        p.botanicalName.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.light.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    router.push(q ? `/plants?q=${encodeURIComponent(q)}` : "/plants");
  };

  const handleLogOut = async () => {
    try {
      await logOut();
      setAccountOpen(false);
      setMobileOpen(false);
      toast.success("Signed out cleanly");
      router.push("/");
    } catch {
      toast.error("Unable to sign out right now");
    }
  };

  const showAvatar = Boolean(user?.photoURL && user.photoURL !== failedAvatarUrl);
  const userInitial = (user?.displayName || user?.email || "G").charAt(0).toUpperCase();

  const isRouteActive = (href, exact = false) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  const navLinkClass = (href, exact = false) =>
    `relative px-3 py-2 text-sm font-semibold transition-colors ${
      isRouteActive(href, exact)
        ? "text-gn-forest after:absolute after:bottom-0 after:left-3 after:right-3 after:h-0.5 after:rounded-full after:bg-gn-spruce"
        : "text-gn-ink-muted hover:text-gn-forest"
    }`;

  return (
    <>
      {/* Scroll-away Deep Forest Announcement Ribbon (keeps mobile sticky bar slim) */}
      <div className="bg-gn-forest text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-xs font-medium tracking-wide text-white/90 sm:px-6">
          <Sparkles className="hidden h-3.5 w-3.5 shrink-0 text-gn-eucalyptus sm:inline" strokeWidth={1.75} />
          <span>
            Complimentary nursery shipping on orders <strong className="text-white tabular-nums">$50+</strong> · Use{" "}
            <strong className="rounded bg-white/15 px-1.5 py-0.5 font-mono text-xs text-gn-eucalyptus">
              GREEN10
            </strong>{" "}
            for 10% off
          </span>
        </div>
      </div>

      {/* Sticky Frosted Warm Limestone Flagship Bar */}
      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-200 ${
          scrolled
            ? "border-gn-border bg-gn-canvas/95 shadow-[0_8px_24px_-18px_rgba(18,53,36,0.22)] backdrop-blur-md"
            : "border-gn-border/80 bg-gn-canvas/90 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-[68px] w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-11 w-11 items-center justify-center rounded-full text-gn-forest transition-colors hover:bg-gn-surface-subtle lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            </button>

            <Link href="/" aria-label="GreenNest Home" className="flex items-center py-1">
              <BrandLogo tone="light" size="md" />
            </Link>
          </div>

          <nav aria-label="Main navigation" className="hidden lg:flex lg:items-center lg:gap-1">
            <Link href="/" className={navLinkClass("/", true)}>
              Home
            </Link>

            {/* Accessible Click + Keyboard + Hover Shop Plants Dropdown */}
            <div
              ref={shopMenuRef}
              className="relative"
              onMouseEnter={() => setShopMenuOpen(true)}
              onMouseLeave={() => setShopMenuOpen(false)}
              onBlur={(e) => {
                if (!shopMenuRef.current?.contains(e.relatedTarget)) {
                  setShopMenuOpen(false);
                }
              }}
            >
              <div className="flex items-center">
                <Link href="/plants" className={navLinkClass("/plants")}>
                  Shop Plants
                </Link>
                <button
                  type="button"
                  onClick={() => setShopMenuOpen((prev) => !prev)}
                  aria-expanded={shopMenuOpen}
                  aria-haspopup="menu"
                  aria-label="Toggle plant collections menu"
                  className="-ml-2 flex h-9 w-7 items-center justify-center rounded-full text-gn-ink-muted transition-colors hover:text-gn-forest"
                >
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      shopMenuOpen ? "rotate-180" : ""
                    }`}
                    strokeWidth={2}
                  />
                </button>
              </div>

              <AnimatePresence>
                {shopMenuOpen && (
                  <Motion.div
                    role="menu"
                    aria-label="Plant collections"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-0 top-full z-30 w-72 pt-2"
                  >
                    <div className="overflow-hidden rounded-2xl border border-gn-border bg-gn-surface p-2 shadow-xl">
                      {SHOP_COLLECTIONS.map((col) => (
                        <Link
                          key={col.label}
                          role="menuitem"
                          href={col.href}
                          onClick={() => setShopMenuOpen(false)}
                          className="group flex items-center justify-between rounded-xl px-3.5 py-2.5 transition-colors hover:bg-gn-canvas"
                        >
                          <div>
                            <p className="text-sm font-semibold text-gn-ink group-hover:text-gn-spruce">
                              {col.label}
                            </p>
                            <p className="text-xs text-gn-ink-muted">{col.desc}</p>
                          </div>
                          <ArrowRight
                            className="h-3.5 w-3.5 text-gn-ink-muted opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-gn-spruce group-hover:opacity-100"
                            strokeWidth={1.75}
                          />
                        </Link>
                      ))}
                    </div>
                  </Motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/care" className={navLinkClass("/care")}>
              Care Hub
            </Link>
            <Link href="/consultation" className={navLinkClass("/consultation")}>
              Consultations
            </Link>
            <Link href="/about" className={navLinkClass("/about")}>
              About
            </Link>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search plants"
              className="flex h-11 items-center gap-2 rounded-full border border-gn-border bg-gn-surface px-3.5 text-xs font-semibold text-gn-ink-muted transition-colors hover:border-gn-spruce/60 hover:text-gn-forest"
            >
              <Search className="h-4 w-4 text-gn-forest" strokeWidth={1.75} />
              <span className="hidden xl:inline">Search</span>
            </button>

            <Link
              href="/wishlist"
              aria-label={`Saved wishlist (${wishlistIds.length} items)`}
              title="Saved Wishlist"
              className="relative flex h-11 w-11 items-center justify-center rounded-full text-gn-forest transition-colors hover:bg-gn-surface-subtle"
            >
              <Heart className="h-5 w-5" strokeWidth={1.75} />
              {wishlistIds.length > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-gn-forest px-1 text-xs font-bold text-white tabular-nums">
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open cart (${cartCount} items)`}
              className="relative inline-flex h-11 items-center gap-2 rounded-full border border-gn-border bg-gn-surface px-3.5 text-sm font-semibold text-gn-forest transition-colors hover:border-gn-spruce"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
              <span className="hidden sm:inline">Cart</span>
              <span
                className={`flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-xs font-bold tabular-nums ${
                  cartCount > 0
                    ? "bg-gn-terracotta text-white"
                    : "bg-gn-canvas text-gn-ink-muted"
                }`}
              >
                {cartCount}
              </span>
            </button>

            {user ? (
              <div
                ref={accountMenuRef}
                className="relative"
                onBlur={(e) => {
                  if (!accountMenuRef.current?.contains(e.relatedTarget)) {
                    setAccountOpen(false);
                  }
                }}
              >
                <button
                  type="button"
                  onClick={() => setAccountOpen((prev) => !prev)}
                  aria-expanded={accountOpen}
                  aria-haspopup="menu"
                  aria-label="Account menu"
                  className="flex h-11 items-center gap-2 rounded-full border border-gn-border bg-gn-surface pl-1.5 pr-3 text-sm font-semibold text-gn-forest transition-colors hover:border-gn-spruce"
                >
                  {showAvatar ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || "Account"}
                      onError={() => setFailedAvatarUrl(user.photoURL)}
                      className="h-7 w-7 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gn-forest text-xs font-bold text-white">
                      {userInitial}
                    </span>
                  )}
                  <span className="hidden max-w-[92px] truncate sm:inline">
                    {user.displayName?.split(" ")[0] || "Account"}
                  </span>
                </button>

                {accountOpen && (
                  <div
                    role="menu"
                    aria-label="Account options"
                    className="absolute right-0 z-30 mt-2 w-56 overflow-hidden rounded-2xl border border-gn-border bg-gn-surface py-2 text-gn-ink shadow-xl"
                  >
                    <div className="border-b border-gn-border px-4 py-2.5">
                      <p className="truncate text-sm font-semibold text-gn-ink">
                        {user.displayName || "GreenNest Member"}
                      </p>
                      <p className="truncate text-xs text-gn-ink-muted">{user.email}</p>
                    </div>
                    <Link
                      role="menuitem"
                      href="/profile"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-gn-ink transition-colors hover:bg-gn-canvas"
                    >
                      <UserRound className="h-4 w-4 text-gn-spruce" strokeWidth={1.75} />
                      Account Dashboard
                    </Link>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogOut}
                      className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm font-medium text-gn-error transition-colors hover:bg-gn-error-bg"
                    >
                      <LogOut className="h-4 w-4" strokeWidth={1.75} />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/auth/login"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-gn-forest px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-gn-spruce sm:px-5"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Global Quick-Search Dialog (rendered outside backdrop-filtered header) */}
      <AnimatePresence>
        {searchOpen && (
          <div
            key="global-search-overlay"
            className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24"
            role="dialog"
            aria-modal="true"
            aria-label="Search GreenNest plants"
          >
            <Motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              onClick={closeSearch}
              className="fixed inset-0 bg-gn-forest/55"
            />
            <Motion.div
              ref={searchDialogRef}
              tabIndex={-1}
              initial={{ opacity: 0, y: -10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.985 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-gn-border bg-gn-surface shadow-2xl will-change-transform focus:outline-none"
            >
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center gap-3 border-b border-gn-border px-5 py-4"
              >
                <Search className="h-5 w-5 shrink-0 text-gn-spruce" strokeWidth={1.75} />
                <label htmlFor="global-plant-search" className="sr-only">
                  Search indoor plants
                </label>
                <input
                  id="global-plant-search"
                  data-autofocus
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Monstera, low light, air purifier, pet safe..."
                  className="w-full bg-transparent text-base text-gn-ink placeholder:text-gn-ink-muted focus:outline-none"
                />
                  <button
                    type="button"
                    onClick={closeSearch}
                    aria-label="Close search"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-gn-ink-muted hover:bg-gn-canvas hover:text-gn-ink"
                  >
                    <X className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                </form>

                <div className="max-h-[65vh] overflow-y-auto p-5">
                  <div className="mb-4 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-gn-ink-muted">Popular:</span>
                    {QUICK_SEARCH_SUGGESTIONS.map((item) =>
                      item.href ? (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={closeSearch}
                          className="rounded-full bg-gn-canvas px-3 py-1.5 text-xs font-semibold text-gn-forest transition-colors hover:bg-gn-eucalyptus"
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => setSearchQuery(item.query)}
                          className="rounded-full bg-gn-canvas px-3 py-1.5 text-xs font-semibold text-gn-forest transition-colors hover:bg-gn-eucalyptus"
                        >
                          {item.label}
                        </button>
                      )
                    )}
                  </div>

                  {searchResults.length === 0 ? (
                    <div className="rounded-2xl bg-gn-canvas p-8 text-center">
                      <p className="font-display text-xl font-semibold text-gn-ink">
                        No plants found for “{searchQuery}”
                      </p>
                      <p className="mt-1 text-xs text-gn-ink-muted">
                        Try searching for “Snake Plant”, “Low Light”, or explore all 16 nursery varieties.
                      </p>
                      <Link
                        href="/plants"
                        onClick={closeSearch}
                        className="mt-4 inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-gn-forest px-5 py-2 text-xs font-semibold text-white hover:bg-gn-spruce"
                      >
                        Browse full catalog
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </Link>
                    </div>
                  ) : (
                    <div>
                      <p className="mb-3 text-xs font-semibold text-gn-ink-muted">
                        {searchQuery.trim() ? "Matching plants" : "Featured from the greenhouse"}
                      </p>
                      <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {searchResults.map((plant) => (
                          <li key={plant.plantId}>
                            <Link
                              href={`/plants/${plant.plantId}`}
                              onClick={closeSearch}
                              className="flex items-center gap-3 rounded-2xl border border-gn-border/80 bg-gn-canvas/50 p-2.5 transition-colors hover:border-gn-spruce hover:bg-gn-canvas"
                            >
                              <PlantImage
                                src={plant.image}
                                alt={plant.plantName}
                                className="h-14 w-14 shrink-0 rounded-xl object-cover"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="truncate font-display text-base font-semibold text-gn-ink">
                                  {plant.plantName}
                                </p>
                                <div className="mt-0.5 flex items-center gap-2 text-xs text-gn-ink-muted">
                                  <span className="inline-flex items-center gap-1">
                                    <Sun className="h-3 w-3 text-gn-spruce" />
                                    {plant.light}
                                  </span>
                                  {plant.petSafe && (
                                    <span className="inline-flex items-center gap-0.5 font-medium text-gn-forest">
                                      <ShieldCheck className="h-3 w-3" />
                                      Pet Safe
                                    </span>
                                  )}
                                </div>
                              </div>
                              <span className="pr-1 text-sm font-bold text-gn-forest tabular-nums">
                                {formatCurrency(plant.price)}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </Motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Mobile Navigation Drawer (rendered outside backdrop-filtered header) */}
        <AnimatePresence>
          {mobileOpen && (
            <div
              key="mobile-nav-overlay"
              className="fixed inset-0 z-50 flex lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile menu"
            >
              <Motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16, ease: "easeOut" }}
                onClick={closeMobile}
                className="fixed inset-0 bg-gn-forest/60"
              />
              <Motion.div
                ref={mobileDrawerRef}
                tabIndex={-1}
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex h-full w-76 flex-col bg-gn-forest p-6 text-white shadow-2xl will-change-transform focus:outline-none"
              >
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <Link href="/" onClick={closeMobile} aria-label="GreenNest Home" className="flex items-center">
                    <BrandLogo tone="dark" size="md" />
                  </Link>
                  <button
                    type="button"
                    onClick={closeMobile}
                    aria-label="Close navigation menu"
                    className="flex h-10 w-10 items-center justify-center rounded-full text-white/80 hover:bg-white/10"
                  >
                    <X className="h-5 w-5" strokeWidth={1.75} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    closeMobile();
                    setSearchOpen(true);
                  }}
                  className="mt-5 flex min-h-[44px] items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 text-sm text-white/85 hover:bg-white/15"
                >
                  <Search className="h-4 w-4 text-gn-eucalyptus" strokeWidth={1.75} />
                  Search plants...
                </button>

                <nav aria-label="Mobile navigation" className="mt-5 flex flex-col gap-1">
                  {[
                    { href: "/", label: "Home", exact: true },
                    { href: "/plants", label: "Shop Plants" },
                    { href: "/care", label: "Care Hub" },
                    { href: "/consultation", label: "Consultations" },
                    { href: "/about", label: "About" },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMobile}
                      className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isRouteActive(item.href, item.exact)
                          ? "bg-white/15 text-white"
                          : "text-white/80 hover:bg-white/10"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Link
                    href="/wishlist"
                    onClick={closeMobile}
                    className="rounded-xl px-4 py-3 text-base font-medium text-white/80 hover:bg-white/10"
                  >
                    Saved Wishlist ({wishlistIds.length})
                  </Link>
                  <Link
                    href={user ? "/profile" : "/auth/login"}
                    onClick={closeMobile}
                    className="rounded-xl px-4 py-3 text-base font-medium text-white/80 hover:bg-white/10"
                  >
                    {user ? "My Dashboard" : "Sign In / Demo Account"}
                  </Link>
                </nav>

                {user && (
                  <button
                    type="button"
                    onClick={handleLogOut}
                    className="mt-auto flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/25 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    <LogOut className="h-4 w-4" strokeWidth={1.75} />
                    Sign Out
                  </button>
                )}
              </Motion.div>
            </div>
          )}
        </AnimatePresence>
    </>
  );
};

export default Navbar;
