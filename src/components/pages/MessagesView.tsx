"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Paperclip, Search, Send } from "lucide-react";
import { CONVERSATIONS } from "@/lib/marketplace-data";
import { Avatar, Badge, Button, Input, PageTransition, useToast } from "@/components/ui";

type Thread = (typeof CONVERSATIONS)[number];

export function MessagesView() {
  const { pushToast } = useToast();
  const [threads, setThreads] = useState<Thread[]>(CONVERSATIONS);
  const [activeId, setActiveId] = useState(CONVERSATIONS[0].id);
  const [draft, setDraft] = useState("");
  const [search, setSearch] = useState("");

  const active = threads.find((t) => t.id === activeId) ?? threads[0];
  const visibleThreads = threads.filter((t) =>
    t.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setThreads((prev) =>
      prev.map((t) =>
        t.id === active.id
          ? {
              ...t,
              preview: text,
              time: "now",
              unread: 0,
              messages: [
                ...t.messages,
                { id: `m-${Date.now()}`, mine: true, time: "Just now", text },
              ],
            }
          : t
      )
    );
    setDraft("");
  };

  return (
    <PageTransition className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[var(--fm-ink)] sm:text-3xl">
            Messages <span className="gradient-text">& Contracts</span>
          </h1>
          <p className="text-sm text-[var(--fm-muted)]">Real-time chat with files, milestones, and online status.</p>
        </div>
        <Badge variant="emerald">Encrypted Messaging</Badge>
      </div>

      <div className="glass-card grid min-h-[600px] overflow-hidden rounded-3xl lg:grid-cols-12">
        {/* Conversation List */}
        <div className="border-b border-[var(--fm-border)] p-4 lg:col-span-4 lg:border-b-0 lg:border-r">
          <div className="mb-4">
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search conversations..."
              leftIcon={<Search className="h-4 w-4" />}
            />
          </div>
          <div className="space-y-1.5">
            {visibleThreads.map((t) => {
              const isAct = t.id === active.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveId(t.id)}
                  className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl p-3 text-left transition ${
                    isAct
                      ? "bg-gradient-to-r from-violet-600/20 to-blue-500/15 ring-1 ring-violet-500/40"
                      : "hover:bg-slate-500/10"
                  }`}
                >
                  <Avatar initials={t.initials} gradient={t.gradient} online={t.online} size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-bold text-[var(--fm-ink)]">{t.name}</p>
                      <span className="text-[11px] text-[var(--fm-muted)]">{t.time}</span>
                    </div>
                    <div className="mt-0.5 flex items-center justify-between gap-2">
                      <p className="truncate text-xs text-[var(--fm-muted)]">{t.preview}</p>
                      {t.unread > 0 && (
                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-600 px-1.5 text-[10px] font-bold text-white">
                          {t.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Chat Window */}
        <div className="flex flex-col lg:col-span-8">
          <div className="flex items-center justify-between border-b border-[var(--fm-border)] px-6 py-4">
            <div className="flex items-center gap-3">
              <Avatar initials={active.initials} gradient={active.gradient} online={active.online} size="md" />
              <div>
                <p className="font-display text-sm font-bold text-[var(--fm-ink)]">{active.name}</p>
                <p className="text-xs text-emerald-400">
                  {active.online ? "● Online" : "Offline"} · {active.company}
                </p>
              </div>
            </div>
            <Badge variant="violet">Escrow Active</Badge>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-6">
            {active.messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${m.mine ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[82%] space-y-2 rounded-2xl px-4 py-3 text-sm ${
                    m.mine
                      ? "bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-[0_8px_24px_-8px_rgba(124,58,237,0.5)]"
                      : "border border-[var(--fm-border)] bg-slate-500/10 text-[var(--fm-ink)]"
                  }`}
                >
                  <p className="leading-relaxed">{m.text}</p>
                  {"attachment" in m && m.attachment && (
                    <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/15 px-3 py-2 text-xs">
                      <FileText className="h-4 w-4 shrink-0" />
                      <span className="truncate">{m.attachment}</span>
                    </div>
                  )}
                  <p className={`text-[10px] ${m.mine ? "text-white/70" : "text-[var(--fm-muted)]"}`}>{m.time}</p>
                </div>
              </motion.div>
            ))}

            {/* Animated Typing Indicator */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--fm-border)] bg-slate-500/10 px-3.5 py-2 text-xs text-[var(--fm-muted)]">
              <span className="flex gap-1">
                {[0, 0.18, 0.36].map((d) => (
                  <motion.span
                    key={d}
                    animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1, repeat: Infinity, delay: d }}
                    className="h-1.5 w-1.5 rounded-full bg-cyan-400"
                  />
                ))}
              </span>
              {active.name.split(" ")[0]} is typing...
            </div>
          </div>

          <form
            onSubmit={sendMessage}
            className="flex items-center gap-2.5 border-t border-[var(--fm-border)] p-4"
          >
            <button
              type="button"
              onClick={() => pushToast("Attachment picker ready (demo mode)", { type: "info" })}
              aria-label="Attach file"
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--fm-border)] text-[var(--fm-muted)] transition hover:border-violet-500/50 hover:text-[var(--fm-ink)]"
            >
              <Paperclip className="h-4 w-4" />
            </button>
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Write a message..."
              className="h-11 flex-1 rounded-xl border border-[var(--fm-border)] bg-[var(--fm-input)] px-4 text-sm text-[var(--fm-ink)] placeholder:text-[var(--fm-muted)] focus:border-violet-500 focus:outline-none"
            />
            <Button type="submit" rightIcon={<Send className="h-4 w-4" />}>
              Send
            </Button>
          </form>
        </div>
      </div>
    </PageTransition>
  );
}
