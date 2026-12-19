"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  DollarSign,
  Eye,
  FileCheck2,
  LayoutDashboard,
  MessageSquare,
  Search,
  Send,
  Sparkles,
  Wallet,
  ArrowUpRight,
  TrendingUp,
  Clock,
} from "lucide-react";
import { EARNINGS_SERIES, PROJECTS } from "@/lib/marketplace-data";
import {
  AnimatedLineChart,
  AnimatedProgressBar,
  Badge,
  Button,
  Card,
  PageTransition,
  ScrollReveal,
  Sidebar,
  StatCard,
  useToast,
  type SidebarItem,
} from "@/components/ui";

const NAV_ITEMS: SidebarItem[] = [
  { id: "overview", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { id: "jobs", label: "Explore Jobs", icon: <Search className="h-4 w-4" />, href: "/projects" },
  { id: "proposals", label: "My Proposals", icon: <Send className="h-4 w-4" />, badge: "6" },
  { id: "messages", label: "Messages", icon: <MessageSquare className="h-4 w-4" />, badge: "2", href: "/messages" },
  { id: "profile", label: "My Profile", icon: <Sparkles className="h-4 w-4" />, href: "/freelancer/profile" },
];

const APPLIED_ROWS = [
  { id: "a1", project: "Stripe Metered Billing Portal", client: "LinearLabs", bid: "$8,200", date: "2d ago", status: "Shortlisted" as const },
  { id: "a2", project: "Fintech Analytics Design System", client: "NovaPay", bid: "$11,400", date: "4d ago", status: "Interviewing" as const },
  { id: "a3", project: "LLM Support Copilot UI", client: "Heliox AI", bid: "$13,800", date: "1w ago", status: "Under Review" as const },
  { id: "a4", project: "Next.js Security Admin Portal", client: "Vertix Cloud", bid: "$14,900", date: "9d ago", status: "Submitted" as const },
];

const statusVariant = {
  Shortlisted: "emerald",
  Interviewing: "cyan",
  "Under Review": "amber",
  Submitted: "neutral",
} as const;

export function FreelancerDashboardView() {
  const { pushToast } = useToast();
  const [activeNav, setActiveNav] = useState("overview");
  const [appliedIds, setAppliedIds] = useState<string[]>([]);

  const handleQuickApply = (id: string, title: string) => {
    setAppliedIds((prev) => [...prev, id]);
    pushToast("Quick application sent!", {
      description: `Proposal drafted for "${title}".`,
      type: "success",
    });
  };

  return (
    <PageTransition className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row">
        <Sidebar
          title="Talent Workspace"
          items={NAV_ITEMS}
          activeId={activeNav}
          onSelect={setActiveNav}
          user={{
            name: "Marcus Chen",
            role: "Top Rated · $130/hr",
            initials: "MC",
            gradient: "from-blue-600 to-emerald-400",
            online: true,
          }}
        />

        <div className="min-w-0 flex-1 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[var(--fm-border)] bg-[var(--fm-surface-solid)] p-6 shadow-sm">
            <div>
              <Badge variant="violet">PERSONAL WORKSPACE</Badge>
              <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--fm-ink)] sm:text-3xl">
                Welcome back, <span className="text-violet-500">Marcus</span>
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--fm-muted)]">
                Your profile appeared in 142 client searches this week — 2 proposals shortlisted.
              </p>
            </div>
            <Link href="/projects">
              <Button rightIcon={<ArrowUpRight className="h-4 w-4" />}>
                Browse Projects
              </Button>
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Monthly Earnings"
              value={14280}
              prefix="$"
              delta="+18.4%"
              icon={<DollarSign className="h-5 w-5" />}
              hint="vs $12,060 last month"
            />
            <StatCard
              label="In Escrow"
              value={6400}
              prefix="$"
              delta="2 milestones"
              deltaVariant="cyan"
              icon={<Wallet className="h-5 w-5" />}
              hint="Protected payouts"
            />
            <StatCard
              label="Active Proposals"
              value={6}
              delta="2 shortlisted"
              deltaVariant="amber"
              icon={<FileCheck2 className="h-5 w-5" />}
              hint="68% interview rate"
            />
            <StatCard
              label="Profile Views"
              value={318}
              delta="+34% wk"
              deltaVariant="violet"
              icon={<Eye className="h-5 w-5" />}
              hint="Top 5% in category"
            />
          </div>

          <ScrollReveal>
            <Card padding="lg">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-violet-500" />
                    <h2 className="text-lg font-bold text-[var(--fm-ink)]">
                      Earnings Overview
                    </h2>
                  </div>
                  <p className="mt-1 text-xs text-[var(--fm-muted)]">
                    Cleared milestone payouts over the last 6 months
                  </p>
                </div>
                <Badge variant="emerald">$59,680 Total (H2)</Badge>
              </div>
              <AnimatedLineChart data={EARNINGS_SERIES} />
            </Card>
          </ScrollReveal>

          <ScrollReveal>
            <Card padding="lg" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-[var(--fm-ink)]">
                    Applied Projects
                  </h2>
                  <p className="mt-1 text-xs text-[var(--fm-muted)]">
                    Keep track of your recent applications
                  </p>
                </div>
                <Badge variant="neutral">{APPLIED_ROWS.length} Active</Badge>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[580px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-[var(--fm-border)] text-[11px] uppercase tracking-wider text-[var(--fm-muted)]">
                      <th className="pb-3 font-semibold">Project</th>
                      <th className="pb-3 font-semibold">Client</th>
                      <th className="pb-3 font-semibold">Your Bid</th>
                      <th className="pb-3 font-semibold">Submitted</th>
                      <th className="pb-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--fm-border)]">
                    {APPLIED_ROWS.map((row) => (
                      <tr key={row.id} className="transition hover:bg-slate-500/5">
                        <td className="py-4 font-semibold text-[var(--fm-ink)]">{row.project}</td>
                        <td className="py-4 text-[var(--fm-muted)]">{row.client}</td>
                        <td className="py-4 font-semibold tabular-nums text-[var(--fm-ink)]">{row.bid}</td>
                        <td className="py-4 text-[var(--fm-muted)]">{row.date}</td>
                        <td className="py-4">
                          <Badge variant={statusVariant[row.status]}>{row.status}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </ScrollReveal>

          <ScrollReveal>
            <Card padding="lg" className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-violet-500" />
                  <div>
                    <h2 className="text-lg font-bold text-[var(--fm-ink)]">
                      Recommended for You
                    </h2>
                    <p className="text-xs text-[var(--fm-muted)]">
                      Projects matched to your skills
                    </p>
                  </div>
                </div>
                <Badge variant="violet">AI Skill Matched</Badge>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {PROJECTS.slice(0, 2).map((proj) => {
                  const applied = appliedIds.includes(proj.id);

                  return (
                    <div
                      key={proj.id}
                      className="flex flex-col gap-4 rounded-2xl border border-[var(--fm-border)] bg-slate-500/[0.03] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-lg"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="violet">
                          {proj.budgetType} · {proj.budgetLabel}
                        </Badge>
                        <Badge variant="emerald">{proj.matchScore}% Match</Badge>
                      </div>

                      <h3 className="text-base font-bold text-[var(--fm-ink)]">
                        {proj.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[var(--fm-muted)]">
                        {proj.description}
                      </p>

                      <AnimatedProgressBar
                        value={proj.matchScore}
                        label="Skill Fit Score"
                      />

                      <div className="mt-auto flex items-center justify-between gap-2 border-t border-[var(--fm-border)] pt-4">
                        <span className="text-xs text-[var(--fm-muted)]">
                          {proj.client}
                        </span>
                        <Button
                          size="sm"
                          variant={applied ? "secondary" : "primary"}
                          disabled={applied}
                          onClick={() => handleQuickApply(proj.id, proj.title)}
                        >
                          {applied ? "Applied ✓" : "Quick Apply"}
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </ScrollReveal>
        </div>
      </div>
    </PageTransition>
  );
}
