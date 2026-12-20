import { ArrowUpRight, Star } from "lucide-react";

export function Avatar({
  initials,
  size = "md",
  accent = "amber",
}: {
  initials: string;
  size?: "sm" | "md" | "lg";
  accent?: "amber" | "indigo";
}) {
  const sizes = {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-14 w-14 text-lg",
  }[size];
  const bg =
    accent === "indigo"
      ? "bg-indigo-600 text-white"
      : "bg-amber-500 text-white";
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold ${sizes} ${bg}`}
    >
      {initials.slice(0, 2)}
    </span>
  );
}

export function StarRating({
  rating,
  showValue = true,
}: {
  rating: number;
  showValue?: boolean;
}) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;
  return (
    <div className="inline-flex items-center gap-1" aria-label={`Rated ${rating} out of 5`}>
      <div className="flex items-center text-amber-500">
        {[0, 1, 2, 3, 4].map((i) => {
          if (i < full) {
            return <Star key={i} className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />;
          }
          if (i === full && hasHalf) {
            return (
              <span key={i} className="relative inline-block h-3.5 w-3.5">
                <Star className="h-3.5 w-3.5 text-slate-300 dark:text-slate-600" />
                <span className="absolute inset-0 w-1/2 overflow-hidden">
                  <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                </span>
              </span>
            );
          }
          return <Star key={i} className="h-3.5 w-3.5 text-slate-300 dark:text-slate-600" />;
        })}
      </div>
      {showValue && (
        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}

export function Chip({
  label,
  onRemove,
  active,
  onClick,
}: {
  label: string;
  onRemove?: () => void;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <span
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${
        onClick ? "cursor-pointer" : ""
      } ${
        active
          ? "bg-amber-500 text-white"
          : "border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
      }`}
    >
      {label}
      {onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="ml-0.5 rounded-full hover:text-rose-600"
          aria-label={`Remove ${label}`}
        >
          ×
        </button>
      )}
    </span>
  );
}

export function StatusBadge({
  status,
}: {
  status: "Completed" | "In Escrow" | "Pending" | "Released" | "Active" | string;
}) {
  const styles: Record<string, string> = {
    Completed: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800",
    Released: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800",
    "In Escrow": "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800",
    "In escrow": "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800",
    Active: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800",
    Pending: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
        styles[status] || styles.Pending
      }`}
    >
      {status}
    </span>
  );
}

export function ProgressBar({
  value,
  color = "amber",
}: {
  value: number;
  color?: "amber" | "indigo" | "emerald";
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const barColor =
    color === "indigo"
      ? "bg-indigo-600"
      : color === "emerald"
      ? "bg-emerald-500"
      : "bg-amber-500";
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
      <div
        className={`h-full rounded-full transition-all duration-300 ${barColor}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

export function SemiCircleGauge({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const radius = 56;
  const circumference = Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <svg width="140" height="80" viewBox="0 0 140 80">
        <path
          d="M 14 70 A 56 56 0 0 1 126 70"
          fill="none"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
          className="text-slate-100 dark:text-slate-800"
        />
        <path
          d="M 14 70 A 56 56 0 0 1 126 70"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="-mt-7 text-center">
        <div className="text-2xl font-bold text-slate-900 dark:text-white">{clamped}%</div>
        <div className="text-xs text-slate-500 dark:text-slate-400">{label}</div>
      </div>
    </div>
  );
}

export function StatCard({
  label,
  value,
  trend,
  caption,
  actionLabel = "View report",
  onAction,
}: {
  label: string;
  value: string;
  trend?: string;
  caption: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div>
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {label}
          </span>
          {trend && (
            <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
              <ArrowUpRight className="h-3 w-3" />
              {trend}
            </span>
          )}
        </div>
        <div className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {value}
        </div>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{caption}</p>
      </div>
      {onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-amber-600 hover:text-amber-700 dark:text-amber-400"
        >
          {actionLabel} →
        </button>
      )}
    </div>
  );
}
