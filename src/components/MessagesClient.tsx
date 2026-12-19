"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  CheckCircle2,
  CreditCard,
  IndianRupee,
  MessageSquare,
  Paperclip,
  Send,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { useSeyal } from "@/components/SeyalProvider";
import type { PaymentRecord, UserRole } from "@/lib/seyal-types";

export function MessagesClient() {
  const searchParams = useSearchParams();
  const {
    activeRole,
    setActiveRole,
    threads,
    sendMessage,
    freelancers,
    payments,
    allocateWorkWithPayment,
    withdrawEarnings,
    myFreelancer,
  } = useSeyal();

  const requestedThreadId = searchParams.get("thread");
  const [selectedThreadId, setSelectedThreadId] = useState<string>(
    requestedThreadId || threads[0]?.id || ""
  );
  const [draftText, setDraftText] = useState("");
  const [attachedFile, setAttachedFile] = useState("");

  // Shared Payment Panel state
  const [payAmount, setPayAmount] = useState("500");
  const [payMethod, setPayMethod] = useState<PaymentRecord["method"]>("UPI");
  const [paymentNotice, setPaymentNotice] = useState("");

  const activeThread =
    threads.find((t) => t.id === selectedThreadId) || threads[0];
  const threadFreelancer =
    freelancers.find((f) => f.id === activeThread?.freelancerId) ||
    freelancers[0];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThread) return;
    if (!draftText.trim() && !attachedFile) return;
    sendMessage(activeThread.id, activeRole, draftText, attachedFile || undefined);
    setDraftText("");
    setAttachedFile("");
  };

  const handleSharedPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Math.max(100, Number(payAmount) || 500);
    if (activeRole === "client" && activeThread) {
      allocateWorkWithPayment(
        threadFreelancer,
        activeThread.projectTitle,
        numeric,
        payMethod
      );
      sendMessage(
        activeThread.id,
        "client",
        `Funded ₹${numeric.toLocaleString("en-IN")} milestone payment via ${payMethod} for "${activeThread.projectTitle}".`
      );
      setPaymentNotice(
        `Client payment of ₹${numeric.toLocaleString("en-IN")} funded via ${payMethod}.`
      );
    } else if (activeRole === "freelancer" && activeThread) {
      withdrawEarnings(numeric, payMethod);
      sendMessage(
        activeThread.id,
        "freelancer",
        `Requested / withdrew ₹${numeric.toLocaleString("en-IN")} payout via ${payMethod}.`
      );
      setPaymentNotice(
        `Freelancer payout of ₹${numeric.toLocaleString("en-IN")} processed via ${payMethod}.`
      );
    }
  };

  return (
    <div className="flex min-h-screen flex-col ">
      <Navbar
        variant="workspace"
        accent={activeRole === "freelancer" ? "teal" : "navy"}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        {/* Header & Perspective Switcher */}
        <div className="flex flex-col justify-between gap-4 border border-[#2E2E2E] bg-[#EADCC8] p-6 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-[#2E2E2E] sm:text-3xl">
              Direct Chat &amp; Shared Payments
            </h1>
            <p className="mt-1 text-sm text-[#2E2E2E]/75">
              Direct Client ↔ Freelancer messaging with built-in milestone
              payments &amp; payouts.
            </p>
          </div>

          <div className="inline-flex rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] p-1">
            {(
              [
                ["client", "Chat as Client"],
                ["freelancer", "Chat as Freelancer"],
              ] as Array<[UserRole, string]>
            ).map(([roleKey, label]) => (
              <button
                key={roleKey}
                type="button"
                onClick={() => {
                  setActiveRole(roleKey);
                  setPaymentNotice("");
                }}
                className={`rounded-sm px-3.5 py-2 text-xs font-bold transition ${
                  activeRole === roleKey
                    ? roleKey === "freelancer"
                      ? "bg-[#A7B89F] text-[#2E2E2E] border border-[#2E2E2E]"
                      : "bg-[#2E2E2E] text-[#F7F2E8]"
                    : "text-[#2E2E2E]/70 hover:text-[#2E2E2E]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Conversation Threads */}
          <aside className="rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] p-4 lg:col-span-4">
            <h2 className="px-2 text-xs font-bold uppercase tracking-wider text-[#2E2E2E]/65">
              Conversations ({threads.length})
            </h2>
            <div className="mt-3 space-y-2.5">
              {threads.map((t) => {
                const active = activeThread?.id === t.id;
                const lastMsg = t.messages[t.messages.length - 1];
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedThreadId(t.id)}
                    className={`w-full rounded-sm border p-3 text-left transition ${
                      active
                        ? "border-[#2E2E2E] bg-[#EADCC8] shadow-[2px_2px_0_#D98B6B]"
                        : "border-[#2E2E2E]/35 bg-white hover:border-[#2E2E2E] hover:bg-[#EADCC8]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#2E2E2E]">
                        {activeRole === "client"
                          ? t.freelancerName
                          : t.clientName}
                      </span>
                      <span className="font-mono-num text-[11px] text-[#2E2E2E]/55">
                        {lastMsg?.timestamp}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] font-semibold text-[#A84E32]">
                      {t.projectTitle}
                    </p>
                    <p className="mt-1 truncate text-xs text-[#2E2E2E]/70">
                      {lastMsg?.text}
                    </p>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Center: Active Direct Chat */}
          <section className="flex flex-col rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] lg:col-span-5">
            {activeThread ? (
              <>
                <div className="flex items-center justify-between border-b border-[#2E2E2E] bg-[#EADCC8]/55 px-5 py-4">
                  <div>
                    <h2 className="font-display text-base font-bold text-[#2E2E2E]">
                      {activeThread.clientName} ↔ {activeThread.freelancerName}
                    </h2>
                    <p className="text-xs text-[#2E2E2E]/65">
                      {activeThread.projectTitle} &bull;{" "}
                      {activeThread.freelancerRole}
                    </p>
                  </div>
                  <Link
                    href={`/freelancer/profile?id=${activeThread.freelancerId}`}
                    className="rounded-sm border border-[#2E2E2E] bg-[#F7F2E8] px-2.5 py-1 text-xs font-bold text-[#A84E32] hover:bg-[#EADCC8]"
                  >
                    Profile
                  </Link>
                </div>

                <div className="flex-1 space-y-3 overflow-y-auto p-5 max-h-[380px] min-h-[300px] bg-[#F7F2E8]/60">
                  {activeThread.messages.map((msg) => {
                    const isSelf = msg.senderRole === activeRole;
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${
                          isSelf ? "items-end" : "items-start"
                        }`}
                      >
                        <span className="mb-1 text-[10px] font-semibold text-[#2E2E2E]/60">
                          {msg.senderName} ({msg.senderRole}) &bull;{" "}
                          {msg.timestamp}
                        </span>
                        <div
                          className={`max-w-[85%] rounded-sm border px-4 py-2.5 text-xs leading-relaxed ${
                            isSelf
                              ? activeRole === "freelancer"
                                ? "border-[#2E2E2E] bg-[#D98B6B] text-[#2E2E2E] font-medium"
                                : "border-[#2E2E2E] bg-[#2E2E2E] text-[#F7F2E8]"
                              : "border-[#2E2E2E] bg-white text-[#2E2E2E]"
                          }`}
                        >
                          <p>{msg.text}</p>
                          {msg.attachmentName && (
                            <p className="mt-1.5 inline-flex items-center gap-1 rounded-sm border border-[#2E2E2E]/20 bg-[#EADCC8]/60 px-2 py-0.5 text-[11px] font-medium text-[#2E2E2E]">
                              <Paperclip className="h-3 w-3" />
                              {msg.attachmentName}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <form
                  onSubmit={handleSend}
                  className="border-t border-[#2E2E2E] bg-[#FBF8F1] p-3.5"
                >
                  {attachedFile && (
                    <div className="mb-2 flex items-center justify-between rounded-sm border border-[#2E2E2E]/30 bg-[#EADCC8] px-3 py-1.5 text-xs text-[#2E2E2E]">
                      <span>Attached: {attachedFile}</span>
                      <button
                        type="button"
                        onClick={() => setAttachedFile("")}
                        className="font-bold text-[#A84E32]"
                      >
                        ×
                      </button>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <label
                      title="Attach reference file"
                      className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-[#2E2E2E] bg-white text-[#2E2E2E]/75 hover:bg-[#EADCC8]"
                    >
                      <Paperclip className="h-4 w-4" />
                      <input
                        type="file"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) setAttachedFile(file.name);
                        }}
                      />
                    </label>
                    <input
                      type="text"
                      value={draftText}
                      onChange={(e) => setDraftText(e.target.value)}
                      placeholder={`Message as ${activeRole}...`}
                      className="flex-1 rounded-sm border border-[#2E2E2E] bg-white px-3.5 py-2.5 text-sm text-[#2E2E2E] placeholder:text-[#2E2E2E]/45 focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Send message"
                      className={`inline-flex h-10 items-center gap-1.5 rounded-sm px-4 text-xs font-bold transition ${
                        activeRole === "freelancer"
                          ? "editorial-btn-terracotta"
                          : "editorial-btn-primary"
                      }`}
                    >
                      <Send className="h-3.5 w-3.5" />
                      Send
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="p-8 text-center text-sm text-[#2E2E2E]/65">
                <MessageSquare className="mx-auto h-8 w-8 text-[#2E2E2E]/35" />
                Select a conversation to start chatting.
              </div>
            )}
          </section>

          {/* Right: Shared Payment Option (Client Escrow & Freelancer Payout) */}
          <aside className="space-y-4 rounded-sm border border-[#2E2E2E] bg-[#EADCC8]/55 p-5 lg:col-span-3">
            <div className="flex items-center gap-2">
              {activeRole === "client" ? (
                <CreditCard className="h-5 w-5 text-[#A84E32]" />
              ) : (
                <Wallet className="h-5 w-5 text-[#4B5D44]" />
              )}
              <h2 className="font-display text-base font-bold text-[#2E2E2E]">
                {activeRole === "client"
                  ? "Client Payment"
                  : "Freelancer Payout"}
              </h2>
            </div>

            <p className="text-xs text-[#2E2E2E]/70">
              {activeRole === "client"
                ? "Fund a milestone directly inside this chat."
                : `Available balance: ₹${(myFreelancer?.availableBalance ?? 6500).toLocaleString("en-IN")}`}
            </p>

            <form onSubmit={handleSharedPayment} className="space-y-3">
              <div>
                <label
                  htmlFor="chat-pay-amount"
                  className="block text-xs font-bold text-[#2E2E2E]"
                >
                  Amount (₹)
                </label>
                <div className="relative mt-1">
                  <IndianRupee className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#2E2E2E]/55" />
                  <input
                    id="chat-pay-amount"
                    type="number"
                    min={100}
                    value={payAmount}
                    onChange={(e) => setPayAmount(e.target.value)}
                    className="font-mono-num w-full rounded-sm border border-[#2E2E2E] bg-white py-2 pl-8 pr-3 text-sm text-[#2E2E2E] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold text-[#2E2E2E]">
                  Method
                </span>
                <div className="mt-1 grid grid-cols-3 gap-1.5">
                  {(["UPI", "Card", "Bank Transfer"] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setPayMethod(m)}
                      className={`rounded-sm border py-1.5 text-[11px] font-bold transition ${
                        payMethod === m
                          ? activeRole === "freelancer"
                            ? "border-[#2E2E2E] bg-[#A7B89F] text-[#2E2E2E]"
                            : "border-[#2E2E2E] bg-[#2E2E2E] text-[#F7F2E8]"
                          : "border-[#2E2E2E]/50 bg-[#FBF8F1] text-[#2E2E2E]/75 hover:border-[#2E2E2E]"
                      }`}
                    >
                      {m === "Bank Transfer" ? "Bank" : m}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className={`w-full rounded-sm py-2.5 text-xs font-bold transition ${
                  activeRole === "freelancer"
                    ? "editorial-btn-terracotta"
                    : "editorial-btn-primary"
                }`}
              >
                {activeRole === "client"
                  ? "Fund Milestone"
                  : "Withdraw Payout"}
              </button>

              {paymentNotice && (
                <div className="flex items-start gap-1.5 rounded-sm border border-[#4B5D44] bg-[#E7EDE4] p-2.5 text-[11px] font-medium text-[#2E3B2A]">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4B5D44]" />
                  <span>{paymentNotice}</span>
                </div>
              )}
            </form>

            <div className="border-t border-[#2E2E2E]/25 pt-3">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#2E2E2E]/75">
                <ShieldCheck className="h-3.5 w-3.5 text-[#4B5D44]" />
                Recent Transactions
              </div>
              <div className="mt-2 space-y-2">
                {payments.slice(0, 3).map((p) => (
                  <div
                    key={p.id}
                    className="rounded-sm border border-[#2E2E2E]/25 bg-[#FBF8F1] px-2.5 py-2 text-[11px]"
                  >
                    <div className="flex justify-between font-bold text-[#2E2E2E]">
                      <span className="truncate">{p.title}</span>
                      <span className="font-mono-num">
                        ₹{p.amount.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <p className="text-[#2E2E2E]/65">
                      {p.status} &bull; {p.method}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
