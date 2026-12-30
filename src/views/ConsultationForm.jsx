"use client";

import React, { useCallback, useContext, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion as Motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Star,
  UserRound,
  X,
} from "lucide-react";
import { toast } from "react-toastify";
import { EXPERTS, getExpertBySlug, SESSION_TYPES, TIME_SLOTS } from "../data/experts";
import { getPlantById, PLANTS } from "../data/plants";
import { AuthContext } from "../Provider/AuthProvider";
import { useStore } from "../Provider/StoreProvider";
import PlantImage from "../Components/PlantImage";
import { useDialogA11y } from "../hooks/useDialogA11y";

function getTomorrowIso() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().slice(0, 10);
}

const ConsultationForm = () => {
  const searchParams = useSearchParams();
  const { user } = useContext(AuthContext);
  const { bookConsultation } = useStore();

  const initialExpert =
    getExpertBySlug(searchParams.get("expert"))?.slug || EXPERTS[0].slug;
  const initialPlantId = searchParams.get("plant") || "";
  const initialSession =
    SESSION_TYPES.find((s) => s.id === searchParams.get("session"))?.id ||
    SESSION_TYPES[0].id;

  const [selectedExpertSlug, setSelectedExpertSlug] = useState(initialExpert);
  const [selectedSessionId, setSelectedSessionId] = useState(initialSession);
  const [date, setDate] = useState(getTomorrowIso);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [plantId, setPlantId] = useState(initialPlantId);
  const [name, setName] = useState(user?.displayName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const modalRef = useRef(null);
  const closeModal = useCallback(() => setConfirmedBooking(null), []);

  useDialogA11y(Boolean(confirmedBooking), closeModal, modalRef);

  const selectedExpert =
    EXPERTS.find((e) => e.slug === selectedExpertSlug) || EXPERTS[0];
  const selectedSession =
    SESSION_TYPES.find((s) => s.id === selectedSessionId) || SESSION_TYPES[0];
  const selectedPlant = plantId ? getPlantById(plantId) : null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!email.trim() || !email.includes("@"))
      nextErrors.email = "Please enter a valid email address.";
    if (!date) nextErrors.date = "Choose a preferred date.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        expertSlug: selectedExpert.slug,
        expertName: selectedExpert.name,
        expertRole: selectedExpert.role,
        sessionId: selectedSession.id,
        sessionTitle: selectedSession.title,
        sessionPriceLabel: selectedSession.priceLabel,
        date,
        timeSlot,
        plantName: selectedPlant?.plantName || "General indoor collection",
        customerName: name.trim(),
        customerEmail: email.trim(),
        notes: notes.trim(),
      };

      let serverBooking = null;
      try {
        const res = await fetch("/api/consultations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          serverBooking = await res.json();
        }
      } catch {
        // Fallback cleanly to local client storage if offline
      }

      const booking = bookConsultation({
        ...payload,
        ...(serverBooking?.booking || {}),
      });

      setConfirmedBooking(booking);
      toast.success(`Consultation ${booking.id} booked with ${selectedExpert.name}`);
      setNotes("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-gn-canvas">
      <section className="border-b border-gn-border bg-gn-surface">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <h1 className="font-display text-4xl font-semibold text-gn-forest sm:text-5xl">
            Book a Botanist Consultation
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-gn-ink-muted sm:text-base">
            Work 1-on-1 with our nursery specialists for room-light mapping, leaf diagnostics, or custom interior plant styling.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form onSubmit={handleSubmit} className="space-y-8 lg:col-span-8" noValidate>
            {/* 1. Choose Expert */}
            <section className="rounded-3xl border border-gn-border bg-gn-surface p-6 sm:p-7">
              <h2 className="font-display text-2xl font-semibold text-gn-ink">
                Choose your botanist
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {EXPERTS.map((expert) => {
                  const active = selectedExpertSlug === expert.slug;
                  return (
                    <button
                      key={expert.id}
                      type="button"
                      onClick={() => setSelectedExpertSlug(expert.slug)}
                      className={`flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? "border-gn-spruce bg-gn-eucalyptus/50"
                          : "border-gn-border bg-gn-canvas/50 hover:border-gn-spruce/50"
                      }`}
                    >
                      <PlantImage
                        src={expert.img}
                        alt={expert.name}
                        className="h-14 w-14 shrink-0 rounded-full object-cover"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="truncate font-display text-base font-semibold text-gn-ink">
                            {expert.name}
                          </span>
                          <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-gn-ink tabular-nums">
                            <Star className="h-3 w-3 fill-gn-gold text-gn-gold" />
                            {expert.rating.toFixed(1)}
                          </span>
                        </div>
                        <p className="truncate text-xs text-gn-spruce font-medium">
                          {expert.role}
                        </p>
                        <p className="mt-0.5 text-[11px] text-gn-ink-muted">
                          {expert.availability}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 2. Choose Session Type */}
            <section className="rounded-3xl border border-gn-border bg-gn-surface p-6 sm:p-7">
              <h2 className="font-display text-2xl font-semibold text-gn-ink">
                Select session format
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {SESSION_TYPES.map((session) => {
                  const active = selectedSessionId === session.id;
                  return (
                    <button
                      key={session.id}
                      type="button"
                      onClick={() => setSelectedSessionId(session.id)}
                      className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                        active
                          ? "border-gn-spruce bg-gn-eucalyptus/50"
                          : "border-gn-border bg-gn-canvas/50 hover:border-gn-spruce/50"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-gn-ink">
                            {session.title}
                          </span>
                          <span className="rounded-full bg-gn-surface px-2.5 py-0.5 text-xs font-bold text-gn-forest tabular-nums">
                            {session.priceLabel}
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-medium text-gn-spruce">
                          {session.duration}
                        </p>
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-gn-ink-muted">
                        {session.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 3. Date, Time & Plant Context */}
            <section className="rounded-3xl border border-gn-border bg-gn-surface p-6 sm:p-7">
              <h2 className="font-display text-2xl font-semibold text-gn-ink">
                Date, time &amp; your details
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="consult-date" className="block text-xs font-semibold text-gn-ink">
                    Preferred date
                  </label>
                  <input
                    id="consult-date"
                    type="date"
                    min={new Date().toISOString().slice(0, 10)}
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      setErrors((prev) => ({ ...prev, date: "" }));
                    }}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-gn-border bg-gn-canvas px-4 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                  />
                  {errors.date && <p className="mt-1 text-xs text-gn-error">{errors.date}</p>}
                </div>

                <div>
                  <label htmlFor="consult-plant" className="block text-xs font-semibold text-gn-ink">
                    Focus plant (optional)
                  </label>
                  <select
                    id="consult-plant"
                    value={plantId}
                    onChange={(e) => setPlantId(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-gn-border bg-gn-canvas px-4 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                  >
                    <option value="">General indoor plant collection</option>
                    {PLANTS.map((p) => (
                      <option key={p.plantId} value={p.plantId}>
                        {p.plantName} ({p.botanicalName})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <span className="block text-xs font-semibold text-gn-ink">Available time slots</span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`rounded-full px-4 py-2 text-xs font-semibold tabular-nums transition-colors ${
                          timeSlot === slot
                            ? "bg-gn-forest text-white"
                            : "border border-gn-border bg-gn-canvas text-gn-ink-muted hover:text-gn-ink"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="consult-name" className="block text-xs font-semibold text-gn-ink">
                    Your name
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setErrors((prev) => ({ ...prev, name: "" }));
                    }}
                    placeholder="Enter your name"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-gn-border bg-gn-canvas px-4 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                  />
                  {errors.name && <p className="mt-1 text-xs text-gn-error">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="consult-email" className="block text-xs font-semibold text-gn-ink">
                    Email address
                  </label>
                  <input
                    id="consult-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrors((prev) => ({ ...prev, email: "" }));
                    }}
                    placeholder="you@example.com"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-gn-border bg-gn-canvas px-4 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-gn-error">{errors.email}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="consult-notes" className="block text-xs font-semibold text-gn-ink">
                    Tell us about your room or plant symptoms (optional)
                  </label>
                  <textarea
                    id="consult-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., North-facing living room, lower leaves turning yellow after repotting..."
                    className="mt-1.5 w-full rounded-xl border border-gn-border bg-gn-canvas p-3.5 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
                className="mt-6 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-gn-terracotta px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-gn-terracotta-hover disabled:cursor-not-allowed disabled:opacity-70 sm:text-base"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                    Scheduling session...
                  </>
                ) : (
                  <>
                    Confirm Consultation Booking
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </>
                )}
              </button>
            </section>
          </form>

          {/* Sticky Booking Summary */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-3xl border border-gn-border bg-gn-surface p-6 sm:p-7">
              <h2 className="font-display text-2xl font-semibold text-gn-ink">Booking summary</h2>

              <div className="mt-5 flex items-center gap-3.5 rounded-2xl bg-gn-canvas p-4">
                <PlantImage
                  src={selectedExpert.img}
                  alt={selectedExpert.name}
                  className="h-14 w-14 rounded-full object-cover"
                />
                <div>
                  <p className="font-display text-lg font-semibold text-gn-ink">
                    {selectedExpert.name}
                  </p>
                  <p className="text-xs text-gn-spruce font-medium">{selectedExpert.role}</p>
                </div>
              </div>

              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between gap-2">
                  <dt className="text-gn-ink-muted">Session</dt>
                  <dd className="font-semibold text-gn-ink text-right">{selectedSession.title}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-gn-ink-muted">Duration</dt>
                  <dd className="text-gn-ink text-right">{selectedSession.duration}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-gn-ink-muted">Date &amp; Time</dt>
                  <dd className="font-semibold text-gn-ink tabular-nums text-right">
                    {date} · {timeSlot}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-gn-ink-muted">Focus</dt>
                  <dd className="text-gn-ink text-right">
                    {selectedPlant?.plantName || "General collection"}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-gn-border pt-3 text-base font-bold text-gn-forest">
                  <dt>Session Fee</dt>
                  <dd className="tabular-nums">{selectedSession.priceLabel}</dd>
                </div>
              </dl>

              <p className="mt-5 rounded-xl bg-gn-eucalyptus/60 p-3.5 text-xs leading-relaxed text-gn-forest">
                Free rescheduling up to 4 hours before your session. You will also receive a written care summary afterward.
              </p>
            </div>
          </aside>
        </div>
      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {confirmedBooking && (
          <div
            key="consultation-confirmation-overlay"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Consultation booking confirmation"
          >
            <Motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              onClick={() => setConfirmedBooking(null)}
              className="fixed inset-0 bg-gn-forest/55"
            />
            <Motion.div
              ref={modalRef}
              tabIndex={-1}
              initial={{ opacity: 0, y: 10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.985 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-md rounded-3xl border border-gn-border bg-gn-surface p-7 shadow-2xl will-change-transform focus:outline-none"
            >
              <button
                type="button"
                onClick={() => setConfirmedBooking(null)}
                aria-label="Close confirmation"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-gn-ink-muted hover:bg-gn-canvas"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>

              <div className="flex justify-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gn-eucalyptus text-gn-forest">
                  <CheckCircle2 className="h-7 w-7" strokeWidth={1.75} />
                </div>
              </div>

              <h2 className="mt-4 text-center font-display text-3xl font-semibold text-gn-forest">
                Session Scheduled
              </h2>
              <p className="mt-1 text-center text-xs font-semibold text-gn-spruce tabular-nums">
                Reference: {confirmedBooking.id}
              </p>

              <div className="mt-5 space-y-2.5 rounded-2xl bg-gn-canvas p-4 text-sm">
                <p className="flex items-center gap-2 text-gn-ink">
                  <UserRound className="h-4 w-4 text-gn-spruce" strokeWidth={1.75} />
                  <strong>{confirmedBooking.expertName}</strong> · {confirmedBooking.sessionTitle}
                </p>
                <p className="flex items-center gap-2 text-gn-ink tabular-nums">
                  <Calendar className="h-4 w-4 text-gn-spruce" strokeWidth={1.75} />
                  {confirmedBooking.date}
                </p>
                <p className="flex items-center gap-2 text-gn-ink tabular-nums">
                  <Clock className="h-4 w-4 text-gn-spruce" strokeWidth={1.75} />
                  {confirmedBooking.timeSlot}
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <Link
                  href={user ? "/profile" : "/plants"}
                  onClick={() => setConfirmedBooking(null)}
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-gn-forest text-sm font-semibold text-white hover:bg-gn-spruce"
                >
                  {user ? "View in My Dashboard" : "Explore Indoor Plants"}
                </Link>
                <button
                  type="button"
                  onClick={() => setConfirmedBooking(null)}
                  className="py-2 text-sm font-medium text-gn-ink-muted hover:text-gn-ink"
                >
                  Close
                </button>
              </div>
            </Motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ConsultationForm;
