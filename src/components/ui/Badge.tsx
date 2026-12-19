import type { ReactNode } from "react";

type BadgeVariant = "violet" | "blue" | "cyan" | "emerald" | "amber" | "rose" | "neutral";

const styles: Record<BadgeVariant, string> = {
  violet: "bg-violet-500/15 text-violet-300 border-violet-500/30 [data-theme=light]_&:text-violet-700",
  blue: "bg-blue-500/15 text-blue-300 border-blue-500/30 [data-theme=light]_&:text-blue-700",
  cyan: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30 [data-theme=light]_&:text-cyan-700",
  emerald: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30 [data-theme=light]_&:text-emerald-700",
  amber: "bg-amber-500/15 text-amber-300 border-amber-500/30 [data-theme=light]_&:text-amber-700",
  rose: "bg-rose-500/15 text-rose-300 border-rose-500/30 [data-theme=light]_&:text-rose-700",
  neutral: "bg-slate-500/12 text-[var(--fm-ink-soft)] border-[var(--fm-border)]",
};

export function Badge({
  variant = "neutral",
  icon,
  className = "",
  children,
}: {
  variant?: BadgeVariant;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${styles[variant]} ${className}`}
    >
      {icon}
      {children}
    </span>
  );
}
