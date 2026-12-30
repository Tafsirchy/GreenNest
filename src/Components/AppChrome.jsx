"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";
import ExpertProfileModal from "./ExpertProfileModal";

const AUTH_PREFIXES = ["/auth", "/forgetPass"];

export default function AppChrome({ children }) {
  const pathname = usePathname();
  const isAuthPage = AUTH_PREFIXES.some(
    (prefix) => pathname === prefix || pathname?.startsWith(`${prefix}/`)
  );

  if (isAuthPage) {
    return (
      <main
        id="main-content"
        className="flex min-h-dvh flex-1 flex-col justify-center overflow-x-clip lg:h-dvh lg:overflow-y-auto"
      >
        {children}
      </main>
    );
  }

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <CartDrawer />
      <ExpertProfileModal />
    </>
  );
}
