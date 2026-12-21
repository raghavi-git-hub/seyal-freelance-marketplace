import React, { useState } from "react";
import { AlertTriangle, ArrowLeft, CheckCircle2, Lock, ShieldAlert, ShieldCheck } from "lucide-react";
import { AppShell } from "../components/AppShell";

type SafeTopic = "badges" | "scams" | "payment" | "tips" | null;

const SCAMS = [
  { name: "1. Fake Advance-Fee Jobs", spot: "Asks you to pay a 'registration' or 'security' fee.", do: "Never pay to get a job. Report immediately." },
  { name: "2. Payment Outside Platform", spot: "Asks to pay via Telegram, WhatsApp, or direct UPI.", do: "Refuse politely and keep all payments in seyal. escrow." },
  { name: "3. Fake Cheques / Screenshots", spot: "Sends a fake payment screenshot before work.", do: "Only start work when escrow shows 'In escrow'." },
  { name: "4. Requests for Personal Details", spot: "Asks for Aadhaar, PAN, OTP, or bank password.", do: "Never share sensitive IDs or passwords in chat." },
  { name: "5. Too-Good-To-Be-True Offers", spot: "Offers ₹50,000 for 10 minutes of typing.", do: "Ignore unrealistic offers and verify client history." },
  { name: "6. Fake Test Projects", spot: "Asks for a full website as a 'free test'.", do: "Only share watermarked previews or small 10% samples." },
  { name: "7. Phishing Links", spot: "Sends shortened links to 'verify your account'.", do: "Never click unknown external login links." },
  { name: "8. Impersonation", spot: "Claims to be 'seyal. Support' asking for your password.", do: "seyal. staff will never ask for your password or OTP." },
];

export default function SafeZonePage() {
  const [activeTopic, setActiveTopic] = useState<SafeTopic>(null);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportedUser, setReportedUser] = useState("");
  const [reason, setReason] = useState("Asked for payment outside platform");
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportedUser.trim() || !description.trim()) return;
    const raw = localStorage.getItem("seyal_safety_reports");
    const list = raw ? JSON.parse(raw) : [];
    list.push({
      reportedUser: reportedUser.trim(),
      reason,
      description: description.trim(),
      date: new Date().toISOString(),
    });
    localStorage.setItem("seyal_safety_reports", JSON.stringify(list));
    setSubmitted(true);
    setTimeout(() => {
      setReportOpen(false);
      setSubmitted(false);
      setReportedUser("");
      setDescription("");
    }, 1500);
  };

  return (
    <AppShell title="Safe Beginner Zone">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Stay Safe on seyal.</h2>
            <p className="mt-1 text-xs text-slate-500">
              Click any card below to read the full safety guide.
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

        {activeTopic === null ? (
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { id: "badges" as const, title: "Verified Client Badges", desc: "What the badge means, 5 verification checks, and how to verify.", icon: ShieldCheck },
              { id: "scams" as const, title: "Scam Awareness Guide", desc: "8 common freelance scams, how to spot them, and what to do.", icon: AlertTriangle },
              { id: "payment" as const, title: "Safe Payment Instructions", desc: "Step-by-step escrow rules and how to raise a payment dispute.", icon: Lock },
              { id: "tips" as const, title: "Beginner Safety Tips", desc: "10 essential rules every beginner freelancer should follow.", icon: ShieldAlert },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveTopic(card.id)}
                  className="rounded-2xl border border-slate-200/80 bg-white p-6 text-left shadow-sm transition hover:border-amber-400 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/50">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-slate-900 dark:text-white">{card.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">{card.desc}</p>
                  <span className="mt-3 inline-block text-xs font-semibold text-amber-600">
                    Read Guide →
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setActiveTopic(null)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Safe Zone
            </button>

            {activeTopic === "badges" && (
              <div className="mt-4 space-y-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Verified Client Badges</h3>
                <p>The green Verified badge means the client has confirmed their identity and payment method on seyal. If a client has no badge, always insist on 100% escrow funding before starting.</p>
                <p className="font-semibold text-slate-900 dark:text-white">5 Verification Checks:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Email & phone number verified</li>
                  <li>Payment method / escrow enabled</li>
                  <li>Clear project scope & realistic budget</li>
                  <li>Past completed hires or reviews</li>
                  <li>On-platform communication only</li>
                </ul>
              </div>
            )}

            {activeTopic === "scams" && (
              <div className="mt-4 space-y-3">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">8 Common Scams</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {SCAMS.map((s) => (
                    <div key={s.name} className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-800/50">
                      <p className="font-bold text-slate-900 dark:text-white">{s.name}</p>
                      <p className="mt-1 text-slate-600 dark:text-slate-300"><strong>How to spot:</strong> {s.spot}</p>
                      <p className="mt-1 text-emerald-700 dark:text-emerald-400"><strong>What to do:</strong> {s.do}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTopic === "payment" && (
              <div className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Safe Payment Instructions</h3>
                <ol className="list-decimal space-y-1.5 pl-5">
                  <li>Always keep all payments inside the seyal. platform.</li>
                  <li>Agree on clear milestones before writing code or designing.</li>
                  <li>Never share your bank password, UPI PIN, or OTP.</li>
                  <li>If a client asks to pay outside, decline and report them.</li>
                  <li>To raise a dispute, open Chat & Escrow and click Report Suspicious User.</li>
                </ol>
              </div>
            )}

            {activeTopic === "tips" && (
              <div className="mt-4 space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">10 Beginner Safety Tips</h3>
                <ol className="list-decimal space-y-1 pl-5">
                  <li>Keep all messages inside seyal. chat.</li>
                  <li>Wait for 'In escrow' status before starting work.</li>
                  <li>Never pay a fee to apply for a job.</li>
                  <li>Use watermarked previews for design drafts.</li>
                  <li>Never share OTPs or banking passwords.</li>
                  <li>Verify client badges before accepting rush jobs.</li>
                  <li>Save copies of all deliverables and timestamps.</li>
                  <li>Avoid clicking shortened external links.</li>
                  <li>Set realistic deadlines in writing.</li>
                  <li>Report any suspicious behavior immediately.</li>
                </ol>
              </div>
            )}
          </div>
        )}
      </div>

      {reportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <form onSubmit={handleReport} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Report Suspicious User</h3>
            {submitted ? (
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" /> Report saved! Our safety team will review it.
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Username or email *"
                  value={reportedUser}
                  onChange={(e) => setReportedUser(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
                />
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
                >
                  <option>Asked for payment outside platform</option>
                  <option>Fake job / advance fee scam</option>
                  <option>Asked for OTP or bank details</option>
                  <option>Abusive or spam behavior</option>
                </select>
                <textarea
                  rows={3}
                  required
                  placeholder="Describe what happened *"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
                />
                <input type="file" accept="image/*" className="w-full text-xs text-slate-500" />
                <div className="flex justify-end gap-2 pt-2">
                  <button type="button" onClick={() => setReportOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold">
                    Cancel
                  </button>
                  <button type="submit" className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white">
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
