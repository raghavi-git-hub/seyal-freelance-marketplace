import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { AppShell } from "../components/AppShell";

const PLANS = [
  {
    name: "Free Starter",
    price: "₹0",
    period: "/forever",
    highlight: false,
    features: ["Basic freelancer profile", "Browse open jobs", "Standard escrow protection"],
  },
  {
    name: "Skill Builder",
    price: "₹299",
    period: "/month",
    highlight: true,
    features: [
      "Step-by-step profile guidance",
      "Portfolio layout tips",
      "Winning proposal templates",
      "Priority Beginner-Friendly badge",
    ],
  },
  {
    name: "Pro Freelancer",
    price: "₹799",
    period: "/month",
    highlight: false,
    features: [
      "Advanced portfolio analytics",
      "Profile view & conversion insights",
      "Featured placement in search",
    ],
  },
];

export default function MembershipPage() {
  const [selectedPlan, setSelectedPlan] = useState<string>(
    () => localStorage.getItem("seyal_membership_plan") || "Free Starter"
  );

  const choosePlan = (name: string) => {
    setSelectedPlan(name);
    localStorage.setItem("seyal_membership_plan", name);
  };

  return (
    <AppShell title="Smart Beginner Membership">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Choose a plan that fits your stage
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Active Plan: <strong className="text-amber-600">{selectedPlan}</strong>
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {PLANS.map((plan) => {
            const isCurrent = selectedPlan === plan.name;
            return (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-2xl border p-6 shadow-sm ${
                  plan.highlight
                    ? "border-amber-500 bg-amber-50/40 dark:border-amber-600 dark:bg-amber-950/20"
                    : "border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {plan.name}
                    </h3>
                    {plan.highlight && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-bold text-white">
                        <Sparkles className="h-3 w-3" /> Recommended
                      </span>
                    )}
                  </div>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-slate-900 dark:text-white">
                      {plan.price}
                    </span>
                    <span className="text-xs text-slate-500">{plan.period}</span>
                  </div>
                  <ul className="mt-5 space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => choosePlan(plan.name)}
                  className={`mt-6 w-full rounded-xl py-2.5 text-xs font-semibold transition ${
                    isCurrent
                      ? "bg-emerald-600 text-white"
                      : plan.highlight
                      ? "bg-amber-500 text-white hover:bg-amber-600"
                      : "border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  }`}
                >
                  {isCurrent ? "Current Plan ✓" : "Choose Plan"}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
