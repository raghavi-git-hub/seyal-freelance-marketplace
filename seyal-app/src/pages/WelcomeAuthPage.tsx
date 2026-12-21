import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useApp } from "../context/AppContext";
import { HeroIllustration } from "../components/HeroIllustration";
import { isSupabaseConfigured, supabase } from "../lib/supabase";

export default function WelcomeAuthPage() {
  const { setRole, setSetupCompleted, updateFreelancerProfile, updateClientRequirement } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState<"login" | "signup">("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [forgotMsg, setForgotMsg] = useState("");
  const [error, setError] = useState(() => searchParams.get("authError") || "");

  // Auto-redirect if already signed in and setup was completed
  useEffect(() => {
    const activeEmail = localStorage.getItem("seyal_active_email");
    if (!activeEmail) return;
    const metaRaw = localStorage.getItem(`seyal_user_meta_${activeEmail}`);
    if (!metaRaw) return;
    try {
      const meta = JSON.parse(metaRaw);
      if (meta?.setupCompleted && (meta.role === "client" || meta.role === "freelancer")) {
        setRole(meta.role);
        setSetupCompleted(true);
        if (meta.freelancerProfile) updateFreelancerProfile(meta.freelancerProfile);
        if (meta.clientRequirement) updateClientRequirement(meta.clientRequirement);
        navigate(meta.role === "client" ? "/client/search" : "/freelancer/dashboard", { replace: true });
      }
    } catch {
      // ignore
    }
  }, [navigate, setRole, setSetupCompleted, updateFreelancerProfile, updateClientRequirement]);

  const handleOAuth = async (prov: "Google" | "GitHub" | "LinkedIn") => {
    const intent = tab === "login" ? "signin" : "signup";
    localStorage.setItem("seyal_auth_intent", intent);

    if (!isSupabaseConfigured) {
      navigate(`/oauth/${prov.toLowerCase()}`);
      return;
    }

    const providerMap = {
      Google: "google",
      GitHub: "github",
      LinkedIn: "linkedin_oidc",
    } as const;

    const { error: oauthErr } = await supabase.auth.signInWithOAuth({
      provider: providerMap[prov],
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (oauthErr) {
      setError(oauthErr.message);
    }
  };
  const [oauthProvider, setOauthProvider] = useState<"Google" | "GitHub" | "LinkedIn" | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    const storedRaw = localStorage.getItem("seyal_accounts");
    const accounts: { fullName: string; email: string; password: string }[] = storedRaw
      ? JSON.parse(storedRaw)
      : [];
    const normalizedEmail = email.trim().toLowerCase();

    if (tab === "login") {
      const match = accounts.find((a) => a.email.toLowerCase() === normalizedEmail);
      if (!match) {
        setError("No account found for this email. Please sign up first.");
        return;
      }
      if (match.password !== password) {
        setError("Incorrect password.");
        return;
      }
      setError("");
      updateFreelancerProfile({ fullName: match.fullName, email: match.email });
      updateClientRequirement({ clientName: match.fullName });
      const metaRaw = localStorage.getItem(`seyal_user_meta_${normalizedEmail}`);
      const meta = metaRaw ? JSON.parse(metaRaw) : null;
      if (meta?.setupCompleted && (meta.role === "client" || meta.role === "freelancer")) {
        localStorage.setItem("seyal_active_email", normalizedEmail);
        setRole(meta.role);
        setSetupCompleted(true);
        if (meta.freelancerProfile) updateFreelancerProfile(meta.freelancerProfile);
        if (meta.clientRequirement) updateClientRequirement(meta.clientRequirement);
        navigate(meta.role === "client" ? "/client/search" : "/freelancer/dashboard");
      } else {
        navigate("/role");
      }
      return;
    }

    // Sign Up
    if (!fullName.trim()) {
      setError("Full name is required.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!acceptTerms) {
      setError("Please accept the Terms and Conditions.");
      return;
    }
    if (accounts.some((a) => a.email.toLowerCase() === normalizedEmail)) {
      setError("An account with this email already exists. Please login.");
      return;
    }

    const newAcc = { fullName: fullName.trim(), email: email.trim(), password };
    localStorage.setItem("seyal_accounts", JSON.stringify([...accounts, newAcc]));
    setError("");
    updateFreelancerProfile({ fullName: newAcc.fullName, email: newAcc.email });
    updateClientRequirement({ clientName: newAcc.fullName });
    navigate("/role");
  };

  return (
    <div className="min-h-screen bg-[#F6F6F4] text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <span className="text-2xl font-bold tracking-tight">
          seyal<span className="text-amber-500">.</span>
        </span>
        <span className="text-xs font-medium text-slate-500">
          Freelance Marketplace
        </span>
      </header>

      <main className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-6 lg:grid-cols-12 lg:py-10">
        {/* Left: Hero + Animated Character Illustration */}
        <div className="space-y-6 lg:col-span-7">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Hire the best talent, or{" "}
            <span className="text-amber-500">grow your freelance career.</span>
          </h1>
          <p className="max-w-xl text-base text-slate-600 dark:text-slate-400">
            Connect with verified freelancers, discuss your projects in real time, and
            manage milestones with confidence.
          </p>
          <HeroIllustration />
        </div>

        {/* Right: Login / Signup Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <div className="flex border-b border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setTab("login");
                  setError("");
                }}
                className={`flex-1 pb-2.5 text-sm font-semibold transition ${
                  tab === "login"
                    ? "border-b-2 border-slate-900 text-slate-900 dark:border-white dark:text-white"
                    : "text-slate-400"
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab("signup");
                  setError("");
                }}
                className={`flex-1 pb-2.5 text-sm font-semibold transition ${
                  tab === "signup"
                    ? "border-b-2 border-slate-900 text-slate-900 dark:border-white dark:text-white"
                    : "text-slate-400"
                }`}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {tab === "signup" && (
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                    Full name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Email address <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Password <span className="text-rose-500">*</span>
                </label>
                <div className="relative mt-1">
                  <input
                    type={showPass ? "text" : "password"}
                    placeholder="Min 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 pr-10 text-sm focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((s) => !s)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                    aria-label="Toggle password visibility"
                  >
                    {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {tab === "signup" && (
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                    Confirm password <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="password"
                    placeholder="Re-enter password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
              )}

              {tab === "login" ? (
                <div className="flex items-center justify-between text-xs">
                  <label className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-slate-300 accent-amber-500"
                    />
                    Remember me (Optional)
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setForgotMsg("Password reset link sent to your email (demo).")
                    }
                    className="font-medium text-amber-600 hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
              ) : (
                <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <input
                    type="checkbox"
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                    className="rounded border-slate-300 accent-amber-500"
                  />
                  <span>
                    I accept the Terms and Conditions <span className="text-rose-500">*</span>
                  </span>
                </label>
              )}

              {forgotMsg && <p className="text-xs font-medium text-emerald-600">{forgotMsg}</p>}
              {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-600"
              >
                {tab === "login" ? "Login" : "Sign Up"}
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="relative flex items-center py-1">
                <div className="flex-grow border-t border-slate-200 dark:border-slate-700" />
                <span className="mx-3 text-xs font-medium text-slate-400">or</span>
                <div className="flex-grow border-t border-slate-200 dark:border-slate-700" />
              </div>

              <div className="space-y-2">
                {(["Google", "GitHub", "LinkedIn"] as const).map((prov) => (
                  <button
                    key={prov}
                    type="button"
                    onClick={() => handleOAuth(prov)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {tab === "login" ? `Sign in with ${prov}` : `Sign up with ${prov}`}
                  </button>
                ))}
              </div>
            </form>

            <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              <span>Protected by milestone escrow</span>
              <CheckCircle2 className="h-3.5 w-3.5 text-amber-500" />
            </div>
          </div>
        </div>
      </main>

      {/* Feature 8: Our Platform in Numbers */}
      <section className="mx-auto max-w-7xl px-6 pb-14">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Our Platform in Numbers
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {(() => {
              const raw = localStorage.getItem("seyal_accounts");
              const accCount = raw ? JSON.parse(raw).length : 0;
              const completed = localStorage.getItem("seyal_setup_done") === "true" ? 1 : 0;
              return [
                ["Registered Freelancers", String(accCount)],
                ["Active Clients", String(accCount > 0 ? 1 : 0)],
                ["Completed Projects", String(completed)],
                ["Client Satisfaction", completed > 0 ? "100%" : "0%"],
                ["Avg Client Rating", completed > 0 ? "4.5 / 5" : "0.0 / 5"],
              ];
            })().map(([lbl, val]) => (
              <div
                key={lbl}
                className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50"
              >
                <div className="text-2xl font-bold text-slate-900 dark:text-white">{val}</div>
                <div className="text-xs text-slate-500">{lbl}</div>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              "Verified Freelancers",
              "Secure Payments",
              "Beginner Support",
              "Quality Work",
              "Transparent Reviews",
            ].map((t) => (
              <span
                key={t}
                className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950/50 dark:text-amber-300"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* OAuth Account Picker Modal */}
      {oauthProvider && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Sign in with {oauthProvider}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Choose an account to continue to seyal.
            </p>
            <div className="mt-4 space-y-2">
              {[
                { name: "Raghavi M", email: "raghavi@gmail.com" },
                { name: "Aarav Mehta", email: "aarav.dev@gmail.com" },
              ].map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => {
                    updateFreelancerProfile({ fullName: acc.name, email: acc.email });
                    updateClientRequirement({ clientName: acc.name });
                    setOauthProvider(null);
                    navigate("/role");
                  }}
                  className="flex w-full items-center gap-3 rounded-xl border border-slate-200 p-3 text-left transition hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white">
                    {acc.name.slice(0, 2)}
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">{acc.name}</p>
                    <p className="text-[11px] text-slate-500">{acc.email}</p>
                  </div>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setOauthProvider(null)}
              className="mt-4 w-full rounded-xl border border-slate-200 py-2 text-xs font-semibold text-slate-600 dark:border-slate-700"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
