"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Lock, Mail, ShieldCheck, Sparkles, User } from "lucide-react";
import { Badge, Button, Card, Input, PageTransition, useToast } from "@/components/ui";

function getStrength(pw: string) {
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (pw.length >= 12) score += 1;
  if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;
  return score;
}

export function AuthView({ mode }: { mode: "login" | "register" }) {
  const isRegister = mode === "register";
  const router = useRouter();
  const { pushToast } = useToast();
  const [role, setRole] = useState<"freelancer" | "client">("freelancer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const strength = getStrength(password);
  const strengthLabel = ["Enter password", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = ["bg-slate-600", "bg-rose-500", "bg-amber-500", "bg-cyan-400", "bg-emerald-400"][strength];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Please enter a valid work email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setError(null);
    pushToast(isRegister ? "Account created!" : "Signed in!", {
      description: `Redirecting to your ${role === "client" ? "Client Hub" : "Talent Dashboard"}.`,
      type: "success",
    });
    router.push(role === "client" ? "/client/dashboard" : "/freelancer/dashboard");
  };

  return (
    <PageTransition className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="glass-card grid overflow-hidden rounded-3xl lg:grid-cols-12">
        {/* Left Gradient Brand Panel */}
        <div className="relative flex flex-col justify-between gap-10 bg-gradient-to-br from-violet-900 via-indigo-900 to-blue-900 p-8 text-white sm:p-12 lg:col-span-5">
          <div aria-hidden="true" className="absolute -right-12 -top-12 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="relative space-y-6">
            <Badge variant="cyan" className="!border-white/25 !bg-white/10 !text-white" icon={<Sparkles className="h-3 w-3" />}>
              AI-Era Marketplace
            </Badge>
            <h1 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
              {isRegister ? "Join the top 1% of global talent & teams." : "Welcome back to your workspace."}
            </h1>
            <p className="text-sm leading-relaxed text-indigo-100/85">
              Milestone escrow protection, verified skill scores, and instant messaging — all in one sleek command center.
            </p>
          </div>
          <div className="relative space-y-3 text-xs text-indigo-100/90">
            {[
              "$148M+ paid out securely via escrow",
              "42-minute median time to first qualified bid",
              "SOC2 Type II & GDPR compliant infrastructure",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="flex items-center justify-center p-7 sm:p-12 lg:col-span-7">
          <Card padding="none" className="w-full max-w-md border-0 bg-transparent shadow-none backdrop-blur-none">
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-[var(--fm-ink)]">
                  {isRegister ? "Create your free account" : "Sign in to Seyal"}
                </h2>
                <p className="mt-1 text-sm text-[var(--fm-muted)]">
                  {isRegister ? "Choose your role to personalize your workspace." : "Enter your details to continue."}
                </p>
              </div>

              {/* Role Switch */}
              <div className="grid grid-cols-2 gap-1 rounded-2xl border border-[var(--fm-border)] bg-slate-500/8 p-1">
                {(["freelancer", "client"] as const).map((r) => {
                  const active = role === r;
                  return (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`relative cursor-pointer rounded-xl py-2.5 text-xs font-semibold capitalize transition ${
                        active ? "text-white" : "text-[var(--fm-muted)] hover:text-[var(--fm-ink)]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="auth-role-pill"
                          className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-600 to-blue-500"
                        />
                      )}
                      <span className="relative z-10">{r === "client" ? "Client / Team" : "Freelancer"}</span>
                    </button>
                  );
                })}
              </div>

              {/* Social Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => pushToast("Google sign-in ready (demo mode)", { type: "info" })}
                >
                  Google
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => pushToast("GitHub sign-in ready (demo mode)", { type: "info" })}
                >
                  GitHub
                </Button>
              </div>

              <div className="flex items-center gap-3 text-[11px] uppercase tracking-wider text-[var(--fm-muted)]">
                <span className="h-px flex-1 bg-[var(--fm-border)]" />
                <span>or email</span>
                <span className="h-px flex-1 bg-[var(--fm-border)]" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {isRegister && (
                  <Input
                    label="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Maya Krishnan"
                    leftIcon={<User className="h-4 w-4" />}
                    required
                  />
                )}
                <Input
                  label="Work Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="maya@company.io"
                  leftIcon={<Mail className="h-4 w-4" />}
                  required
                />
                <Input
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  leftIcon={<Lock className="h-4 w-4" />}
                  required
                />

                {isRegister && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[var(--fm-muted)]">Password strength</span>
                      <span className="font-semibold text-[var(--fm-ink)]">{strengthLabel}</span>
                    </div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {[1, 2, 3, 4].map((lvl) => (
                        <span
                          key={lvl}
                          className={`h-1.5 rounded-full transition-colors ${
                            strength >= lvl ? strengthColor : "bg-slate-500/20"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {error && <p className="text-xs font-medium text-rose-400">{error}</p>}

                <Button type="submit" className="w-full" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  {isRegister ? "Create Account" : "Sign In"}
                </Button>
              </form>

              <div className="flex items-center justify-between text-xs text-[var(--fm-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> Demo mode (no backend)
                </span>
                <Link
                  href={isRegister ? "/login" : "/register"}
                  className="font-semibold text-cyan-400 hover:underline"
                >
                  {isRegister ? "Already have an account?" : "Create free account"}
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </PageTransition>
  );
}
