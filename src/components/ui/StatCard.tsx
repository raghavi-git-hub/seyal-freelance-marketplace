"use client";

import type { ReactNode } from "react";
import { AnimatedCounter } from "./MotionPrimitives";
import { Badge } from "./Badge";

export function StatCard({
  label,
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  delta,
  deltaVariant = "emerald",
  icon,
  hint,
}: {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  delta?: string;
  deltaVariant?: "emerald" | "amber" | "cyan" | "violet" | "rose";
  icon?: ReactNode;
  hint?: string;
}) {
  return (
    <div className="glass-card glass-card-hover group rounded-2xl p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 via-blue-500/15 to-cyan-400/20 text-cyan-300 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
          {icon}
        </div>
        {delta && <Badge variant={deltaVariant}>{delta}</Badge>}
      </div>
      <p className="mt-4 text-xs font-medium uppercase tracking-wider text-[var(--fm-muted)]">{label}</p>
      <div className="mt-1 font-display text-2xl font-bold text-[var(--fm-ink)] sm:text-3xl">
        <AnimatedCounter value={value} prefix={prefix} suffix={suffix} decimals={decimals} />
      </div>
      {hint && <p className="mt-1.5 text-xs text-[var(--fm-muted)]">{hint}</p>}
    </div>
  );
}
