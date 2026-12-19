type AvatarSize = "sm" | "md" | "lg" | "xl" | "2xl";

const sizeMap: Record<AvatarSize, { box: string; text: string; dot: string }> = {
  sm: { box: "h-8 w-8", text: "text-[11px]", dot: "h-2.5 w-2.5 border-2" },
  md: { box: "h-10 w-10", text: "text-xs", dot: "h-3 w-3 border-2" },
  lg: { box: "h-12 w-12", text: "text-sm", dot: "h-3.5 w-3.5 border-2" },
  xl: { box: "h-16 w-16", text: "text-lg", dot: "h-4 w-4 border-2" },
  "2xl": { box: "h-24 w-24", text: "text-2xl", dot: "h-5 w-5 border-[3px]" },
};

export function Avatar({
  initials,
  gradient = "from-violet-600 via-blue-500 to-cyan-400",
  size = "md",
  online = false,
  ring = false,
  className = "",
}: {
  initials: string;
  gradient?: string;
  size?: AvatarSize;
  online?: boolean;
  ring?: boolean;
  className?: string;
}) {
  const s = sizeMap[size];
  return (
    <div className={`relative inline-flex shrink-0 ${className}`}>
      <div
        className={`${s.box} flex items-center justify-center rounded-full bg-gradient-to-br ${gradient} font-display font-bold text-white shadow-lg ${
          ring ? "ring-2 ring-cyan-400/70 ring-offset-2 ring-offset-[var(--fm-bg)]" : ""
        }`}
      >
        <span className={s.text}>{initials}</span>
      </div>
      {online && (
        <span
          aria-label="Online"
          className={`absolute bottom-0 right-0 rounded-full border-[var(--fm-surface-solid)] bg-emerald-400 shadow-[0_0_8px_#10B981] ${s.dot}`}
        />
      )}
    </div>
  );
}
