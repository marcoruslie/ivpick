import type { Metadata } from "next";
import { ResetPasswordForm } from "@/features/auth/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Set New Password — Affiliate Show Off",
};

export default function ResetPasswordPage() {
  return <ResetPasswordForm />;
}
