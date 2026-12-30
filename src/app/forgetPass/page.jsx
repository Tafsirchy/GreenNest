import React from "react";
import ForgetPass from "@/views/ForgetPass";

export const metadata = {
  title: "Reset Password",
  description: "Request a password reset link for your GreenNest account.",
};

export default function ForgetPassPage() {
  return <ForgetPass initialEmail="" />;
}
