"use client";

import React, { useContext, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import { AuthContext } from "../Provider/AuthProvider";
import PlantImage from "../Components/PlantImage";

const Register = () => {
  const { createUser, updateUser, handleGoogleSignIn, signInDemo, authAvailable } =
    useContext(AuthContext);
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photo, setPhoto] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const hasMinLen = password.length >= 6;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (!hasMinLen || !hasUpper || !hasLower) {
      setError("Please meet all three password requirements below.");
      return;
    }

    setSubmitting(true);
    try {
      await createUser(email.trim(), password);
      await updateUser({
        displayName: name.trim(),
        photoURL: photo.trim(),
      });
      toast.success("Account created — welcome to GreenNest!");
      router.replace("/profile");
    } catch (err) {
      if (err.code === "auth/email-already-in-use") {
        setError("An account with this email already exists. Try signing in instead.");
      } else if (err.code === "auth/not-configured") {
        setError("Firebase is not configured here. Use Demo Account below to explore.");
      } else {
        setError("Could not create account. Please check your details and try again.");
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
      toast.success("Signed up with Google");
      router.replace("/profile");
    } catch (err) {
      if (err.code !== "auth/popup-closed-by-user") {
        setError("Google sign-up unavailable right now.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemo = async () => {
    await signInDemo();
    toast.success("Signed in with Demo Account");
    router.replace("/profile");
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
            src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=900&q=80"
            alt="Botanical studio seedlings"
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div className="relative z-10 flex h-full flex-col justify-end bg-gradient-to-t from-gn-forest via-gn-forest/45 to-transparent p-7 text-white">
            <h2 className="font-display text-2xl font-semibold leading-snug">
              Start your indoor sanctuary with a personal plant care dashboard.
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-white/80">
              Save favorite plants, manage orders, and keep notes from every botanist consultation.
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-7 lg:col-span-7">
          <h1 className="font-display text-2xl font-semibold text-gn-forest sm:text-3xl">
            Create your account
          </h1>
          <p className="mt-1 text-xs text-gn-ink-muted sm:text-sm">
            Join GreenNest in under a minute, or explore immediately with a Demo Account.
          </p>

          <form onSubmit={handleRegister} className="mt-4 space-y-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="reg-name" className="block text-xs font-semibold text-gn-ink">
                  Full name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Your name"
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-gn-border bg-gn-canvas px-4 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="reg-email" className="block text-xs font-semibold text-gn-ink">
                  Email address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@example.com"
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-gn-border bg-gn-canvas px-4 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="reg-photo" className="block text-xs font-semibold text-gn-ink">
                Avatar photo URL (optional)
              </label>
              <input
                id="reg-photo"
                type="url"
                value={photo}
                onChange={(e) => setPhoto(e.target.value)}
                placeholder="https://example.com/photo.jpg"
                className="mt-1 min-h-[42px] w-full rounded-xl border border-gn-border bg-gn-canvas px-4 text-sm text-gn-ink focus:border-gn-spruce focus:bg-gn-surface focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="reg-password" className="block text-xs font-semibold text-gn-ink">
                Password
              </label>
              <div className="relative mt-1">
                <input
                  id="reg-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  required
                  placeholder="Create a strong password"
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

              <ul className="mt-2 flex flex-wrap gap-3 text-xs">
                <li className={`inline-flex items-center gap-1 ${hasMinLen ? "text-gn-spruce font-semibold" : "text-gn-ink-muted"}`}>
                  <Check className="h-3.5 w-3.5" /> 6+ characters
                </li>
                <li className={`inline-flex items-center gap-1 ${hasUpper ? "text-gn-spruce font-semibold" : "text-gn-ink-muted"}`}>
                  <Check className="h-3.5 w-3.5" /> 1 uppercase
                </li>
                <li className={`inline-flex items-center gap-1 ${hasLower ? "text-gn-spruce font-semibold" : "text-gn-ink-muted"}`}>
                  <Check className="h-3.5 w-3.5" /> 1 lowercase
                </li>
              </ul>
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
              {submitting ? "Creating account..." : "Create Account"}
            </button>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {authAvailable && (
                <button
                  type="button"
                  onClick={handleGoogle}
                  disabled={submitting}
                  className="flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-gn-border bg-gn-surface px-4 text-xs font-semibold text-gn-ink hover:bg-gn-canvas"
                >
                  <svg width="15" height="15" viewBox="0 0 512 512" aria-hidden="true">
                    <path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341" />
                    <path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57" />
                    <path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73" />
                    <path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55" />
                  </svg>
                  Sign up with Google
                </button>
              )}
              <button
                type="button"
                onClick={handleDemo}
                className={`min-h-[42px] rounded-full border border-gn-spruce/30 bg-gn-eucalyptus/60 px-4 text-xs font-semibold text-gn-forest hover:bg-gn-eucalyptus ${
                  !authAvailable ? "sm:col-span-2" : ""
                }`}
              >
                Try Demo Account
              </button>
            </div>
          </form>

          <p className="mt-4 text-center text-xs text-gn-ink-muted sm:text-sm">
            Already have an account?{" "}
            <Link href="/auth/login" className="font-semibold text-gn-forest hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
