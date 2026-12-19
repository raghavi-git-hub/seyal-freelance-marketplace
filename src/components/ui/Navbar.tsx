"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sparkles, Sun, X } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { Button } from "./Button";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Explore Projects" },
  { href: "/freelancer/profile", label: "Top Talent" },
  { href: "/client/dashboard", label: "Client Hub" },
  { href: "/freelancer/dashboard", label: "Talent Hub" },
  { href: "/messages", label: "Messages" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b border-[var(--fm-border)] bg-[var(--fm-bg)]/85 backdrop-blur-2xl transition-all duration-300 ${
          scrolled ? "py-2 shadow-lg" : "py-3"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-500 text-white shadow-md">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="text-xl font-extrabold tracking-tight text-[var(--fm-ink)]">
              seyal<span className="text-violet-500">.</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-200 ${
                    active
                      ? "bg-violet-500/10 text-violet-600"
                      : "text-[var(--fm-muted)] hover:bg-slate-500/10 hover:text-[var(--fm-ink)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--fm-border)] text-[var(--fm-ink)] transition hover:bg-slate-500/10"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <div className="hidden items-center gap-2 sm:flex">
              <Link href="/login">
                <Button variant="ghost" size="sm">Log in</Button>
              </Link>
              <Link href="/register">
                <Button size="sm">Get Started</Button>
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--fm-border)] text-[var(--fm-ink)] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute right-0 top-0 flex h-full w-[min(85vw,340px)] flex-col justify-between border-l border-[var(--fm-border)] bg-[var(--fm-bg)] p-6 shadow-2xl"
            >
              <div>
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-xl font-extrabold text-[var(--fm-ink)]">
                    seyal<span className="text-violet-500">.</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--fm-border)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav className="flex flex-col gap-2">
                  {NAV_LINKS.map((item) => {
                    const active =
                      pathname === item.href ||
                      (item.href !== "/" && pathname.startsWith(item.href));

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`rounded-xl px-4 py-3 text-sm font-medium transition ${
                          active
                            ? "bg-violet-500/10 text-violet-600"
                            : "text-[var(--fm-ink)] hover:bg-slate-500/10"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-3 border-t border-[var(--fm-border)] pt-5">
                <Link href="/login" className="block">
                  <Button variant="secondary" className="w-full">Log in</Button>
                </Link>
                <Link href="/register" className="block">
                  <Button className="w-full">Get Started</Button>
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}