import React from "react";
import Link from "next/link";

const Privacy = () => {
  return (
    <div className="bg-gn-canvas py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-gn-border bg-gn-surface p-7 sm:p-10">
          <h1 className="font-display text-4xl font-semibold text-gn-forest">
            Shipping, Guarantee &amp; Privacy
          </h1>
          <p className="mt-2 text-sm text-gn-ink-muted">Last updated: December 2026</p>

          <div className="mt-8 space-y-7 text-sm leading-relaxed text-gn-ink">
            <section id="shipping" className="scroll-mt-24">
              <h2 className="font-display text-2xl font-semibold text-gn-forest">
                1. Nursery Shipping &amp; Cold-Weather Protection
              </h2>
              <p className="mt-2 text-gn-ink-muted">
                Orders ship Monday through Wednesday so living plants never sit in weekend carrier warehouses. Standard shipping is complimentary on orders of $50 or more ($8 under $50), and Express 2-Day insulated shipping is $16.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-gn-forest">
                2. 30-Day Healthy Arrival Guarantee
              </h2>
              <p className="mt-2 text-gn-ink-muted">
                If your plant arrives damaged, wilted beyond recovery, or with a cracked ceramic pot, contact us within 30 days of delivery with a quick photo and we will ship a replacement at no extra cost.
              </p>
            </section>

            <section id="privacy" className="scroll-mt-24">
              <h2 className="font-display text-2xl font-semibold text-gn-forest">
                3. Data &amp; Account Privacy
              </h2>
              <p className="mt-2 text-gn-ink-muted">
                We collect only the information needed to fulfill plant orders, save your wishlist, and coordinate botanist consultations. We never sell customer email addresses or order histories to third-party brokers.
              </p>
            </section>

            <div className="border-t border-gn-border pt-6">
              <p className="text-xs text-gn-ink-muted">
                Questions about a policy?{" "}
                <Link href="/contact" className="font-semibold text-gn-spruce hover:underline">
                  Reach out to our nursery team
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
