import Link from "next/link";
import { Sparkles } from "lucide-react";

const FOOTER_COLS = [
  {
    title: "Marketplace",
    links: [
      { label: "Explore Projects", href: "/projects" },
      { label: "Top Talent", href: "/freelancer/profile" },
      { label: "Post a Project", href: "/client/post-project" },
      { label: "Client Dashboard", href: "/client/dashboard" },
    ],
  },
  {
    title: "For Talent",
    links: [
      { label: "Freelancer Dashboard", href: "/freelancer/dashboard" },
      { label: "Messages", href: "/messages" },
      { label: "Create Account", href: "/register" },
      { label: "Sign In", href: "/login" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "Admin Analytics", href: "/admin" },
      { label: "Escrow Protection", href: "/projects" },
      { label: "Legacy Job Board", href: "/jobs" },
      { label: "Trust & Safety", href: "/admin" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-[var(--fm-border)] bg-[var(--fm-bg-alt)]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-blue-500 to-cyan-400 text-white shadow-[0_0_20px_rgba(124,58,237,0.4)]">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="font-display text-lg font-extrabold text-[var(--fm-ink)]">
                seyal<span className="gradient-text">.</span>
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--fm-muted)]">
              The AI-era marketplace connecting ambitious product teams with vetted engineers, designers, and specialists worldwide.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981]" />
              All escrow & payout systems operational
            </div>
          </div>

          {FOOTER_COLS.map((col) => (
            <div key={col.title} className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--fm-ink)]">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--fm-muted)] transition-colors hover:text-cyan-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--fm-border)] pt-7 text-xs text-[var(--fm-muted)] sm:flex-row">
          <p>© 2026 Seyal Marketplace Inc. Crafted for high-trust independent work.</p>
          <div className="flex items-center gap-5">
            <span>SOC2 Type II</span>
            <span>Escrow Protected</span>
            <span>WCAG AA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
