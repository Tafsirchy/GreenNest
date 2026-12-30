"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { Calendar, CheckCircle2, Star, X, ArrowRight } from "lucide-react";
import { useStore } from "../Provider/StoreProvider";
import PlantImage from "./PlantImage";
import { useDialogA11y } from "../hooks/useDialogA11y";

const ExpertProfileModal = () => {
  const { activeExpert, closeExpertModal } = useStore();
  const modalRef = useRef(null);

  useDialogA11y(Boolean(activeExpert), closeExpertModal, modalRef);

  return (
    <AnimatePresence>
      {activeExpert && (
        <div
          key="expert-profile-overlay"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Botanist profile for ${activeExpert.name}`}
        >
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            onClick={closeExpertModal}
            className="fixed inset-0 bg-gn-forest/55"
          />

          <Motion.div
            ref={modalRef}
            tabIndex={-1}
            initial={{ opacity: 0, y: 10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.985 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-gn-border bg-gn-surface shadow-2xl will-change-transform focus:outline-none"
          >
            <button
              type="button"
              onClick={closeExpertModal}
              aria-label="Close expert profile"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-gn-surface/90 text-gn-ink shadow-sm transition-colors hover:bg-gn-canvas"
            >
              <X className="h-5 w-5" strokeWidth={1.75} />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-5">
              <div className="sm:col-span-2 bg-gn-surface-subtle">
                <PlantImage
                  src={activeExpert.img}
                  alt={activeExpert.name}
                  loading="eager"
                  className="h-64 w-full object-cover object-top sm:h-full"
                />
              </div>
              <div className="p-6 sm:col-span-3 sm:p-7">
                <h2 className="font-display text-2xl font-semibold text-gn-ink">
                  {activeExpert.name}
                </h2>
                <p className="mt-1 text-sm font-medium text-gn-spruce">{activeExpert.role}</p>

                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-gn-ink-muted tabular-nums">
                  <span className="inline-flex items-center gap-1 font-semibold text-gn-ink">
                    <Star className="h-3.5 w-3.5 fill-gn-gold text-gn-gold" strokeWidth={1.75} />
                    {activeExpert.rating.toFixed(1)}
                  </span>
                  <span>·</span>
                  <span>{activeExpert.sessionsCompleted}+ sessions</span>
                  <span>·</span>
                  <span>{activeExpert.experience}</span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-gn-ink-muted">
                  {activeExpert.bio}
                </p>

                <div className="mt-5">
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-gn-ink">
                    Specialties
                  </h3>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {activeExpert.specialties.map((item) => (
                      <li
                        key={item}
                        className="inline-flex items-center gap-1 rounded-full bg-gn-eucalyptus px-3 py-1 text-xs font-medium text-gn-forest"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center gap-2 text-xs font-medium text-gn-forest">
                  <Calendar className="h-4 w-4 text-gn-spruce" strokeWidth={1.75} />
                  <span>{activeExpert.availability}</span>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/consultation?expert=${activeExpert.slug}`}
                    onClick={closeExpertModal}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-gn-terracotta px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gn-terracotta-hover"
                  >
                    Book Session
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                </div>
              </div>
            </div>
          </Motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ExpertProfileModal;
