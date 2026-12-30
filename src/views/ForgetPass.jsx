"use client";

import React, { useContext, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Loader2, Mail } from "lucide-react";
import { toast } from "react-toastify";
import { AuthContext } from "../Provider/AuthProvider";

function safeDecodeEmail(raw) {
  if (!raw) return "";
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

const ForgetPass = ({ initialEmail = "" }) => {
  const { resetPassword } = useContext(AuthContext);

  const [email, setEmail] = useState(() => safeDecodeEmail(initialEmail));
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await resetPassword(email.trim());
      setSent(true);
      toast.success("Password reset instructions sent.");
    } catch {
      setError("Unable to send reset email. Double-check the address or try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-md px-4 py-4">
      <div className="mb-3">
        <Link
          href="/"
          className="inline-flex min-h-[36px] items-center gap-2 rounded-full border border-gn-border bg-gn-surface px-4 py-1.5 text-xs font-semibold text-gn-forest shadow-xs transition-colors hover:border-gn-spruce/40 hover:bg-gn-eucalyptus/60"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
          Back to Home
        </Link>
      </div>
      <div className="rounded-3xl border border-gn-border bg-gn-surface p-7 shadow-sm sm:p-8">
        <Link
          href="/auth/login"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gn-spruce hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
          Back to Sign In
        </Link>

        <h1 className="mt-4 font-display text-3xl font-semibold text-gn-forest">
          Reset your password
        </h1>

        {sent ? (
          <div className="mt-6 rounded-2xl bg-gn-eucalyptus/70 p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gn-forest" strokeWidth={1.75} />
              <div>
                <p className="text-sm font-semibold text-gn-forest">Check your inbox</p>
                <p className="mt-1 text-xs leading-relaxed text-gn-ink-muted">
                  If an account exists for <strong>{email}</strong>, a password reset link is on its way.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <>
            <p className="mt-2 text-sm text-gn-ink-muted">
              Enter the email linked to your GreenNest account and we’ll send a secure reset link.
            </p>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="reset-email" className="flex items-center gap-1.5 text-xs font-semibold text-gn-ink">
                  <Mail className="h-3.5 w-3.5 text-gn-spruce" strokeWidth={1.75} />
                  Email address
                </label>
                <input
                  id="reset-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  required
                  placeholder="you@example.com"
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-gn-border bg-gn-canvas px-4 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                />
              </div>

              {error && <p className="text-xs font-medium text-gn-error">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gn-forest py-3 text-sm font-semibold text-white hover:bg-gn-spruce disabled:opacity-60"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />}
                {submitting ? "Sending..." : "Send Reset Link"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default ForgetPass;
