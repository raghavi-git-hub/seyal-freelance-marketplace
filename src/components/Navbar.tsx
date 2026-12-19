"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LogOut, Menu, Plus, UserCheck, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { DesignSwitcher } from "./DesignSwitcher";
import { useSeyal } from "./SeyalProvider";

interface NavbarProps {
  variant?: "home" | "login" | "register" | "workspace";
  accent?: "navy" | "teal";
}

export function Navbar({ variant = "home", accent = "navy" }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const {
    isPreviewAccount,
    isLoggedIn,
    signOutToFreshMode,
    myFreelancer,
    clientProfile,
    activeRole,
  } = useSeyal();

  const withPreview = (path: string) =>
    isPreviewAccount
      ? `${path}${path.includes("?") ? "&" : "?"}account=preview`
      : path;

  if (variant === "login" || variant === "register") {
    return (
      <header className="sticky top-0 z-40 border-b border-[var(--seyal-border)] bg-[var(--seyal-card)]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <BrandLogo accent={accent} href={withPreview("/")} />

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-3 sm:gap-5 text-sm font-medium text-[var(--seyal-ink)]"
          >
            <Link
              href={withPreview("/")}
              className="hover:text-[var(--seyal-primary)] transition-colors"
            >
              Explore
            </Link>
            <Link
              href={withPreview("/jobs")}
              className="hidden sm:inline-flex hover:text-[var(--seyal-primary)] transition-colors"
            >
              Posted Jobs
            </Link>
            <DesignSwitcher />
            {variant === "login" ? (
              <Link
                href={withPreview(
                  accent === "teal" ? "/register?role=freelancer" : "/register"
                )}
                className="seyal-btn-accent px-4 py-2 text-xs font-bold transition"
              >
                Register
              </Link>
            ) : (
              <Link
                href={withPreview(
                  accent === "teal" ? "/login?role=freelancer" : "/login"
                )}
                className="seyal-btn-accent px-4 py-2 text-xs font-bold transition"
              >
                Login
              </Link>
            )}
          </nav>
        </div>
      </header>
    );
  }

  const displayName =
    activeRole === "freelancer"
      ? myFreelancer?.name || "Freelancer"
      : clientProfile.name || "Client";

  const navLinks = [
    { href: "/", label: "Explore" },
    { href: "/jobs", label: "Posted Jobs" },
    { href: "/client/dashboard", label: "Client Hub" },
    { href: "/client/guide", label: "Client Guide" },
    { href: "/freelancer/onboarding", label: "Setup" },
    { href: "/freelancer/dashboard", label: "Dashboard" },
    { href: "/freelancer/guide", label: "Freelancer Guide" },
    { href: "/freelancer/profile", label: "Profile" },
    { href: "/messages", label: "Chat & Pay" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--seyal-border)] bg-[var(--seyal-card)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <BrandLogo accent={accent} href={withPreview("/")} />

        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-1.5 text-[12px] font-semibold whitespace-nowrap text-[var(--seyal-muted)]"
        >
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={withPreview(item.href)}
                className={`rounded-lg px-2 py-1.5 whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-[var(--seyal-panel)] font-bold text-[var(--seyal-primary)]"
                    : "hover:text-[var(--seyal-ink)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <DesignSwitcher />

          <div className="hidden lg:flex items-center gap-2">
            {isLoggedIn ? (
              <>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--seyal-border)] bg-[var(--seyal-panel)] px-3 py-1.5 text-xs font-bold text-[var(--seyal-ink)]">
                  <UserCheck className="h-3.5 w-3.5 text-[var(--seyal-accent)]" />
                  {displayName}
                </span>
                <button
                  type="button"
                  onClick={signOutToFreshMode}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--seyal-border)] bg-[var(--seyal-card)] px-3 py-1.5 text-xs font-semibold text-[var(--seyal-ink)] hover:bg-[var(--seyal-panel)]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-lg px-2 py-2 text-xs font-bold whitespace-nowrap text-[var(--seyal-ink)] hover:text-[var(--seyal-primary)]"
                >
                  Log In
                </Link>
                <Link
                  href="/client/dashboard"
                  className="seyal-btn-accent inline-flex items-center gap-1 px-3 py-2 text-xs font-bold whitespace-nowrap transition"
                >
                  <Plus className="h-3.5 w-3.5 shrink-0" />
                  Post Job
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl border border-[var(--seyal-border)] bg-[var(--seyal-card)] p-2 text-[var(--seyal-ink)] lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--seyal-border)] bg-[var(--seyal-bg)] px-4 py-4 lg:hidden">
          <div className="flex flex-col space-y-1 text-sm font-semibold text-[var(--seyal-ink)]">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={withPreview(item.href)}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-[var(--seyal-panel)]"
              >
                {item.label}
              </Link>
            ))}
            <div className="grid grid-cols-2 gap-2 border-t border-[var(--seyal-border)] pt-3">
              {isLoggedIn ? (
                <button
                  type="button"
                  onClick={() => {
                    signOutToFreshMode();
                    setMobileOpen(false);
                  }}
                  className="col-span-2 rounded-xl border border-[var(--seyal-border)] bg-[var(--seyal-card)] px-3 py-2 text-center font-bold text-[var(--seyal-ink)]"
                >
                  Sign Out
                </button>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl border border-[var(--seyal-border)] bg-[var(--seyal-card)] px-3 py-2 text-center font-bold text-[var(--seyal-ink)]"
                  >
                    Log In
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className="seyal-btn-accent rounded-xl px-3 py-2 text-center font-bold"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
