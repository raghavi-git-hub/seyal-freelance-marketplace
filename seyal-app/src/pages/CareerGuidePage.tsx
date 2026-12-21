import React, { useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { AppShell } from "../components/AppShell";

interface GuideMsg {
  sender: "user" | "ai";
  text: string;
}

const BEGINNER_JOBS = [
  { title: "Simple Landing Page (HTML/CSS)", budget: "₹500", tag: "Beginner-Friendly" },
  { title: "Python CSV Cleanup Script", budget: "₹750", tag: "Beginner-Friendly" },
  { title: "Responsive Login Page UI", budget: "₹500", tag: "Beginner-Friendly" },
];

export default function CareerGuidePage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<GuideMsg[]>([
    {
      sender: "ai",
      text: "Hi! Tell me what skills you know (e.g. \"I know HTML, CSS and a little Python\"), and I'll suggest job categories, a beginner project, and your next skill step.",
    },
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const lower = input.toLowerCase();
    const cats =
      lower.includes("html") || lower.includes("css") || lower.includes("react")
        ? "Programming & Technology, Graphics & Design"
        : lower.includes("python")
        ? "Data & Analytics, AI Services"
        : "Digital Marketing, Writing & Translation";
    const project = lower.includes("python")
      ? "Simple automation script or landing page, small budget (₹500–₹800)"
      : "Simple landing page, small budget (₹500)";
    const tip = lower.includes("html")
      ? "Learn JavaScript basics next to unlock interactive React jobs."
      : "Build 2 small portfolio samples to stand out to first-time clients.";

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: input.trim() },
      {
        sender: "ai",
        text: `Suggested Categories: ${cats}\nBeginner Project: ${project}\nSkill Tip: ${tip}`,
      },
    ]);
    setInput("");
  };

  return (
    <AppShell title="AI Freelance Career Guide">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="flex h-[520px] flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-8">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
            <Sparkles className="h-4 w-4 text-amber-500" />
            <h2 className="text-sm font-bold">Career Guide Chat</h2>
          </div>

          <div className="my-4 flex-1 space-y-3 overflow-y-auto pr-1">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-xs ${
                    m.sender === "user"
                      ? "bg-amber-500 text-white"
                      : "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="flex gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='e.g. "I know HTML, CSS and a little Python"'
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
            <button
              type="submit"
              className="rounded-xl bg-amber-500 px-4 py-2.5 text-white hover:bg-amber-600"
              aria-label="Send"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
          <h3 className="text-sm font-bold">Recommended Jobs</h3>
          <div className="mt-4 space-y-3">
            {BEGINNER_JOBS.map((j) => (
              <div
                key={j.title}
                className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/50"
              >
                <span className="inline-block rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                  {j.tag}
                </span>
                <p className="mt-1.5 text-xs font-bold text-slate-900 dark:text-white">{j.title}</p>
                <p className="text-[11px] text-slate-500">Budget: {j.budget}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
