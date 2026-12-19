"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  X,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { GoogleIcon } from "@/components/GoogleIcon";
import { Navbar } from "@/components/Navbar";
import { useSeyal } from "@/components/SeyalProvider";
import { registerSchema, type UserRole } from "@/lib/validation";

interface RegisterErrors {
  fullName?: string[];
  email?: string[];
  password?: string[];
  confirmPassword?: string[];
  acceptTerms?: string[];
}

export function RegisterClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    isPreviewAccount,
    isLoggedIn,
    signOutToFreshMode,
    setActiveRole,
    updateClientProfile,
  } = useSeyal();

  const initialRole: UserRole =
    searchParams.get("role") === "freelancer" ? "freelancer" : "client";

  const [role, setRole] = useState<UserRole>(initialRole);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [termsOpen, setTermsOpen] = useState(false);

  const isFreelancer = role === "freelancer";
  const accent = isFreelancer ? "teal" : "navy";

  const completeRegistration = (nameVal: string, emailVal: string) => {
    setActiveRole(role);
    if (role === "freelancer") {
      const q = new URLSearchParams({
        name: nameVal || "New Freelancer",
        email: emailVal || "freelancer@seyal.in",
      });
      router.push(`/freelancer/onboarding?${q.toString()}`);
    } else {
      updateClientProfile({
        name: nameVal || "Client",
        email: emailVal || "client@seyal.in",
      });
      router.push("/client/dashboard?setup=1");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const parsed = registerSchema.safeParse({
      fullName,
      email,
      password,
      confirmPassword,
      role,
      acceptTerms,
    });

    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors);
      return;
    }

    completeRegistration(parsed.data.fullName, parsed.data.email);
  };

  return (
    <div className="flex min-h-screen flex-col ">
      <Navbar variant="register" accent={accent} />

      <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6 lg:py-14">
        <div className="mx-auto grid w-full max-w-5xl gap-8 lg:grid-cols-12 lg:items-center">
          <aside className="order-2 lg:order-1 lg:col-span-5">
            <div
              className={`rounded-sm border border-[#2E2E2E] p-7 shadow-[4px_4px_0_#2E2E2E] transition-colors ${
                isFreelancer
                  ? "bg-[#A7B89F] text-[#2E2E2E]"
                  : "bg-[#EADCC8] text-[#2E2E2E]"
              }`}
            >
              <span className="inline-flex rounded-full border border-[#2E2E2E] bg-[#FBF8F1] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#2E2E2E]">
                {isFreelancer ? "Freelancer Onboarding" : "Client Onboarding"}
              </span>
              <h2 className="font-display mt-4 text-2xl font-bold leading-snug text-[#2E2E2E]">
                {isFreelancer
                  ? "Verify your skills, upload an intro pitch, and unlock work."
                  : "Find top-rated local or remote freelancers in seconds."}
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-[#2E2E2E]/85">
                {(isFreelancer
                  ? [
                      "Select College Student, Fresher, or Experienced level",
                      "Upload an Instagram-style intro video pitch",
                      "Complete a 10-question skill quiz for your ★ rating",
                      "Unlock earnings, clients & payout dashboard",
                    ]
                  : [
                      "Set your requirements & preferred location/area",
                      "Use Voice Smart Search with auto-correction",
                      "Compare assessed ★ ratings & watch intro videos",
                      "Chat directly and fund milestones safely",
                    ]
                ).map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A84E32]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-[#2E2E2E]/25 pt-4 text-xs text-[#2E2E2E]/80">
                Already have an account?{" "}
                <Link
                  href={
                    isFreelancer ? "/login?role=freelancer" : "/login?role=client"
                  }
                  className="font-bold text-[#A84E32] underline"
                >
                  Log in
                </Link>
              </p>
            </div>
          </aside>

          <section className="order-1 lg:order-2 lg:col-span-7">
            <div className="rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] p-6 shadow-[4px_4px_0_#EADCC8] sm:p-8">
              <div className="text-center">
                <h1 className="font-display text-2xl font-bold tracking-tight text-[#2E2E2E] sm:text-3xl">
                  {isFreelancer
                    ? "Create Your Freelancer Account"
                    : "Create Your Client Account"}
                </h1>
                <p className="mt-1 text-sm text-[#2E2E2E]/70">
                  Pick your role to enter the guided setup.
                </p>
              </div>

              <div
                className="mt-5 grid grid-cols-2 gap-3"
                role="radiogroup"
                aria-label="Account role"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={!isFreelancer}
                  onClick={() => setRole("client")}
                  className={`flex items-center justify-center gap-2 rounded-sm border px-4 py-3 text-sm font-bold transition ${
                    !isFreelancer
                      ? "border-[#2E2E2E] bg-[#2E2E2E] text-[#F7F2E8]"
                      : "border-[#2E2E2E] bg-white text-[#2E2E2E] hover:bg-[#EADCC8]"
                  }`}
                >
                  I&apos;m a Client
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={isFreelancer}
                  onClick={() => setRole("freelancer")}
                  className={`flex items-center justify-center gap-2 rounded-sm border px-4 py-3 text-sm font-bold transition ${
                    isFreelancer
                      ? "border-[#2E2E2E] bg-[#D98B6B] text-[#2E2E2E]"
                      : "border-[#2E2E2E] bg-white text-[#2E2E2E] hover:bg-[#EADCC8]"
                  }`}
                >
                  I&apos;m a Freelancer
                </button>
              </div>

              {isPreviewAccount && isLoggedIn ? (
                <div className="mt-6 rounded-sm border border-[#4B5D44] bg-[#E7EDE4] p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#4B5D44]" />
                  <h2 className="font-display mt-3 text-lg font-bold text-[#2E2E2E]">
                    Account Created for Raghavi M!
                  </h2>
                  <p className="mt-1 text-xs text-[#2E2E2E]/75">
                    raghavi@seyal.in &bull; Ready to explore Client &amp; Freelancer screens (temporary preview)
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                    <Link
                      href="/client/dashboard?account=preview"
                      className="editorial-btn-primary inline-flex items-center gap-1.5 rounded-sm px-4 py-2 text-xs font-bold"
                    >
                      Open Client Hub <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/freelancer/dashboard?account=preview"
                      className="editorial-btn-terracotta inline-flex items-center gap-1.5 rounded-sm px-4 py-2 text-xs font-bold"
                    >
                      Open Freelancer Dashboard <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={signOutToFreshMode}
                      className="rounded-sm border border-[#2E2E2E] bg-white px-4 py-2 text-xs font-bold text-[#2E2E2E] hover:bg-[#EADCC8]"
                    >
                      Show Normal Registration Form
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="reg-fullname"
                    className="block text-xs font-bold uppercase tracking-wide text-[#2E2E2E]"
                  >
                    Full Name
                  </label>
                  <div className="relative mt-1.5">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2E2E2E]/45" />
                    <input
                      id="reg-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your name"
                      className={`w-full rounded-sm border bg-white py-3 pl-10 pr-4 text-sm text-[#2E2E2E] placeholder:text-[#2E2E2E]/45 focus:outline-none ${
                        errors.fullName
                          ? "border-[#A84E32]"
                          : isFreelancer
                            ? "border-[#2E2E2E] focus:border-[#4B5D44]"
                            : "border-[#2E2E2E] focus:border-[#A84E32]"
                      }`}
                    />
                  </div>
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-medium text-[#A84E32]">
                      {errors.fullName[0]}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reg-email"
                    className="block text-xs font-bold uppercase tracking-wide text-[#2E2E2E]"
                  >
                    Email
                  </label>
                  <div className="relative mt-1.5">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2E2E2E]/45" />
                    <input
                      id="reg-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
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

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="reg-password"
                      className="block text-xs font-bold uppercase tracking-wide text-[#2E2E2E]"
                    >
                      Password
                    </label>
                    <div className="relative mt-1.5">
                      <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2E2E2E]/45" />
                      <input
                        id="reg-password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Min 8 chars + number"
                        className={`w-full rounded-sm border bg-white py-3 pl-10 pr-10 text-sm text-[#2E2E2E] placeholder:text-[#2E2E2E]/45 focus:outline-none ${
                          errors.password
                            ? "border-[#A84E32]"
                            : "border-[#2E2E2E]"
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label="Toggle password"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#2E2E2E]/50"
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

                  <div>
                    <label
                      htmlFor="reg-confirm"
                      className="block text-xs font-bold uppercase tracking-wide text-[#2E2E2E]"
                    >
                      Confirm Password
                    </label>
                    <div className="relative mt-1.5">
                      <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2E2E2E]/45" />
                      <input
                        id="reg-confirm"
                        type={showConfirm ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter password"
                        className={`w-full rounded-sm border bg-white py-3 pl-10 pr-10 text-sm text-[#2E2E2E] placeholder:text-[#2E2E2E]/45 focus:outline-none ${
                          errors.confirmPassword
                            ? "border-[#A84E32]"
                            : "border-[#2E2E2E]"
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm((prev) => !prev)}
                        aria-label="Toggle confirm password"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#2E2E2E]/50"
                      >
                        {showConfirm ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    {errors.confirmPassword && (
                      <p className="mt-1 text-xs font-medium text-[#A84E32]">
                        {errors.confirmPassword[0]}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="inline-flex cursor-pointer items-start gap-2.5 text-xs text-[#2E2E2E]/75 sm:text-sm">
                    <input
                      type="checkbox"
                      checked={acceptTerms}
                      onChange={(e) => setAcceptTerms(e.target.checked)}
                      className={`mt-0.5 h-4 w-4 rounded-sm ${
                        isFreelancer ? "accent-[#4B5D44]" : "accent-[#2E2E2E]"
                      }`}
                    />
                    <span>
                      I agree to{" "}
                      <button
                        type="button"
                        onClick={() => setTermsOpen(true)}
                        className="font-bold text-[#A84E32] underline"
                      >
                        Terms of Service &amp; Privacy Policy
                      </button>
                    </span>
                  </label>
                  {errors.acceptTerms && (
                    <p className="mt-1 text-xs font-medium text-[#A84E32]">
                      {errors.acceptTerms[0]}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className={`w-full rounded-sm px-5 py-3 text-sm font-bold transition ${
                    isFreelancer
                      ? "editorial-btn-terracotta"
                      : "editorial-btn-primary"
                  }`}
                >
                  {isFreelancer
                    ? "Continue to Freelancer Setup & Quiz"
                    : "Continue to Client Hub"}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    completeRegistration(
                      fullName || "Raghavi M",
                      email || "raghavi@seyal.in"
                    )
                  }
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-[#2E2E2E] bg-white px-4 py-3 text-sm font-bold text-[#2E2E2E] transition hover:bg-[#EADCC8]"
                >
                  <GoogleIcon />
                  Continue with Google
                </button>
                </form>
              )}
            </div>
          </section>
        </div>
      </main>

      {termsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E2E2E]/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] p-6 shadow-[4px_4px_0_#D98B6B]">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#2E2E2E]">
                Terms &amp; Privacy
              </h2>
              <button
                type="button"
                onClick={() => setTermsOpen(false)}
                className="rounded-sm p-1 text-[#2E2E2E]/60 hover:bg-[#EADCC8]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#2E2E2E]/75">
              Clients and Freelancers communicate directly and handle project
              milestones transparently. Skill assessment ratings reflect the
              verified quiz score out of 10.
            </p>
            <button
              type="button"
              onClick={() => setTermsOpen(false)}
              className="editorial-btn-primary mt-4 w-full rounded-sm py-2.5 text-xs font-bold"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
