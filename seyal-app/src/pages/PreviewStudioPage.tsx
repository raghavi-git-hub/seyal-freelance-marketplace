import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { AppShell } from "../components/AppShell";

const COLORS = [
  { name: "Amber", hex: "#F59E0B" },
  { name: "Indigo", hex: "#4F46E5" },
  { name: "Emerald", hex: "#10B981" },
];

export default function PreviewStudioPage() {
  const navigate = useNavigate();
  const [requirements, setRequirements] = useState(
    "I need a simple website for my bakery with menu and contact page"
  );
  const [accent, setAccent] = useState(COLORS[0].hex);
  const [layout, setLayout] = useState<"Grid" | "List">("Grid");
  const [generated, setGenerated] = useState(true);

  return (
    <AppShell title="Project Preview Studio">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="space-y-5 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
          <div>
            <label className="text-xs font-semibold text-slate-600">Your Requirements</label>
            <textarea
              rows={4}
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">Color Choice</label>
            <div className="mt-2 flex gap-3">
              {COLORS.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setAccent(c.hex)}
                  aria-label={c.name}
                  className={`h-7 w-7 rounded-full border-2 ${
                    accent === c.hex ? "border-slate-900 scale-110" : "border-transparent"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600">Layout Choice</label>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(["Grid", "List"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLayout(l)}
                  className={`rounded-xl border py-2 text-xs font-semibold ${
                    layout === l
                      ? "border-slate-900 bg-slate-900 text-white dark:border-amber-500 dark:bg-amber-500"
                      : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setGenerated(true)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-2.5 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            <Sparkles className="h-4 w-4" /> Generate Preview
          </button>
        </div>

        {/* Right AI Preview */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
            <h3 className="text-sm font-bold">AI Preview Wireframe</h3>
            <button
              type="button"
              onClick={() => navigate("/messages")}
              className="rounded-xl bg-amber-500 px-4 py-1.5 text-xs font-semibold text-white hover:bg-amber-600"
            >
              Send to Freelancer →
            </button>
          </div>

          {generated && (
            <div className="mt-4 space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
              {/* Header */}
              <div
                className="flex items-center justify-between rounded-lg px-4 py-3 text-xs font-bold text-white"
                style={{ backgroundColor: accent }}
              >
                <span>Brand Header</span>
                <span>Home · Menu · Contact</span>
              </div>

              {/* Content Blocks */}
              <div className={layout === "Grid" ? "grid grid-cols-3 gap-3" : "space-y-2"}>
                {["Hero / Intro", "Featured Items", "Specials"].map((blk) => (
                  <div
                    key={blk}
                    className="rounded-lg border border-slate-200 bg-white p-3 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  >
                    {blk}
                  </div>
                ))}
              </div>

              {/* Contact Section */}
              <div className="rounded-lg border border-dashed border-slate-300 bg-white p-3 text-[11px] text-slate-500 dark:border-slate-700 dark:bg-slate-900">
                Contact Section — Generated from: "{requirements}"
              </div>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
