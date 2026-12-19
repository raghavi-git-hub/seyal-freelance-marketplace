"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { Check, Palette, X } from "lucide-react";
import { useSeyal } from "@/components/SeyalProvider";
import type { DesignThemeId } from "@/lib/seyal-types";

export const DESIGN_OPTIONS: Array<{
  id: DesignThemeId;
  name: string;
  tagline: string;
  shapeLabel: string;
  swatches: [string, string, string, string];
}> = [
  {
    id: "modern-indigo",
    name: "Modern Studio",
    tagline: "Crisp snow canvas, rounded cards, deep indigo & fresh teal accents.",
    shapeLabel: "Rounded SaaS",
    swatches: ["#F8FAFC", "#4F46E5", "#0D9488", "#0F172A"],
  },
  {
    id: "sunset-coral",
    name: "Sunset Horizon",
    tagline: "Police Blue, Chinese Violet, China Rose, Light Coral & warm blush.",
    shapeLabel: "Soft Pills",
    swatches: ["#FFF9F6", "#355070", "#E56B6F", "#6D597A"],
  },
  {
    id: "emerald-minimal",
    name: "Fresh Mint",
    tagline: "Airy mint surfaces, clean white cards, emerald & deep forest ink.",
    shapeLabel: "Clean Minimal",
    swatches: ["#F4FAF7", "#059669", "#0B1F1A", "#E6F4EE"],
  },
  {
    id: "midnight-pro",
    name: "Midnight Pro",
    tagline: "Modern dark slate canvas with electric sky cyan & warm amber highlights.",
    shapeLabel: "Dark Mode",
    swatches: ["#0B1120", "#38BDF8", "#F97316", "#162033"],
  },
];

export function DesignSwitcher() {
  const { designTheme, setDesignTheme } = useSeyal();
  const [open, setOpen] = useState(false);

  const activeDesign =
    DESIGN_OPTIONS.find((d) => d.id === designTheme) || DESIGN_OPTIONS[0];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Choose website design"
        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--seyal-border)] bg-[var(--seyal-card)] px-2.5 py-1.5 text-xs font-bold whitespace-nowrap text-[var(--seyal-ink)] shadow-xs transition hover:border-[var(--seyal-primary)]"
      >
        <Palette className="h-3.5 w-3.5 text-[var(--seyal-primary)]" />
        <span className="hidden sm:inline">{activeDesign.name}</span>
        <span className="flex items-center -space-x-1">
          {activeDesign.swatches.slice(1, 3).map((hex) => (
            <span
              key={hex}
              className="h-3 w-3 rounded-full border border-white/80"
              style={{ backgroundColor: hex }}
            />
          ))}
        </span>
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/55 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="design-chooser-title"
          >
            <div className="seyal-card my-auto w-full max-w-2xl p-6">
              <div className="flex items-start justify-between gap-4 border-b border-[var(--seyal-border)] pb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--seyal-panel)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--seyal-accent-text)]">
                    <Palette className="h-3 w-3" />
                    Live Design Studio
                  </span>
                  <h2
                    id="design-chooser-title"
                    className="font-display mt-1.5 text-xl font-bold text-[var(--seyal-ink)]"
                  >
                    Choose Your Website Design
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--seyal-muted)]">
                    Pick any design below—it updates colors, cards, buttons, and layout
                    tone across every page instantly.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close design chooser"
                  className="rounded-lg p-1.5 text-[var(--seyal-muted)] hover:bg-[var(--seyal-panel)]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                {DESIGN_OPTIONS.map((opt) => {
                  const selected = opt.id === designTheme;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDesignTheme(opt.id)}
                      className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                        selected
                          ? "border-2 border-[var(--seyal-primary)] bg-[var(--seyal-panel)]"
                          : "border-[var(--seyal-border)] bg-[var(--seyal-card)] hover:border-[var(--seyal-primary)]"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-bold text-[var(--seyal-ink)]">
                            {opt.name}
                          </span>
                          {selected ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--seyal-primary)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--seyal-primary-ink)]">
                              <Check className="h-3 w-3" /> Active
                            </span>
                          ) : (
                            <span className="rounded-full border border-[var(--seyal-border)] px-2 py-0.5 text-[10px] font-semibold text-[var(--seyal-muted)]">
                              {opt.shapeLabel}
                            </span>
                          )}
                        </div>

                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--seyal-muted)]">
                          {opt.tagline}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[var(--seyal-border)] pt-3">
                        <div className="flex items-center gap-1.5">
                          {opt.swatches.map((hex) => (
                            <span
                              key={hex}
                              title={hex}
                              className="h-5 w-5 rounded-full border border-black/15"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                        <span className="text-[11px] font-bold text-[var(--seyal-accent-text)]">
                          {selected ? "Selected" : "Switch →"}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex justify-end border-t border-[var(--seyal-border)] pt-4">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="seyal-btn-primary px-5 py-2 text-xs font-bold"
                >
                  Done
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
