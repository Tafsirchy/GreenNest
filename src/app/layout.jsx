import React from "react";
import "./globals.css";
import Providers from "./providers";
import AppChrome from "../Components/AppChrome";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "GreenNest — Indoor Plants & Botanical Care",
    template: "%s | GreenNest",
  },
  description:
    "Curated nursery-grown indoor plants, kiln-fired ceramic planters, interactive plant care diagnostics, and 1-on-1 botanist consultations.",
  icons: {
    icon: "/green-house.png",
  },
  openGraph: {
    title: "GreenNest — Indoor Plants & Botanical Care",
    description:
      "Nursery-acclimated houseplants paired with handcrafted ceramic planters and live botanist support.",
    type: "website",
    siteName: "GreenNest",
  },
};

export const viewport = {
  themeColor: "#123524",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Spectral:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-gn-canvas text-gn-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-gn-forest focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Providers>
          <AppChrome>{children}</AppChrome>
        </Providers>
      </body>
    </html>
  );
}
