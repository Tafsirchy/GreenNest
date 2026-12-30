"use client";

import React, { useContext, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, Loader2, Sparkles } from "lucide-react";
import { toast } from "react-toastify";
import { AuthContext } from "../Provider/AuthProvider";
import PlantImage from "../Components/PlantImage";

const Login = () => {
  const { signIn, signInDemo, handleGoogleSignIn, authAvailable } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const searchParams = useSearchParams();
  const router = useRouter();
  const nextPath = searchParams.get("next");
  const destination = nextPath && nextPath.startsWith("/") ? nextPath : "/profile";

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await signIn(email.trim(), password);
      toast.success("Welcome back to GreenNest");
      router.replace(destination);
    } catch (err) {
      if (
        err.code === "auth/invalid-credential" ||
        err.code === "auth/wrong-password" ||
        err.code === "auth/user-not-found"
      ) {
        setError("Email or password did not match. Try again or use Demo Account below.");
      } else if (err.code === "auth/invalid-email") {
        setError("Please enter a valid email format.");
      } else if (err.code === "auth/not-configured") {
        setError("Firebase keys are not set in this environment. Use the Demo Account button below.");
      } else {
        setError("Unable to sign in right now. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    setError("");
    setSubmitting(true);
    try {
      await handleGoogleSignIn();
      toast.success("Signed in with Google");
      router.replace(destination);
    } catch (err) {
      if (err.code !== "auth/popup-closed-by-user") {
        setError("Google sign-in unavailable here. You can explore instantly with Demo Account.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemo = async () => {
    setSubmitting(true);
    try {
      await signInDemo();
      toast.success("Signed in as Demo Member (Amina Rahman)");
      router.replace(destination);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-4 sm:px-6 lg:py-5">
      <div className="mb-3">
        <Link
          href="/"
          className="inline-flex min-h-[36px] items-center gap-2 rounded-full border border-gn-border bg-gn-surface px-4 py-1.5 text-xs font-semibold text-gn-forest shadow-xs transition-colors hover:border-gn-spruce/40 hover:bg-gn-eucalyptus/60"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
          Back to Home
        </Link>
      </div>
      <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-gn-border bg-gn-surface shadow-sm lg:grid-cols-12">
        <div className="relative hidden overflow-hidden bg-gn-forest lg:col-span-5 lg:block">
          <PlantImage
            src="https://images.unsplash.com/photo-1466781783364-36c955e42a7f?auto=format&fit=crop&w=900&q=80"
            alt="Greenhouse foliage"
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div className="relative z-10 flex h-full flex-col justify-end bg-gradient-to-t from-gn-forest via-gn-forest/45 to-transparent p-7 text-white">
            <h2 className="font-display text-2xl font-semibold leading-snug">
              Track your plants, orders, and botanist sessions in one calm place.
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-white/80">
              Any items in your guest cart or wishlist automatically merge into your account when you sign in.
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-7 lg:col-span-7">
          <h1 className="font-display text-2xl font-semibold text-gn-forest sm:text-3xl">
            Sign in to GreenNest
          </h1>
          <p className="mt-1 text-xs text-gn-ink-muted sm:text-sm">
            Access your orders, scheduled botanist calls, and saved plants.
          </p>

          {/* Instant Demo Account CTA for frictionless commercial evaluation */}
          <div className="mt-4 rounded-2xl border border-gn-spruce/25 bg-gn-eucalyptus/65 px-4 py-3">
            <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-2.5">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gn-spruce" strokeWidth={1.75} />
                <div>
                  <p className="text-sm font-semibold text-gn-forest">Instant Demo Access</p>
                  <p className="text-xs text-gn-ink-muted">
                    Explore dashboard, orders &amp; reviews in one click.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleDemo}
                disabled={submitting}
                className="shrink-0 rounded-full bg-gn-forest px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-gn-spruce"
              >
                Try Demo
              </button>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-4 space-y-3">
            <div>
              <label htmlFor="login-email" className="block text-xs font-semibold text-gn-ink">
                Email address
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                required
                placeholder="you@example.com"
                className="mt-1 min-h-[42px] w-full rounded-xl border border-gn-border bg-gn-canvas px-4 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="login-password" className="block text-xs font-semibold text-gn-ink">
                  Password
                </label>
                <Link
                  href={email ? `/forgetPass/${encodeURIComponent(email)}` : "/forgetPass"}
                  className="text-xs font-semibold text-gn-spruce hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative mt-1">
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  required
                  placeholder="Enter your password"
                  className="min-h-[42px] w-full rounded-xl border border-gn-border bg-gn-canvas pl-4 pr-12 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-gn-ink-muted hover:text-gn-ink"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="rounded-xl bg-gn-error-bg px-4 py-2 text-xs font-medium text-gn-error">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              aria-busy={submitting}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-gn-terracotta py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gn-terracotta-hover disabled:opacity-60"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />}
              {submitting ? "Signing in..." : "Sign In"}
            </button>

            {authAvailable && (
              <button
                type="button"
                onClick={handleGoogle}
                disabled={submitting}
                className="flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-full border border-gn-border bg-gn-surface py-2.5 text-sm font-semibold text-gn-ink transition-colors hover:bg-gn-canvas"
              >
                <svg width="16" height="16" viewBox="0 0 512 512" aria-hidden="true">
                  <path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341" />
                  <path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57" />
                  <path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73" />
                  <path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55" />
                </svg>
                Continue with Google
              </button>
            )}
          </form>

          <p className="mt-4 text-center text-xs text-gn-ink-muted sm:text-sm">
            New to GreenNest?{" "}
            <Link href="/auth/register" className="font-semibold text-gn-forest hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
