"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { FREELANCERS } from "@/lib/marketplace-data";
import {
  AnimatedProgressBar,
  Avatar,
  Badge,
  Button,
  Card,
  Input,
  Modal,
  PageTransition,
  ScrollReveal,
  Textarea,
  useToast,
} from "@/components/ui";

const PROFILE = FREELANCERS[0];
const PORTFOLIO_FILTERS = ["All", "Fintech", "AI & SaaS", "Design Systems", "Mobile"] as const;

export function FreelancerProfileView() {
  const { pushToast } = useToast();
  const [filter, setFilter] = useState<(typeof PORTFOLIO_FILTERS)[number]>("All");
  const [selectedProject, setSelectedProject] = useState<(typeof PROFILE.portfolio)[number] | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteBudget, setQuoteBudget] = useState("$10,000");
  const [quoteBrief, setQuoteBrief] = useState("");

  const filteredPortfolio =
    filter === "All" ? PROFILE.portfolio : PROFILE.portfolio.filter((p) => p.category === filter);

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteOpen(false);
    setQuoteBrief("");
    pushToast("Quote request sent!", {
      description: `Elena typically replies within ${PROFILE.responseTime}.`,
      type: "success",
    });
  };

  return (
    <PageTransition className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Cover Banner */}
      <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-violet-800 via-blue-700 to-cyan-500 p-8 sm:p-12">
        <div aria-hidden="true" className="absolute -right-12 -top-12 h-64 w-64 rounded-full bg-white/15 blur-3xl" />
        <div aria-hidden="true" className="absolute bottom-0 left-1/3 h-40 w-80 rounded-full bg-cyan-300/20 blur-3xl" />
        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <Badge variant="emerald" icon={<span className="h-2 w-2 rounded-full bg-emerald-400" />} className="!border-white/30 !bg-white/15 !text-white">
            Available for Q1 2027 Product Sprints
          </Badge>
          <span className="text-xs font-medium text-white/80">Member since 2021 · 54 completed contracts</span>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Main Column */}
        <div className="space-y-7 lg:col-span-8">
          {/* Identity Card */}
          <Card padding="lg">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <Avatar initials={PROFILE.initials} gradient={PROFILE.gradient} size="2xl" online ring />
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="font-display text-2xl font-extrabold text-[var(--fm-ink)] sm:text-3xl">
                    {PROFILE.name}
                  </h1>
                  <Badge variant="emerald" icon={<Sparkles className="h-3 w-3" />}>
                    Top Rated Plus
                  </Badge>
                  <Badge variant="blue" icon={<ShieldCheck className="h-3 w-3" />}>
                    Verified
                  </Badge>
                </div>
                <p className="text-sm font-medium text-[var(--fm-ink-soft)] sm:text-base">{PROFILE.role}</p>
                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[var(--fm-muted)]">
                  <span className="flex items-center gap-1 font-semibold text-amber-400">
                    <Star className="h-3.5 w-3.5 fill-amber-400" /> {PROFILE.rating} ({PROFILE.reviewsCount} reviews)
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {PROFILE.location} ({PROFILE.timezone})
                  </span>
                  <span className="flex items-center gap-1 text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" /> {PROFILE.jobSuccess}% Job Success
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> Replies in ~{PROFILE.responseTime}
                  </span>
                </div>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-[var(--fm-ink-soft)]">{PROFILE.bio}</p>
          </Card>

          {/* Animated Skill Bars */}
          <ScrollReveal>
            <Card padding="lg" className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-[var(--fm-ink)]">Verified Skills</h2>
                <Badge variant="violet">AI-Assessed Scores</Badge>
              </div>
              <div className="space-y-4">
                {PROFILE.skills.map((skill) => (
                  <AnimatedProgressBar
                    key={skill.name}
                    label={`${skill.name} · ${skill.category}`}
                    value={skill.level}
                    valueLabel={`${skill.level}%`}
                  />
                ))}
              </div>
            </Card>
          </ScrollReveal>

          {/* Filterable Portfolio Grid */}
          <ScrollReveal>
            <Card padding="lg" className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-display text-xl font-bold text-[var(--fm-ink)]">
                  Portfolio ({filteredPortfolio.length})
                </h2>
                <div className="flex flex-wrap gap-1.5 rounded-2xl border border-[var(--fm-border)] bg-slate-500/8 p-1">
                  {PORTFOLIO_FILTERS.map((tab) => {
                    const active = tab === filter;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setFilter(tab)}
                        className={`relative cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                          active ? "text-white" : "text-[var(--fm-muted)] hover:text-[var(--fm-ink)]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="portfolio-tab"
                            className="absolute inset-0 -z-0 rounded-xl bg-gradient-to-r from-violet-600 to-blue-500"
                          />
                        )}
                        <span className="relative z-10">{tab}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {filteredPortfolio.map((item) => (
                  <motion.button
                    key={item.id}
                    layout
                    type="button"
                    onClick={() => setSelectedProject(item)}
                    whileHover={{ y: -4 }}
                    className="group cursor-pointer overflow-hidden rounded-2xl border border-[var(--fm-border)] bg-slate-500/5 text-left transition hover:border-violet-500/50"
                  >
                    <div className={`relative flex h-40 items-end justify-between bg-gradient-to-br ${item.gradient} p-4`}>
                      <span className="rounded-full bg-black/35 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                        {item.category} · {item.year}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition group-hover:scale-110">
                        <ExternalLink className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-display text-sm font-bold text-[var(--fm-ink)]">{item.title}</h3>
                      <p className="mt-1 text-xs font-medium text-emerald-400">{item.impact}</p>
                    </div>
                  </motion.button>
                ))}
              </div>
            </Card>
          </ScrollReveal>

          {/* Reviews */}
          <ScrollReveal>
            <Card padding="lg" className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-[var(--fm-ink)]">Client Reviews</h2>
                <span className="flex items-center gap-1.5 text-sm font-semibold text-amber-400">
                  <Star className="h-4 w-4 fill-amber-400" /> {PROFILE.rating} avg
                </span>
              </div>
              <div className="space-y-4">
                {PROFILE.reviews.map((rev) => (
                  <div key={rev.id} className="rounded-2xl border border-[var(--fm-border)] bg-slate-500/5 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-[var(--fm-ink)]">{rev.author}</p>
                        <p className="text-xs text-[var(--fm-muted)]">{rev.company}</p>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <Badge variant="emerald">{rev.contractValue}</Badge>
                        <span className="text-[var(--fm-muted)]">{rev.date}</span>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--fm-ink-soft)]">“{rev.comment}”</p>
                  </div>
                ))}
              </div>
            </Card>
          </ScrollReveal>
        </div>

        {/* Sticky Hire Card */}
        <div className="lg:col-span-4">
          <div className="space-y-5 lg:sticky lg:top-24">
            <Card glow padding="lg" className="space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--fm-muted)]">Hourly Rate</p>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-extrabold gradient-text">${PROFILE.hourlyRate}</span>
                  <span className="text-sm text-[var(--fm-muted)]">/ hour</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <Button className="w-full" size="lg" onClick={() => setQuoteOpen(true)}>
                  Request a Quote
                </Button>
                <Link href="/messages" className="block">
                  <Button variant="secondary" className="w-full" leftIcon={<MessageSquare className="h-4 w-4" />}>
                    Send Message
                  </Button>
                </Link>
              </div>

              <div className="divide-y divide-[var(--fm-border)] border-t border-[var(--fm-border)] pt-2 text-sm">
                {[
                  ["Availability", PROFILE.availability],
                  ["Total Earned", PROFILE.totalEarned],
                  ["Completed Jobs", `${PROFILE.completedJobs} contracts`],
                  ["Repeat Clients", PROFILE.repeatClients],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between py-2.5">
                    <span className="text-[var(--fm-muted)]">{k}</span>
                    <span className="font-semibold text-[var(--fm-ink)]">{v}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card padding="md" className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--fm-ink)]">
                <Calendar className="h-4 w-4 text-cyan-400" /> Weekly Availability
              </div>
              <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-semibold">
                {[
                  ["M", true],
                  ["T", true],
                  ["W", true],
                  ["T", true],
                  ["F", false],
                  ["S", false],
                  ["S", false],
                ].map(([day, on], i) => (
                  <div
                    key={`${day}-${i}`}
                    className={`rounded-lg py-2 ${
                      on
                        ? "border border-violet-500/40 bg-violet-500/20 text-[var(--fm-ink)]"
                        : "border border-[var(--fm-border)] bg-slate-500/5 text-[var(--fm-muted)]"
                    }`}
                  >
                    {day}
                  </div>
                ))}
              </div>
              <p className="text-xs text-emerald-400">Next kickoff slot: Mon, Jan 5, 2027</p>
            </Card>
          </div>
        </div>
      </div>

      {/* Portfolio Case Study Modal */}
      <Modal
        open={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title}
        subtitle={selectedProject ? `${selectedProject.client} · ${selectedProject.category} · ${selectedProject.year}` : undefined}
      >
        {selectedProject && (
          <div className="space-y-5">
            <div className={`flex h-48 items-end rounded-2xl bg-gradient-to-br ${selectedProject.gradient} p-5`}>
              <span className="rounded-full bg-black/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                Outcome: {selectedProject.impact}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[var(--fm-ink-soft)]">{selectedProject.summary}</p>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--fm-muted)]">
                Key Deliverables
              </p>
              <ul className="space-y-1.5 text-sm text-[var(--fm-ink-soft)]">
                {selectedProject.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" /> {d}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="secondary" onClick={() => setSelectedProject(null)}>
                Close
              </Button>
              <Button
                onClick={() => {
                  setSelectedProject(null);
                  setQuoteOpen(true);
                }}
              >
                Hire for Similar Project
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Request a Quote Modal */}
      <Modal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        title="Request a Quote"
        subtitle={`Send a quick brief to ${PROFILE.name} — replies in ~${PROFILE.responseTime}.`}
      >
        <form onSubmit={handleQuoteSubmit} className="space-y-4">
          <Input
            label="Estimated Budget"
            value={quoteBudget}
            onChange={(e) => setQuoteBudget(e.target.value)}
            placeholder="$10,000"
            required
          />
          <Textarea
            label="Project Scope & Goals"
            rows={4}
            value={quoteBrief}
            onChange={(e) => setQuoteBrief(e.target.value)}
            placeholder="Share your timeline, core deliverables, and product stage..."
            required
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setQuoteOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Send Quote Request</Button>
          </div>
        </form>
      </Modal>
    </PageTransition>
  );
}
