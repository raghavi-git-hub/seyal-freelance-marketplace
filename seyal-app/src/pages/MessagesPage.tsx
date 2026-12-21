import React, { useState } from "react";
import { Check, Paperclip, Send, ShieldCheck } from "lucide-react";
import { AppShell } from "../components/AppShell";
import { Avatar, StatusBadge } from "../components/ui";
import { useApp } from "../context/AppContext";

export default function MessagesPage() {
  const { messages, sendMessage, escrowStatus, advanceEscrow, role } = useApp();
  const [input, setInput] = useState("");
  const [searchConv, setSearchConv] = useState("");
  const [learningDone, setLearningDone] = useState<boolean[]>([true, false, false, false, false]);

  const amount = 500;
  const fee = 25;
  const total = amount + fee;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage(input);
    setInput("");
  };

  return (
    <AppShell title="Shared Chat & Escrow Payment">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Conversation List */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-3">
          <input
            type="text"
            value={searchConv}
            onChange={(e) => setSearchConv(e.target.value)}
            placeholder="Search chats..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          />
          <div className="mt-3 space-y-2">
            {[
              { name: "Aarav Mehta", project: "Login Page UI", unread: 0, active: true },
              { name: "Priya Sharma", project: "React Auth Flow", unread: 2, active: false },
            ]
              .filter((c) => c.name.toLowerCase().includes(searchConv.toLowerCase()))
              .map((c) => (
                <div
                  key={c.name}
                  className={`flex items-center justify-between rounded-xl p-2.5 text-xs ${
                    c.active
                      ? "bg-indigo-50 text-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-200"
                      : "hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Avatar initials={c.name.slice(0, 2)} size="sm" />
                    <div>
                      <p className="font-semibold">{c.name}</p>
                      <p className="text-[11px] text-slate-500">{c.project}</p>
                    </div>
                  </div>
                  {c.unread > 0 && (
                    <span className="rounded-full bg-amber-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                      {c.unread}
                    </span>
                  )}
                </div>
              ))}
          </div>
        </div>

        {/* Center: Chat Thread */}
        <div className="flex h-[560px] flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
          <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
            <h2 className="text-sm font-bold">Project: Responsive Login Page UI</h2>
            <p className="text-xs text-slate-500">
              TechNova Solutions ↔ Aarav Mehta · Acting as{" "}
              <strong className="uppercase">{role}</strong>
            </p>
          </div>

          <div className="my-4 flex-1 space-y-3 overflow-y-auto pr-1">
            {messages.map((m) => {
              const isMine = m.sender === role;
              return (
                <div
                  key={m.id}
                  className={`flex flex-col ${isMine ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs ${
                      m.sender === "client"
                        ? "bg-indigo-50 text-slate-900 dark:bg-indigo-950/60 dark:text-slate-100"
                        : "bg-amber-50 text-slate-900 dark:bg-amber-950/50 dark:text-slate-100"
                    }`}
                  >
                    <p>{m.text}</p>
                    {m.attachment && (
                      <div className="mt-1.5 inline-flex items-center gap-1 rounded-lg bg-white/80 px-2 py-1 text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                        <Paperclip className="h-3 w-3" /> {m.attachment}
                      </div>
                    )}
                  </div>
                  <span className="mt-1 text-[10px] text-slate-400">
                    {m.time} · ✓✓
                  </span>
                </div>
              );
            })}
          </div>

          <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Write a message..."
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 p-2.5 text-white hover:bg-indigo-700"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* Right: Payment & Escrow Panel */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold">Payment & Escrow</h2>
            <StatusBadge status={escrowStatus} />
          </div>

          <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
            <ShieldCheck className="h-3.5 w-3.5" /> Prototype: no real payment
          </div>

          <div className="mt-4 space-y-2 border-b border-slate-100 pb-4 text-xs dark:border-slate-800">
            <div className="flex justify-between">
              <span className="text-slate-500">Project Amount</span>
              <span className="font-semibold">₹{amount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Platform Fee (5%)</span>
              <span className="font-semibold">₹{fee}</span>
            </div>
            <div className="flex justify-between text-sm font-bold text-slate-900 dark:text-white">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>

          {/* Escrow Stepper */}
          <div className="mt-4 space-y-3">
            <p className="text-xs font-semibold text-slate-500">Transaction Status</p>
            {(["Pending", "In escrow", "Released"] as const).map((step, idx) => {
              const order = { Pending: 0, "In escrow": 1, Released: 2 };
              const done = order[escrowStatus] >= idx;
              return (
                <div key={step} className="flex items-center gap-2.5 text-xs">
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${
                      done
                        ? "bg-emerald-500 text-white"
                        : "bg-slate-100 text-slate-400 dark:bg-slate-800"
                    }`}
                  >
                    {done ? <Check className="h-3 w-3" /> : idx + 1}
                  </span>
                  <span className={done ? "font-semibold text-slate-900 dark:text-white" : "text-slate-400"}>
                    {step}
                  </span>
                </div>
              );
            })}
          </div>

          {role === "client" ? (
            <button
              type="button"
              disabled={escrowStatus === "Released"}
              onClick={advanceEscrow}
              className="mt-6 w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {escrowStatus === "Pending"
                ? "Pay (demo) → Move to Escrow"
                : escrowStatus === "In escrow"
                ? "Approve & Release Payment"
                : "Payment Released ✓"}
            </button>
          ) : (
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-3 text-center text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {escrowStatus === "Pending"
                ? "Waiting for client to fund escrow."
                : escrowStatus === "In escrow"
                ? "Client funded ₹500 in escrow. Deliver work to receive payout."
                : "₹500 released to your earnings!"}
            </div>
          )}

          {/* Feature 6: Project Learning Mode */}
          <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
            <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
              Project Learning Mode
            </p>
            <div className="mt-2.5 space-y-2 text-xs">
              {[
                "Understand Client Requirements",
                "Plan Your Work",
                "Complete the Project",
                "Upload Final Delivery",
                "Request Client Feedback",
              ].map((stepLabel, idx) => (
                <label key={stepLabel} className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={learningDone[idx]}
                    onChange={() =>
                      setLearningDone((prev) => prev.map((v, i) => (i === idx ? !v : v)))
                    }
                    className="accent-amber-500"
                  />
                  <span className={learningDone[idx] ? "line-through text-slate-400" : ""}>
                    {stepLabel}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
