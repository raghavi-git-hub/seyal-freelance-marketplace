import Link from "next/link";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-[var(--seyal-border)] bg-[var(--seyal-card)]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <BrandLogo />
            <p className="mt-2 text-xs text-[var(--seyal-muted)]">
              Direct Client &amp; Freelancer workspace with customizable design
              themes, skill ratings, personal intro reels &amp; voice search.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-[var(--seyal-ink)]">
            <Link href="/" className="hover:text-[var(--seyal-primary)]">
              Explore
            </Link>
            <Link href="/jobs" className="hover:text-[var(--seyal-primary)]">
              Posted Jobs
            </Link>
            <Link
              href="/client/dashboard"
              className="hover:text-[var(--seyal-primary)]"
            >
              Client Hub
            </Link>
            <Link
              href="/client/guide"
              className="hover:text-[var(--seyal-primary)]"
            >
              Client Guide
            </Link>
            <Link
              href="/freelancer/onboarding"
              className="hover:text-[var(--seyal-primary)]"
            >
              Setup
            </Link>
            <Link
              href="/freelancer/dashboard"
              className="hover:text-[var(--seyal-primary)]"
            >
              Dashboard
            </Link>
            <Link
              href="/freelancer/guide"
              className="hover:text-[var(--seyal-primary)]"
            >
              Freelancer Guide
            </Link>
            <Link
              href="/freelancer/profile"
              className="hover:text-[var(--seyal-primary)]"
            >
              Profile
            </Link>
            <Link
              href="/messages"
              className="hover:text-[var(--seyal-primary)]"
            >
              Chat &amp; Pay
            </Link>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-[var(--seyal-border)] pt-5 text-xs text-[var(--seyal-muted)] sm:flex-row sm:items-center">
          <span>SEYAL INFOTECH &bull; Multi-Design Selectable Platform</span>
          <span>Use the Design button in the header to switch themes anytime</span>
        </div>
      </div>
    </footer>
  );
}
