"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/* Animated gradient mesh background with floating blurred orbs */
export function MeshBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-70" />
      <div
        className="orb-a absolute -left-32 -top-24 h-[34rem] w-[34rem] rounded-full blur-[110px]"
        style={{ background: "var(--fm-orb-1)" }}
      />
      <div
        className="orb-b absolute -right-24 top-16 h-[32rem] w-[32rem] rounded-full blur-[115px]"
        style={{ background: "var(--fm-orb-2)" }}
      />
      <div
        className="orb-c absolute bottom-[-8rem] left-1/3 h-[28rem] w-[28rem] rounded-full blur-[120px]"
        style={{ background: "var(--fm-orb-3)" }}
      />
    </div>
  );
}

/* Smooth page enter transition */
export function PageTransition({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* Scroll-triggered reveal */
export function ScrollReveal({
  children,
  delay = 0,
  className = "",
  y = 22,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* Animated number counter */
export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 1.4,
  className = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration,
      ease: EASE_OUT,
      onUpdate: (latest) => {
        if (decimals > 0) {
          setDisplay(latest.toFixed(decimals));
        } else {
          setDisplay(Math.round(latest).toLocaleString());
        }
      },
    });
    return () => controls.stop();
  }, [inView, value, decimals, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

/* Animated progress bar */
export function AnimatedProgressBar({
  value,
  label,
  valueLabel,
  className = "",
  barClassName = "from-violet-500 via-blue-500 to-cyan-400",
}: {
  value: number;
  label?: string;
  valueLabel?: string;
  className?: string;
  barClassName?: string;
}) {
  return (
    <div className={`space-y-2 ${className}`}>
      {(label || valueLabel) && (
        <div className="flex items-center justify-between text-xs font-medium">
          <span className="text-[var(--fm-ink-soft)]">{label}</span>
          <span className="font-semibold tabular-nums text-[var(--fm-ink)]">{valueLabel ?? `${value}%`}</span>
        </div>
      )}
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-500/15">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${Math.min(100, Math.max(0, value))}%` }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
          className={`h-full rounded-full bg-gradient-to-r ${barClassName}`}
        />
      </div>
    </div>
  );
}

/* 3D tilt wrapper on hover */
export function TiltCard({
  children,
  className = "",
  intensity = 6,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [intensity, -intensity]), { stiffness: 260, damping: 24 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-intensity, intensity]), { stiffness: 260, damping: 24 });

  return (
    <motion.div
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* Magnetic hover button wrapper */
export function MagneticWrap({ children, className = "" }: { children: ReactNode; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 280, damping: 20 });
  const sy = useSpring(y, { stiffness: 280, damping: 20 });

  return (
    <motion.div
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(((e.clientX - r.left) / r.width - 0.5) * 8);
        y.set(((e.clientY - r.top) / r.height - 0.5) * 8);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* Typing phrase effect for hero headline */
export function TypingText({ phrases, className = "" }: { phrases: string[]; className?: string }) {
  const [index, setIndex] = useState(0);
  const [sub, setSub] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[index % phrases.length];
    const timeout = setTimeout(
      () => {
        if (!deleting && sub.length < current.length) {
          setSub(current.slice(0, sub.length + 1));
        } else if (!deleting && sub.length === current.length) {
          setDeleting(true);
        } else if (deleting && sub.length > 0) {
          setSub(current.slice(0, sub.length - 1));
        } else {
          setDeleting(false);
          setIndex((i) => (i + 1) % phrases.length);
        }
      },
      !deleting && sub.length === current.length ? 1500 : deleting ? 42 : 76
    );
    return () => clearTimeout(timeout);
  }, [sub, deleting, index, phrases]);

  return (
    <span className={`inline-flex items-baseline ${className}`}>
      <span className="gradient-text">{sub || "\u00A0"}</span>
      <span aria-hidden="true" className="typing-caret ml-0.5 inline-block h-[0.88em] w-[3px] rounded-full bg-cyan-400 align-middle" />
    </span>
  );
}
