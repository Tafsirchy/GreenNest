"use client";

import React, { useState } from "react";
import { CheckCircle2, Clock, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "react-toastify";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", topic: "Order & Shipping", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!form.name.trim() || !form.email.includes("@") || form.message.trim().length < 10) {
      toast.error("Please fill out your name, valid email, and a short message.");
      return;
    }
    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 450));
    setSubmitting(false);
    setSubmitted(true);
    toast.success("Message received! Our nursery team will reply within 1 business day.");
  };

  return (
    <div className="bg-gn-canvas py-12 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="font-display text-4xl font-semibold text-gn-forest sm:text-5xl">
            Contact the nursery
          </h1>
          <p className="mt-2 text-sm text-gn-ink-muted sm:text-base">
            Questions about an order, corporate plant installations, or wholesale nursery partnerships? We read and answer every note.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-3xl border border-gn-border bg-gn-forest p-7 text-white">
              <h2 className="font-display text-2xl font-semibold">Greenhouse Studio</h2>
              <p className="mt-2 text-sm text-white/75">
                Walk-in visits welcome for planter pairings and repotting assistance.
              </p>

              <ul className="mt-6 space-y-4 text-sm text-white/90">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gn-eucalyptus" strokeWidth={1.75} />
                  <span>412 Botanical Row, Suite B · Greenhouse District</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gn-eucalyptus" strokeWidth={1.75} />
                  <span>Monday – Saturday, 9:00 AM – 7:00 PM</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gn-eucalyptus" strokeWidth={1.75} />
                  <span>care@greennest.shop</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gn-eucalyptus" strokeWidth={1.75} />
                  <span className="tabular-nums">+1 (555) 390-4120</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="rounded-3xl border border-gn-border bg-gn-surface p-7 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gn-eucalyptus text-gn-forest">
                  <CheckCircle2 className="h-7 w-7" strokeWidth={1.75} />
                </div>
                <h2 className="mt-4 font-display text-3xl font-semibold text-gn-forest">
                  Thanks for reaching out
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-gn-ink-muted">
                  We received your note from <strong>{form.email}</strong> and will follow up within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", email: "", topic: "Order & Shipping", message: "" });
                  }}
                  className="mt-6 rounded-full bg-gn-forest px-6 py-2.5 text-sm font-semibold text-white hover:bg-gn-spruce"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-gn-ink">Send a message</h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-gn-ink">
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Full name"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-gn-border bg-gn-canvas px-4 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-gn-ink">
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="you@example.com"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-gn-border bg-gn-canvas px-4 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-xs font-semibold text-gn-ink">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={form.topic}
                    onChange={(e) => setForm((p) => ({ ...p, topic: e.target.value }))}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-gn-border bg-gn-canvas px-4 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                  >
                    <option>Order &amp; Shipping</option>
                    <option>Plant Care Question</option>
                    <option>Corporate &amp; Interior Styling</option>
                    <option>Partnership / Wholesale</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-msg" className="block text-xs font-semibold text-gn-ink">
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    placeholder="How can our nursery help?"
                    className="mt-1.5 w-full rounded-xl border border-gn-border bg-gn-canvas p-3.5 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  aria-busy={submitting}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gn-terracotta py-3 text-sm font-semibold text-white hover:bg-gn-terracotta-hover disabled:opacity-70"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />}
                  {submitting ? "Sending message..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
