"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react";

type ToastType = "success" | "error" | "warning" | "info";

interface ToastItem {
  id: number;
  title: string;
  description?: string;
  type: ToastType;
}

interface ToastContextValue {
  pushToast: (title: string, options?: { description?: string; type?: ToastType }) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const iconMap = {
  success: { Icon: CheckCircle2, cls: "text-emerald-400 bg-emerald-500/15 border-emerald-500/30" },
  error: { Icon: XCircle, cls: "text-rose-400 bg-rose-500/15 border-rose-500/30" },
  warning: { Icon: AlertTriangle, cls: "text-amber-400 bg-amber-500/15 border-amber-500/30" },
  info: { Icon: Info, cls: "text-cyan-400 bg-cyan-500/15 border-cyan-500/30" },
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (title: string, options?: { description?: string; type?: ToastType }) => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      const item: ToastItem = {
        id,
        title,
        description: options?.description,
        type: options?.type ?? "success",
      };
      setToasts((prev) => [...prev.slice(-3), item]);
      setTimeout(() => dismiss(id), 3800);
    },
    [dismiss]
  );

  const value = useMemo(() => ({ pushToast }), [pushToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-5 right-5 z-[70] flex w-[min(92vw,360px)] flex-col gap-2.5"
      >
        <AnimatePresence>
          {toasts.map((t) => {
            const { Icon, cls } = iconMap[t.type];
            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, x: 40, scale: 0.94 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 32, scale: 0.94 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                className="pointer-events-auto glass-card flex items-start gap-3 rounded-2xl border-violet-500/20 bg-[var(--fm-surface-solid)] p-4 shadow-2xl"
              >
                <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${cls}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[var(--fm-ink)]">{t.title}</p>
                  {t.description && (
                    <p className="mt-0.5 text-xs text-[var(--fm-muted)]">{t.description}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => dismiss(t.id)}
                  aria-label="Dismiss notification"
                  className="cursor-pointer rounded-lg p-1 text-[var(--fm-muted)] transition hover:bg-slate-500/15 hover:text-[var(--fm-ink)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}
