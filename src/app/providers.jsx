"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AuthProvider from "../Provider/AuthProvider";
import { StoreProvider } from "../Provider/StoreProvider";

export default function Providers({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <StoreProvider>
          {children}
          <ToastContainer
            position="bottom-right"
            autoClose={2800}
            hideProgressBar
            newestOnTop
            closeOnClick
            pauseOnHover
            theme="light"
          />
        </StoreProvider>
      </AuthProvider>
    </MotionConfig>
  );
}
