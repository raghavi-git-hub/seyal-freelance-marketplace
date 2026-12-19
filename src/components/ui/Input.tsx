"use client";

import { forwardRef, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helper?: string;
  leftIcon?: ReactNode;
  rightSlot?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, helper, leftIcon, rightSlot, className = "", id, ...rest },
  ref
) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label htmlFor={inputId} className="block text-xs font-semibold tracking-wide text-[var(--fm-ink-soft)]">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3.5 text-[var(--fm-muted)]">{leftIcon}</span>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`h-11 w-full rounded-xl border bg-[var(--fm-input)] px-3.5 text-sm text-[var(--fm-ink)] placeholder:text-[var(--fm-muted)] transition-all focus:border-violet-500 focus:ring-2 focus:ring-violet-500/25 focus:outline-none ${
            leftIcon ? "pl-10" : ""
          } ${rightSlot ? "pr-11" : ""} ${
            error ? "border-rose-500/70 focus:border-rose-500 focus:ring-rose-500/20" : "border-[var(--fm-border)]"
          } ${className}`}
          {...rest}
        />
        {rightSlot && <span className="absolute right-2.5">{rightSlot}</span>}
      </div>
      {error && <p className="text-xs font-medium text-rose-400">{error}</p>}
      {!error && helper && <p className="text-xs text-[var(--fm-muted)]">{helper}</p>}
    </div>
  );
});

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helper?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, error, helper, className = "", id, ...rest },
  ref
) {
  const areaId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label htmlFor={areaId} className="block text-xs font-semibold tracking-wide text-[var(--fm-ink-soft)]">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={areaId}
        className={`w-full rounded-xl border bg-[var(--fm-input)] px-3.5 py-3 text-sm text-[var(--fm-ink)] placeholder:text-[var(--fm-muted)] transition-all focus:border-violet-500 focus:ring-2 focus:ring-violet-500/25 focus:outline-none ${
          error ? "border-rose-500/70 focus:border-rose-500" : "border-[var(--fm-border)]"
        } ${className}`}
        {...rest}
      />
      {error && <p className="text-xs font-medium text-rose-400">{error}</p>}
      {!error && helper && <p className="text-xs text-[var(--fm-muted)]">{helper}</p>}
    </div>
  );
});
