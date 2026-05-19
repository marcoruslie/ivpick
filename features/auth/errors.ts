/**
 * Maps raw Supabase auth error messages to friendly human-readable text.
 */
export function friendlyAuthError(error: { message?: string } | null | unknown): string {
  if (!error) return "An unexpected error occurred. Please try again.";

  const msg =
    typeof error === "object" && error !== null && "message" in error
      ? String((error as { message?: string }).message ?? "")
      : String(error);

  const lower = msg.toLowerCase();

  if (lower.includes("invalid login credentials") || lower.includes("invalid credentials")) {
    return "Wrong email or password. Please try again.";
  }
  if (lower.includes("email not confirmed")) {
    return "Please confirm your email address before signing in.";
  }
  if (lower.includes("user already registered") || lower.includes("already been registered")) {
    return "An account with this email already exists. Try logging in instead.";
  }
  if (lower.includes("password should be at least")) {
    return "Password must be at least 8 characters long.";
  }
  if (lower.includes("rate limit") || lower.includes("too many requests")) {
    return "Too many attempts. Please wait a moment and try again.";
  }
  if (lower.includes("network") || lower.includes("fetch")) {
    return "Network error. Please check your connection and try again.";
  }
  if (lower.includes("token has expired") || lower.includes("expired")) {
    return "This link has expired. Please request a new one.";
  }
  if (lower.includes("same password")) {
    return "Your new password must be different from your current password.";
  }

  // Return the original message if no mapping found, capitalised
  if (msg) {
    return msg.charAt(0).toUpperCase() + msg.slice(1);
  }

  return "An unexpected error occurred. Please try again.";
}
