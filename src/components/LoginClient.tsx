"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  UserCheck,
  X,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { GoogleIcon } from "@/components/GoogleIcon";
import { Navbar } from "@/components/Navbar";
import { useSeyal } from "@/components/SeyalProvider";
import {
  forgotPasswordSchema,
  loginSchema,
  type UserRole,
} from "@/lib/validation";

interface FieldErrors {
  email?: string[];
  password?: string[];
}

export function LoginClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    isPreviewAccount,
    setActiveRole,
    myFreelancer,
    isLoggedIn,
    signOutToFreshMode,
    enableLoggedInPreview,
  } = useSeyal();

  const initialRole: UserRole =
    searchParams.get("role") === "freelancer" ? "freelancer" : "client";

  const [role, setRole] = useState<UserRole>(initialRole);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});

  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetError, setResetError] = useState("");
  const [resetSent, setResetSent] = useState(false);

  const isFreelancer = role === "freelancer";
  const accent = isFreelancer ? "teal" : "navy";

  const navigateAfterAuth = (selectedRole: UserRole) => {
    setActiveRole(selectedRole);
    enableLoggedInPreview(selectedRole);
    if (selectedRole === "freelancer") {
      router.push(
        myFreelancer?.assessmentCompleted
          ? "/freelancer/dashboard"
          : "/freelancer/onboarding"
      );
    } else {
      router.push("/client/dashboard");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const parsed = loginSchema.safeParse({
      email,
      password,
      role,
      rememberMe,
    });

    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors);
      return;
    }

    navigateAfterAuth(role);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResetError("");
    const parsed = forgotPasswordSchema.safeParse({ email: resetEmail });
    if (!parsed.success) {
      setResetError(
        parsed.error.flatten().fieldErrors.email?.[0] ||
          "Please enter a valid email."
      );
      return;
    }
    setResetSent(true);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar variant="login" accent={accent} />

      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6">
        <div className="w-full max-w-lg rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] p-6 shadow-[4px_4px_0_#EADCC8] sm:p-8">
          <div
            className="grid grid-cols-2 gap-2 rounded-sm border border-[#2E2E2E] bg-[#EADCC8] p-1"
            role="tablist"
            aria-label="Select account type"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!isFreelancer}
              onClick={() => setRole("client")}
              className={`inline-flex items-center justify-center gap-2 rounded-sm px-3 py-2.5 text-xs font-bold transition sm:text-sm ${
                !isFreelancer
                  ? "bg-[#2E2E2E] text-[#F7F2E8]"
                  : "text-[#2E2E2E]/75 hover:text-[#2E2E2E]"
              }`}
            >
              <Briefcase className="h-4 w-4" />
              Client Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isFreelancer}
              onClick={() => setRole("freelancer")}
              className={`inline-flex items-center justify-center gap-2 rounded-sm px-3 py-2.5 text-xs font-bold transition sm:text-sm ${
                isFreelancer
                  ? "bg-[#D98B6B] text-[#2E2E2E] border border-[#2E2E2E]"
                  : "text-[#2E2E2E]/75 hover:text-[#2E2E2E]"
              }`}
            >
              <UserCheck className="h-4 w-4" />
              Freelancer Login
            </button>
          </div>

          <div className="mt-6 text-center">
            <h1 className="font-display text-2xl font-bold tracking-tight text-[#2E2E2E] sm:text-3xl">
              {isFreelancer
                ? "Freelancer Sign In"
                : "Welcome Back — Client Sign In"}
            </h1>
            <p className="mt-1.5 text-sm text-[#2E2E2E]/70">
              {isFreelancer
                ? "Access your skill assessment, intro pitch, earnings, and client chat."
                : "Search top-rated freelancers by voice or area, chat, and manage payments."}
            </p>
          </div>

          {isPreviewAccount && isLoggedIn ? (
            <div className="mt-6 rounded-sm border border-[#4B5D44] bg-[#E7EDE4] p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#4B5D44]" />
              <h2 className="font-display mt-3 text-lg font-bold text-[#2E2E2E]">
                Signed in as Raghavi M
              </h2>
              <p className="mt-1 text-xs text-[#2E2E2E]/75">
                raghavi@seyal.in &bull; Account created &amp; active (temporary preview)
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                <Link
                  href="/client/dashboard?account=preview"
                  className="editorial-btn-primary inline-flex items-center gap-1.5 rounded-sm px-4 py-2 text-xs font-bold"
                >
                  Client Hub <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/freelancer/dashboard?account=preview"
                  className="editorial-btn-terracotta inline-flex items-center gap-1.5 rounded-sm px-4 py-2 text-xs font-bold"
                >
                  Freelancer Dashboard <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={signOutToFreshMode}
                  className="rounded-sm border border-[#2E2E2E] bg-white px-4 py-2 text-xs font-bold text-[#2E2E2E] hover:bg-[#EADCC8]"
                >
                  Show Normal Login Form
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-bold uppercase tracking-wide text-[#2E2E2E]"
              >
                Email
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2E2E2E]/45" />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="user@example.com"
                  className={`w-full rounded-sm border bg-white py-3 pl-10 pr-4 text-sm text-[#2E2E2E] placeholder:text-[#2E2E2E]/45 focus:outline-none ${
                    errors.email
                      ? "border-[#A84E32]"
                      : isFreelancer
                        ? "border-[#2E2E2E] focus:border-[#4B5D44]"
                        : "border-[#2E2E2E] focus:border-[#A84E32]"
                  }`}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs font-medium text-[#A84E32]">
                  {errors.email[0]}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-bold uppercase tracking-wide text-[#2E2E2E]"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2E2E2E]/45" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full rounded-sm border bg-white py-3 pl-10 pr-11 text-sm text-[#2E2E2E] placeholder:text-[#2E2E2E]/45 focus:outline-none ${
                    errors.password
                      ? "border-[#A84E32]"
                      : isFreelancer
                        ? "border-[#2E2E2E] focus:border-[#4B5D44]"
                        : "border-[#2E2E2E] focus:border-[#A84E32]"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-sm p-1 text-[#2E2E2E]/50 hover:text-[#2E2E2E]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs font-medium text-[#A84E32]">
                  {errors.password[0]}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between pt-1 text-xs sm:text-sm">
              <label className="inline-flex cursor-pointer items-center gap-2 text-[#2E2E2E]/75">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className={`h-4 w-4 rounded-sm ${
                    isFreelancer ? "accent-[#4B5D44]" : "accent-[#2E2E2E]"
                  }`}
                />
                Remember me
              </label>

              <button
                type="button"
                onClick={() => {
                  setResetEmail(email);
                  setResetError("");
                  setResetSent(false);
                  setForgotOpen(true);
                }}
                className="font-bold text-[#A84E32] hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <div className="grid gap-3 pt-2 sm:grid-cols-2">
              <button
                type="submit"
                className={`inline-flex items-center justify-center rounded-sm px-5 py-3 text-sm font-bold transition ${
                  isFreelancer
                    ? "editorial-btn-terracotta"
                    : "editorial-btn-primary"
                }`}
              >
                Sign In
              </button>

              <button
                type="button"
                onClick={() => navigateAfterAuth(role)}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#2E2E2E] bg-white px-4 py-3 text-sm font-bold text-[#2E2E2E] transition hover:bg-[#EADCC8]"
              >
                <GoogleIcon />
                Continue with Google
              </button>
            </div>
          </form>
          )}

          <p className="mt-6 border-t border-[#2E2E2E]/20 pt-5 text-center text-xs text-[#2E2E2E]/75 sm:text-sm">
            New to SEYAL?{" "}
            <Link
              href={
                isFreelancer
                  ? "/register?role=freelancer"
                  : "/register?role=client"
              }
              className="font-bold text-[#A84E32] hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </main>

      {forgotOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E2E2E]/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="forgot-password-title"
        >
          <div className="w-full max-w-md rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] p-6 shadow-[4px_4px_0_#D98B6B]">
            <div className="flex items-center justify-between">
              <h2
                id="forgot-password-title"
                className="font-display text-lg font-bold text-[#2E2E2E]"
              >
                Reset password
              </h2>
              <button
                type="button"
                onClick={() => setForgotOpen(false)}
                aria-label="Close modal"
                className="rounded-sm p-1 text-[#2E2E2E]/60 hover:bg-[#EADCC8]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {resetSent ? (
              <div className="mt-4 rounded-sm border border-[#4B5D44] bg-[#E7EDE4] p-4 text-sm text-[#2E3B2A]">
                <p className="font-bold">Reset link sent</p>
                <p className="mt-1 text-xs">
                  Recovery instructions sent to{" "}
                  <span className="font-bold">{resetEmail}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => setForgotOpen(false)}
                  className="editorial-btn-primary mt-4 w-full rounded-sm py-2.5 text-xs font-bold"
                >
                  Back to Login
                </button>
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="mt-4 space-y-4">
                <div>
                  <label
                    htmlFor="reset-email"
                    className="block text-xs font-bold uppercase tracking-wide text-[#2E2E2E]"
                  >
                    Account Email
                  </label>
                  <input
                    id="reset-email"
                    type="email"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="user@example.com"
                    className="mt-1.5 w-full rounded-sm border border-[#2E2E2E] bg-white px-3.5 py-2.5 text-sm text-[#2E2E2E] focus:outline-none"
                  />
                  {resetError && (
                    <p className="mt-1 text-xs font-medium text-[#A84E32]">
                      {resetError}
                    </p>
                  )}
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setForgotOpen(false)}
                    className="rounded-sm border border-[#2E2E2E] bg-white px-4 py-2 text-xs font-bold text-[#2E2E2E] hover:bg-[#EADCC8]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="editorial-btn-primary rounded-sm px-4 py-2 text-xs font-bold"
                  >
                    Send Reset Link
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
