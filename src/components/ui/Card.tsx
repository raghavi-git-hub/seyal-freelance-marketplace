"use client";

import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  glow?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  children: ReactNode;
}

const padClasses = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-7 sm:p-8",
};

export function Card({
  hover = false,
  glow = false,
  padding = "md",
  className = "",
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={`glass-card rounded-2xl ${padClasses[padding]} ${
        hover ? "glass-card-hover transition-transform duration-300 hover:-translate-y-1" : ""
      } ${glow ? "ring-1 ring-violet-500/30 shadow-[0_0_40px_-10px_rgba(124,58,237,0.35)]" : ""} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
