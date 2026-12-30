import React, { Suspense } from "react";
import Login from "@/views/Login";
import { AuthCardSkeleton } from "@/Components/Skeletons";

export const metadata = {
  title: "Sign In",
  description: "Sign in to GreenNest or explore instantly with a 1-click Demo Account.",
};

export default function LoginPage() {
  return (
    <Suspense fallback={<AuthCardSkeleton />}>
      <Login />
    </Suspense>
  );
}
