"use client";

import { forwardRef, type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { Loader2 } from "lucide-react";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "outline";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children?: ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary: "btn-gradient border border-white/15 text-white",
  secondary:
    "glass-card text-[var(--fm-ink)] hover:border-violet-500/50 hover:bg-violet-500/10",
  outline:
    "border border-[var(--fm-border)] bg-transparent text-[var(--fm-ink)] hover:border-violet-500/60 hover:bg-violet-500/10",
  ghost:
    "bg-transparent text-[var(--fm-ink-soft)] hover:bg-slate-500/10 hover:text-[var(--fm-ink)]",
  danger:
    "border border-rose-500/40 bg-rose-500/15 text-rose-400 hover:bg-rose-500/25",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-9 px-3.5 text-xs gap-1.5 rounded-xl",
  md: "h-11 px-5 text-sm gap-2 rounded-xl",
  lg: "h-13 px-7 text-base gap-2.5 rounded-2xl",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "md",
    loading = false,
    leftIcon,
    rightIcon,
    className = "",
    disabled,
    children,
    type = "button",
    ...rest
  },
  ref
) {
  const isDisabled = disabled || loading;
  return (
    <motion.button
      ref={ref}
      type={type}
      whileTap={isDisabled ? undefined : { scale: 0.97 }}
      whileHover={isDisabled ? undefined : { y: -1 }}
      disabled={isDisabled}
      className={`inline-flex cursor-pointer items-center justify-center font-semibold tracking-tight transition-all disabled:cursor-not-allowed disabled:opacity-55 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...rest}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : leftIcon}
      <span>{children}</span>
      {!loading && rightIcon}
    </motion.button>
  );
});
