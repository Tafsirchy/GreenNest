import React from "react";
import PrivateRoute from "@/Provider/PrivateRoute";
import MyProfile from "@/views/MyProfile";

export const metadata = {
  title: "Account Dashboard",
  description: "Manage your GreenNest profile, orders, botanist consultations, and wishlist.",
};

export default function ProfilePage() {
  return (
    <PrivateRoute>
      <MyProfile />
    </PrivateRoute>
  );
}
