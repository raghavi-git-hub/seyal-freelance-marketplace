"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Filter, Search, ShieldCheck, SlidersHorizontal, Star } from "lucide-react";
import { PROJECTS, type Project } from "@/lib/marketplace-data";
import {
  Badge,
  Button,
  Card,
  Input,
  Modal,
  PageTransition,
  Textarea,
  useToast,
} from "@/components/ui";

const CATEGORIES = [
  "All",
  "Web & Full-Stack",
  "UI/UX & Product Design",
  "AI & Machine Learning",
  "Mobile Apps",
  "Security & DevOps",
  "Content & Copywriting",
];

export function ProjectsView({ initialQuery = "" }: { initialQuery?: string }) {
  const { pushToast } = useToast();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState("All");
  const [experience, setExperience] = useState("All");
  const [minBudget, setMinBudget] = useState(0);
  const [sortBy, setSortBy] = useState<"match" | "budget" | "recent">("match");
  const [selected, setSelected] = useState<Project | null>(null);
  const [bid, setBid] = useState("8500");
  const [coverLetter, setCoverLetter] = useState("");
  const [appliedIds, setAppliedIds] = useState<string[]>([]);

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const q = query.trim().toLowerCase();
      const mq =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.skills.some((s) => s.toLowerCase().includes(q));
      const mc = category === "All" || p.category === category;
      const me = experience === "All" || p.experience === experience;
      const mb = p.budgetValue >= minBudget;
      return mq && mc && me && mb;
    }).sort((a, b) => {
      if (sortBy === "budget") return b.budgetValue - a.budgetValue;
      if (sortBy === "recent") return a.proposals - b.proposals;
      return b.matchScore - a.matchScore;
    });
  }, [query, category, experience, minBudget, sortBy]);

  const openApply = (proj: Project) => {
    setSelected(proj);
    setBid(String(proj.budgetValue));
  };

  const submitApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setAppliedIds((prev) => [...prev, selected.id]);
    pushToast("Proposal submitted!", {
      description: `Bid of $${Number(bid).toLocaleString()} sent to ${selected.client}.`,
      type: "success",
    });
    setSelected(null);
    setCoverLetter("");
  };

  const netPayout = Math.round(Number(bid || 0) * 0.95);

  return (
    <PageTransition className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="cyan">Open Marketplace</Badge>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[var(--fm-ink)] sm:text-4xl">
            Explore <span className="gradient-text">high-trust projects</span>
          </h1>
          <p className="mt-1 text-sm text-[var(--fm-muted)]">
            Filter by budget, category, and experience — apply with transparent escrow bids.
          </p>
        </div>
        <span className="text-xs font-semibold text-[var(--fm-muted)]">
          Showing {filtered.length} of {PROJECTS.length} projects
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Filter Panel */}
        <Card padding="lg" className="h-fit space-y-6 lg:sticky lg:top-24 lg:col-span-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-sm font-bold text-[var(--fm-ink)]">
              <SlidersHorizontal className="h-4 w-4 text-cyan-400" /> Filters
            </span>
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setExperience("All");
                setMinBudget(0);
                setQuery("");
              }}
              className="cursor-pointer text-xs font-semibold text-cyan-400 hover:underline"
            >
              Reset
            </button>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--fm-muted)]">Category</p>
            <div className="space-y-1">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition ${
                    category === c
                      ? "bg-violet-500/20 text-[var(--fm-ink)] ring-1 ring-violet-500/40"
                      : "text-[var(--fm-muted)] hover:bg-slate-500/10 hover:text-[var(--fm-ink)]"
                  }`}
                >
                  <span>{c}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-[11px] font-semibold uppercase tracking-wider text-[var(--fm-muted)]">
              <span>Min Budget</span>
              <span className="text-cyan-400">${minBudget.toLocaleString()}+</span>
            </div>
            <input
              type="range"
              min={0}
              max={15000}
              step={1000}
              value={minBudget}
              onChange={(e) => setMinBudget(Number(e.target.value))}
              className="w-full accent-violet-500"
              aria-label="Minimum budget"
            />
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--fm-muted)]">Experience</p>
            <div className="flex flex-wrap gap-1.5">
              {["All", "Intermediate", "Senior", "Expert"].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setExperience(lvl)}
                  className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition ${
                    experience === lvl
                      ? "border-cyan-400/60 bg-cyan-500/15 text-cyan-300"
                      : "border-[var(--fm-border)] text-[var(--fm-muted)] hover:text-[var(--fm-ink)]"
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Results Column */}
        <div className="space-y-4 lg:col-span-9">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex-1">
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search React, AI, Figma, Stripe..."
                leftIcon={<Search className="h-4 w-4" />}
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "match" | "budget" | "recent")}
              aria-label="Sort projects"
              className="h-11 rounded-xl border border-[var(--fm-border)] bg-[var(--fm-input)] px-4 text-sm text-[var(--fm-ink)] focus:border-violet-500 focus:outline-none"
            >
              <option value="match">Sort: Best Match</option>
              <option value="budget">Sort: Highest Budget</option>
              <option value="recent">Sort: Fewest Proposals</option>
            </select>
          </div>

          <div className="space-y-4">
            {filtered.map((proj) => {
              const applied = appliedIds.includes(proj.id);
              return (
                <Card key={proj.id} hover padding="lg" className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="violet">
                        {proj.budgetType} · {proj.budgetLabel}
                      </Badge>
                      <Badge variant="emerald">{proj.matchScore}% Match</Badge>
                      <Badge variant="neutral">{proj.experience}</Badge>
                    </div>
                    <span className="text-xs text-[var(--fm-muted)]">{proj.postedAgo}</span>
                  </div>

                  <div>
                    <h2 className="font-display text-xl font-bold text-[var(--fm-ink)]">{proj.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--fm-muted)]">{proj.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {proj.skills.map((s) => (
                      <Badge key={s} variant="neutral">
                        {s}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--fm-border)] pt-4">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--fm-muted)]">
                      <span className="inline-flex items-center gap-1 font-medium text-[var(--fm-ink-soft)]">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> {proj.client}
                      </span>
                      <span className="inline-flex items-center gap-1 text-amber-400">
                        <Star className="h-3.5 w-3.5 fill-amber-400" /> {proj.clientRating}
                      </span>
                      <span>{proj.proposals} proposals · {proj.duration}</span>
                    </div>
                    <Button
                      size="sm"
                      variant={applied ? "secondary" : "primary"}
                      disabled={applied}
                      onClick={() => openApply(proj)}
                    >
                      {applied ? "Applied ✓" : "View & Apply"}
                    </Button>
                  </div>
                </Card>
              );
            })}

            {filtered.length === 0 && (
              <Card className="py-14 text-center">
                <Filter className="mx-auto mb-3 h-7 w-7 text-[var(--fm-muted)]" />
                <p className="font-display text-lg font-bold text-[var(--fm-ink)]">No matching projects</p>
                <p className="mt-1 text-sm text-[var(--fm-muted)]">Try lowering the minimum budget or clearing filters.</p>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title="Submit a Proposal"
        subtitle={selected ? `${selected.title} · ${selected.client}` : undefined}
      >
        {selected && (
          <form onSubmit={submitApply} className="space-y-4">
            <div className="rounded-2xl border border-[var(--fm-border)] bg-slate-500/5 p-4 text-xs">
              <p className="mb-2 font-semibold uppercase tracking-wider text-[var(--fm-muted)]">Key Deliverables</p>
              <ul className="space-y-1.5 text-[var(--fm-ink-soft)]">
                {selected.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> {d}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Your Bid (USD)"
                type="number"
                value={bid}
                onChange={(e) => setBid(e.target.value)}
                required
              />
              <div className="flex flex-col justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5">
                <span className="text-[11px] font-medium text-emerald-300">Net Payout (5% fee)</span>
                <span className="font-display text-lg font-bold tabular-nums text-emerald-400">
                  ${netPayout.toLocaleString()}
                </span>
              </div>
            </div>

            <Textarea
              label="Cover Letter"
              rows={4}
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
              placeholder="Explain your relevant experience, approach, and milestone schedule..."
              required
            />

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="secondary" onClick={() => setSelected(null)}>
                Cancel
              </Button>
              <Button type="submit">Submit Proposal</Button>
            </div>
          </form>
        )}
      </Modal>
    </PageTransition>
  );
}
