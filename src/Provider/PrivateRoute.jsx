"use client";

import React, { useContext, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AuthContext } from "./AuthProvider";
import { DashboardSkeleton } from "../Components/Skeletons";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const router = useRouter();
  const pathname = usePathname();

  const isAuthenticated = Boolean(user && (user.email || user.uid));

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      const nextParam = pathname ? `?next=${encodeURIComponent(pathname)}` : "";
      router.replace(`/auth/login${nextParam}`);
    }
  }, [loading, isAuthenticated, pathname, router]);

  if (loading || !isAuthenticated) {
    return <DashboardSkeleton />;
  }

  return children;
};

export default PrivateRoute;
