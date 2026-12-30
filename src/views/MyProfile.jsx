"use client";

import React, { useContext, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Heart,
  Loader2,
  LogOut,
  Package,
  ShoppingBag,
  Trash2,
  UserRound,
} from "lucide-react";
import { toast } from "react-toastify";
import { AuthContext } from "../Provider/AuthProvider";
import { useStore } from "../Provider/StoreProvider";
import { getPlantById } from "../data/plants";
import { formatCurrency } from "../utils/pricing";
import PlantCard from "../Components/PlantCard";
import PlantImage from "../Components/PlantImage";

const TABS = [
  { id: "profile", label: "Profile", icon: UserRound },
  { id: "orders", label: "Orders", icon: Package },
  { id: "consultations", label: "Consultations", icon: Calendar },
  { id: "wishlist", label: "Wishlist", icon: Heart },
];

const MyProfile = () => {
  const { user, isDemoUser, updateUser, logOut } = useContext(AuthContext);
  const { orders, consultations, cancelConsultation, wishlistIds } = useStore();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState("profile");
  const [name, setName] = useState(user?.displayName || "");
  const [photoURL, setPhotoURL] = useState(user?.photoURL || "");
  const [saving, setSaving] = useState(false);

  const savedPlants = wishlistIds.map((id) => getPlantById(id)).filter(Boolean);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Display name cannot be empty.");
      return;
    }
    setSaving(true);
    try {
      await updateUser({
        displayName: name.trim(),
        photoURL: photoURL.trim(),
      });
      toast.success("Profile updated successfully");
    } catch (error) {
      console.error(error);
      toast.error("Could not update profile right now.");
    } finally {
      setSaving(false);
    }
  };

  const handleLogOut = async () => {
    await logOut();
    toast.success("Signed out");
    router.push("/");
  };

  return (
    <div className="bg-gn-canvas py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Account Header */}
        <div className="flex flex-col justify-between gap-6 rounded-3xl border border-gn-border bg-gn-surface p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-gn-eucalyptus bg-gn-surface-subtle">
              {user?.photoURL ? (
                <PlantImage
                  src={user.photoURL}
                  alt={user.displayName || "Member avatar"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gn-eucalyptus text-gn-forest">
                  <UserRound className="h-7 w-7" strokeWidth={1.75} />
                </div>
              )}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="font-display text-3xl font-semibold text-gn-forest">
                  {user?.displayName || "GreenNest Member"}
                </h1>
                {isDemoUser && (
                  <span className="rounded-full bg-gn-eucalyptus px-3 py-0.5 text-xs font-semibold text-gn-forest">
                    Demo Mode
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-sm text-gn-ink-muted">{user?.email}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogOut}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-gn-border bg-gn-canvas px-5 py-2 text-sm font-semibold text-gn-ink hover:border-gn-error/40 hover:bg-gn-error-bg hover:text-gn-error"
          >
            <LogOut className="h-4 w-4" strokeWidth={1.75} />
            Sign Out
          </button>
        </div>

        {/* Navigation Tabs */}
        <div
          className="mt-6 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Account sections"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            const count =
              tab.id === "orders"
                ? orders.length
                : tab.id === "consultations"
                ? consultations.length
                : tab.id === "wishlist"
                ? savedPlants.length
                : null;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-gn-forest text-white"
                    : "border border-gn-border bg-gn-surface text-gn-ink-muted hover:text-gn-ink"
                }`}
              >
                <Icon className="h-4 w-4" strokeWidth={1.75} />
                {tab.label}
                {count !== null && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${
                      active ? "bg-white/20 text-white" : "bg-gn-canvas text-gn-ink"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="mt-6">
          {activeTab === "profile" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-3xl border border-gn-border bg-gn-surface p-6 sm:p-8 lg:col-span-7">
                <h2 className="font-display text-2xl font-semibold text-gn-ink">
                  Account details
                </h2>
                <form onSubmit={handleProfileSave} className="mt-5 space-y-4">
                  <div>
                    <label htmlFor="profile-name" className="block text-xs font-semibold text-gn-ink">
                      Display name
                    </label>
                    <input
                      id="profile-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-gn-border bg-gn-canvas px-4 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="profile-photo" className="block text-xs font-semibold text-gn-ink">
                      Avatar photo URL (optional)
                    </label>
                    <input
                      id="profile-photo"
                      type="url"
                      value={photoURL}
                      onChange={(e) => setPhotoURL(e.target.value)}
                      placeholder="https://..."
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-gn-border bg-gn-canvas px-4 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="profile-email" className="block text-xs font-semibold text-gn-ink">
                      Email address
                    </label>
                    <input
                      id="profile-email"
                      type="email"
                      value={user?.email || ""}
                      disabled
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-gn-border bg-gn-surface-subtle px-4 text-sm text-gn-ink-muted"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={saving}
                    aria-busy={saving}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gn-forest px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gn-spruce disabled:opacity-60"
                  >
                    {saving ? (
                      <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                    ) : (
                      <Check className="h-4 w-4" strokeWidth={1.75} />
                    )}
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </form>
              </div>

              <div className="rounded-3xl border border-gn-border bg-gn-surface p-6 sm:p-8 lg:col-span-5">
                <h2 className="font-display text-2xl font-semibold text-gn-ink">
                  Activity summary
                </h2>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl bg-gn-canvas p-4 text-center">
                    <p className="font-display text-3xl font-semibold text-gn-forest tabular-nums">
                      {orders.length}
                    </p>
                    <p className="mt-1 text-xs text-gn-ink-muted">Orders</p>
                  </div>
                  <div className="rounded-2xl bg-gn-canvas p-4 text-center">
                    <p className="font-display text-3xl font-semibold text-gn-forest tabular-nums">
                      {consultations.length}
                    </p>
                    <p className="mt-1 text-xs text-gn-ink-muted">Sessions</p>
                  </div>
                  <div className="rounded-2xl bg-gn-canvas p-4 text-center">
                    <p className="font-display text-3xl font-semibold text-gn-forest tabular-nums">
                      {savedPlants.length}
                    </p>
                    <p className="mt-1 text-xs text-gn-ink-muted">Wishlist</p>
                  </div>
                </div>
                <div className="mt-6 space-y-2.5">
                  <Link
                    href="/plants"
                    className="flex items-center justify-between rounded-xl border border-gn-border bg-gn-canvas/60 px-4 py-3 text-sm font-semibold text-gn-forest hover:border-gn-spruce"
                  >
                    Browse Indoor Plants
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                  <Link
                    href="/consultation"
                    className="flex items-center justify-between rounded-xl border border-gn-border bg-gn-canvas/60 px-4 py-3 text-sm font-semibold text-gn-forest hover:border-gn-spruce"
                  >
                    Book a Botanist Session
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {activeTab === "orders" && (
            <div>
              {orders.length === 0 ? (
                <div className="rounded-3xl border border-gn-border bg-gn-surface p-12 text-center">
                  <ShoppingBag className="mx-auto h-8 w-8 text-gn-spruce" strokeWidth={1.75} />
                  <h2 className="mt-4 font-display text-2xl font-semibold text-gn-ink">
                    No orders placed yet
                  </h2>
                  <p className="mt-2 text-sm text-gn-ink-muted">
                    When you complete checkout, your plant orders and receipts will appear right here.
                  </p>
                  <Link
                    href="/plants"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-gn-terracotta px-6 py-3 text-sm font-semibold text-white hover:bg-gn-terracotta-hover"
                  >
                    Explore Plants
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <article
                      key={order.id}
                      className="rounded-3xl border border-gn-border bg-gn-surface p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gn-border pb-4">
                        <div>
                          <p className="font-display text-xl font-semibold text-gn-forest tabular-nums">
                            {order.id}
                          </p>
                          <p className="text-xs text-gn-ink-muted tabular-nums">
                            Placed on {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="rounded-full bg-gn-eucalyptus px-3.5 py-1 text-xs font-semibold text-gn-forest">
                            {order.status}
                          </span>
                          <span className="font-bold text-gn-ink tabular-nums">
                            {formatCurrency(order.total)}
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {order.items?.map((item) => (
                          <div
                            key={item.key}
                            className="flex items-center gap-3 rounded-xl bg-gn-canvas p-3"
                          >
                            <PlantImage
                              src={item.image}
                              alt={item.plantName}
                              className="h-12 w-12 rounded-lg object-cover"
                            />
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-gn-ink">
                                {item.plantName}
                              </p>
                              <p className="text-xs text-gn-ink-muted tabular-nums">
                                {item.potSizeLabel} · {item.potColorLabel} × {item.quantity}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "consultations" && (
            <div>
              {consultations.length === 0 ? (
                <div className="rounded-3xl border border-gn-border bg-gn-surface p-12 text-center">
                  <Calendar className="mx-auto h-8 w-8 text-gn-spruce" strokeWidth={1.75} />
                  <h2 className="mt-4 font-display text-2xl font-semibold text-gn-ink">
                    No scheduled consultations
                  </h2>
                  <p className="mt-2 text-sm text-gn-ink-muted">
                    Book a complimentary 20-minute care check or a dedicated plant styling session with our botanists.
                  </p>
                  <Link
                    href="/consultation"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-gn-terracotta px-6 py-3 text-sm font-semibold text-white hover:bg-gn-terracotta-hover"
                  >
                    Schedule Session
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {consultations.map((booking) => (
                    <article
                      key={booking.id}
                      className="flex flex-col justify-between rounded-3xl border border-gn-border bg-gn-surface p-6"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="font-display text-xl font-semibold text-gn-forest">
                              {booking.sessionTitle}
                            </h3>
                            <p className="text-xs font-medium text-gn-spruce">
                              with {booking.expertName}
                            </p>
                          </div>
                          <span className="rounded-full bg-gn-eucalyptus px-3 py-1 text-xs font-semibold text-gn-forest tabular-nums">
                            {booking.id}
                          </span>
                        </div>

                        <div className="mt-4 space-y-1.5 text-sm text-gn-ink-muted">
                          <p className="flex items-center gap-2 tabular-nums">
                            <Calendar className="h-4 w-4 text-gn-spruce" strokeWidth={1.75} />
                            {booking.date}
                          </p>
                          <p className="flex items-center gap-2 tabular-nums">
                            <Clock className="h-4 w-4 text-gn-spruce" strokeWidth={1.75} />
                            {booking.timeSlot}
                          </p>
                          <p className="text-xs text-gn-ink">
                            Focus: <strong>{booking.plantName}</strong>
                          </p>
                          {booking.notes && (
                            <p className="mt-2 rounded-xl bg-gn-canvas p-3 text-xs text-gn-ink-muted">
                              “{booking.notes}”
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-gn-border pt-4">
                        <span className="text-xs font-semibold text-gn-forest">
                          Fee: {booking.sessionPriceLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => cancelConsultation(booking.id)}
                          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-gn-error hover:bg-gn-error-bg"
                        >
                          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                          Cancel session
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "wishlist" && (
            <div>
              {savedPlants.length === 0 ? (
                <div className="rounded-3xl border border-gn-border bg-gn-surface p-12 text-center">
                  <Heart className="mx-auto h-8 w-8 text-gn-spruce" strokeWidth={1.75} />
                  <h2 className="mt-4 font-display text-2xl font-semibold text-gn-ink">
                    Your wishlist is empty
                  </h2>
                  <p className="mt-2 text-sm text-gn-ink-muted">
                    Tap the heart icon on any plant card to save favorites for later.
                  </p>
                  <Link
                    href="/plants"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-gn-terracotta px-6 py-3 text-sm font-semibold text-white hover:bg-gn-terracotta-hover"
                  >
                    Browse Plants
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {savedPlants.map((plant) => (
                    <PlantCard key={plant.plantId} plant={plant} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
