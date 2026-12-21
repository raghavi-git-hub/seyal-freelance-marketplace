import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, Lock, ShieldAlert, ShieldCheck } from "lucide-react";
import { AppShell } from "../components/AppShell";

const SAFETY_CARDS = [
  {
    title: "Verified Client Badges",
    desc: "Look for the green Verified badge on client profiles before accepting work.",
    icon: ShieldCheck,
  },
  {
    title: "Scam Awareness Guide",
    desc: "Be cautious of unrealistic pay promises or urgent off-platform requests.",
    icon: AlertTriangle,
  },
  {
    title: "Safe Payment Instructions",
    desc: "Always pay and receive funds inside the seyal. escrow platform.",
    icon: Lock,
  },
  {
    title: "Beginner Safety Tips",
    desc: "Never share passwords, OTPs, or personal bank details in chat.",
    icon: ShieldAlert,
  },
];

export default function SafeZonePage() {
  const [reportOpen, setReportOpen] = useState(false);
  const [reportedUser, setReportedUser] = useState("");
  const [reason, setReason] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportedUser.trim() || !reason.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setReportOpen(false);
      setSubmitted(false);
      setReportedUser("");
      setReason("");
    }, 1500);
  };

  return (
    <AppShell title="Safe Beginner Zone">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Stay Safe on seyal.
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Essential guidelines for beginners to avoid scams and protect payments.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setReportOpen(true)}
            className="rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-rose-700"
          >
            Report Suspicious User
          </button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {SAFETY_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/50">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-sm font-bold text-slate-900 dark:text-white">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {reportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <form
            onSubmit={handleReport}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900"
          >
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Report Suspicious User
            </h3>
            {submitted ? (
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" /> Report submitted. Our safety team will review it.
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Username or email"
                  value={reportedUser}
                  onChange={(e) => setReportedUser(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
                />
                <textarea
                  rows={3}
                  required
                  placeholder="Describe what happened..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
                />
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setReportOpen(false)}
                    className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white"
                  >
                    Submit Report
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      )}
    </AppShell>
  );
}
