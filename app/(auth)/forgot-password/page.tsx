import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/features/auth/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Reset Password — Affiliate Show Off",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
