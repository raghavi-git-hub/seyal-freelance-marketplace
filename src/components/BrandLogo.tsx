import Link from "next/link";

interface BrandLogoProps {
  accent?: "navy" | "teal";
  href?: string;
}

export function BrandLogo({ href = "/" }: BrandLogoProps) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 group focus:outline-none"
      aria-label="SEYAL Freelance Marketplace Home"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--seyal-primary)] text-[var(--seyal-primary-ink)] shadow-xs transition-transform group-hover:scale-105">
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 4H9a4 4 0 0 0 0 8h6a4 4 0 0 1 0 8H8" />
        </svg>
      </span>
      <span className="font-display text-xl font-bold tracking-tight text-[var(--seyal-ink)]">
        SEYAL<span className="text-[var(--seyal-accent)]">.</span>
      </span>
    </Link>
  );
}
