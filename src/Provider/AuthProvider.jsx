"use client";

import React, { createContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth, isFirebaseConfigured } from "../Firebase/firebase.config";

export const AuthContext = createContext(null);

const DEMO_USER_STORAGE_KEY = "greennest:v2:demo-user";
const DEFAULT_DEMO_USER = {
  uid: "demo-member-01",
  displayName: "Amina Rahman",
  email: "amina.demo@greennest.shop",
  photoURL:
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
  isDemo: true,
};

const googleProvider =
  typeof window !== "undefined" && isFirebaseConfigured ? new GoogleAuthProvider() : null;

function readStoredDemoUser() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(DEMO_USER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === "object" &&
      typeof parsed.uid === "string" &&
      parsed.uid.length > 0 &&
      typeof parsed.email === "string" &&
      parsed.email.length > 0
    ) {
      return { ...parsed, isDemo: true };
    }
    return null;
  } catch {
    return null;
  }
}

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [, setProfileRevision] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      const timer = window.setTimeout(() => {
        setUser(readStoredDemoUser());
        setLoading(false);
      }, 0);
      return () => window.clearTimeout(timer);
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        setUser(readStoredDemoUser());
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signInDemo = async () => {
    const existing = readStoredDemoUser() || DEFAULT_DEMO_USER;
    try {
      window.localStorage.setItem(DEMO_USER_STORAGE_KEY, JSON.stringify(existing));
    } catch {
      // Ignore storage quota errors
    }
    setUser(existing);
    setLoading(false);
    return { user: existing };
  };

  const createUser = async (email, password) => {
    if (!auth) {
      throw Object.assign(
        new Error("Firebase is not configured. Use Demo Account to explore."),
        { code: "auth/not-configured" }
      );
    }
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const signIn = async (email, password) => {
    if (!auth) {
      throw Object.assign(
        new Error("Firebase is not configured. Use Demo Account to explore."),
        { code: "auth/not-configured" }
      );
    }
    return signInWithEmailAndPassword(auth, email, password);
  };

  const handleGoogleSignIn = async () => {
    if (!auth || !googleProvider) {
      throw Object.assign(new Error("Firebase Google Sign-In is not configured."), {
        code: "auth/not-configured",
      });
    }
    return signInWithPopup(auth, googleProvider);
  };

  const updateUser = async (updateData) => {
    if (user?.isDemo) {
      const updated = { ...user, ...updateData };
      try {
        window.localStorage.setItem(DEMO_USER_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage errors
      }
      setUser(updated);
      return updated;
    }
    if (!auth?.currentUser) {
      throw new Error("No authenticated user to update.");
    }
    await updateProfile(auth.currentUser, updateData);
    setUser(auth.currentUser);
    setProfileRevision((rev) => rev + 1);
    return auth.currentUser;
  };

  const resetPassword = async (email) => {
    if (!auth) {
      return { demoSent: true };
    }
    return sendPasswordResetEmail(auth, email);
  };

  const logOut = async () => {
    try {
      window.localStorage.removeItem(DEMO_USER_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    if (auth && auth.currentUser) {
      await signOut(auth);
    }
    setUser(null);
  };

  const authData = {
    user,
    setUser,
    isDemoUser: Boolean(user?.isDemo),
    authAvailable: Boolean(auth),
    loading,
    setLoading,
    createUser,
    signIn,
    signInDemo,
    handleGoogleSignIn,
    logOut,
    updateUser,
    resetPassword,
  };

  return <AuthContext.Provider value={authData}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
