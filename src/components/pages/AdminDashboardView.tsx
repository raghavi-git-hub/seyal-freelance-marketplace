"use client";

import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Check,
  DollarSign,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import {
  ADMIN_CATEGORY_DONUT,
  ADMIN_MODERATION_QUEUE,
  ADMIN_SIGNUPS_BAR,
  EARNINGS_SERIES,
} from "@/lib/marketplace-data";
import {
  AnimatedBarChart,
  AnimatedDonutChart,
  AnimatedLineChart,
  Badge,
  Button,
  Card,
  PageTransition,
  ScrollReveal,
  StatCard,
  useToast,
} from "@/components/ui";

type QueueStatus = "Pending" | "Approved" | "Rejected";

export function AdminDashboardView() {
  const { pushToast } = useToast();
  const [queue, setQueue] = useState(
    ADMIN_MODERATION_QUEUE.map((row) => ({ ...row, status: row.status as QueueStatus }))
  );

  const act = (id: string, entity: string, status: QueueStatus) => {
    setQueue((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    pushToast(`${entity} ${status.toLowerCase()}`, {
      type: status === "Approved" ? "success" : "warning",
    });
  };

  const pendingCount = queue.filter((q) => q.status === "Pending").length;

  return (
    <PageTransition className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Badge variant="violet" icon={<ShieldCheck className="h-3 w-3" />}>
            Admin Console
          </Badge>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[var(--fm-ink)]">
            Marketplace <span className="gradient-text">Analytics & Moderation</span>
          </h1>
        </div>
        <Badge variant="emerald">System Healthy · 99.98% Uptime</Badge>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="30-Day GMV" value={2480000} prefix="$" delta="+24.1%" icon={<DollarSign className="h-5 w-5" />} />
        <StatCard label="Net Revenue" value={186400} prefix="$" delta="+19.6%" deltaVariant="cyan" icon={<BarChart3 className="h-5 w-5" />} />
        <StatCard label="Active Users" value={85412} delta="+3,240" deltaVariant="violet" icon={<Users className="h-5 w-5" />} />
        <StatCard
          label="Pending Queue"
          value={pendingCount}
          delta={pendingCount > 0 ? "Needs review" : "All clear"}
          deltaVariant={pendingCount > 0 ? "amber" : "emerald"}
          icon={<AlertTriangle className="h-5 w-5" />}
        />
      </div>

      {/* Animated Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        <ScrollReveal className="lg:col-span-5">
          <Card padding="lg" className="h-full space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-[var(--fm-ink)]">Revenue Growth</h2>
              <Badge variant="cyan">Line</Badge>
            </div>
            <AnimatedLineChart data={EARNINGS_SERIES} />
          </Card>
        </ScrollReveal>

        <ScrollReveal delay={0.08} className="lg:col-span-4">
          <Card padding="lg" className="h-full space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-[var(--fm-ink)]">Weekly Signups</h2>
              <Badge variant="violet">Bar</Badge>
            </div>
            <AnimatedBarChart data={ADMIN_SIGNUPS_BAR} />
          </Card>
        </ScrollReveal>

        <ScrollReveal delay={0.14} className="lg:col-span-3">
          <Card padding="lg" className="h-full space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-[var(--fm-ink)]">Category Share</h2>
              <Badge variant="emerald">Donut</Badge>
            </div>
            <AnimatedDonutChart data={ADMIN_CATEGORY_DONUT} size={136} />
          </Card>
        </ScrollReveal>
      </div>

      {/* Moderation Queue Table */}
      <ScrollReveal>
        <Card padding="lg" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-cyan-400" />
              <h2 className="font-display text-lg font-bold text-[var(--fm-ink)]">
                User & Project Moderation Queue
              </h2>
            </div>
            <Badge variant="amber">{pendingCount} pending</Badge>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--fm-border)] text-[11px] uppercase tracking-wider text-[var(--fm-muted)]">
                  <th className="pb-3 font-semibold">Entity</th>
                  <th className="pb-3 font-semibold">Type</th>
                  <th className="pb-3 font-semibold">Risk</th>
                  <th className="pb-3 font-semibold">Submitted</th>
                  <th className="pb-3 font-semibold">Status</th>
                  <th className="pb-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--fm-border)]">
                {queue.map((row) => (
                  <tr key={row.id} className="transition hover:bg-slate-500/5">
                    <td className="py-3.5">
                      <p className="font-semibold text-[var(--fm-ink)]">{row.entity}</p>
                      <p className="text-xs text-[var(--fm-muted)]">{row.owner}</p>
                    </td>
                    <td className="py-3.5 text-[var(--fm-ink-soft)]">{row.type}</td>
                    <td className="py-3.5">
                      <Badge
                        variant={row.risk === "High" ? "rose" : row.risk === "Medium" ? "amber" : "emerald"}
                      >
                        {row.risk}
                      </Badge>
                    </td>
                    <td className="py-3.5 text-[var(--fm-muted)]">{row.submitted}</td>
                    <td className="py-3.5">
                      <Badge
                        variant={
                          row.status === "Approved"
                            ? "emerald"
                            : row.status === "Rejected"
                            ? "rose"
                            : "neutral"
                        }
                      >
                        {row.status}
                      </Badge>
                    </td>
                    <td className="py-3.5">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          disabled={row.status === "Approved"}
                          onClick={() => act(row.id, row.entity, "Approved")}
                          leftIcon={<Check className="h-3.5 w-3.5 text-emerald-400" />}
                        >
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          disabled={row.status === "Rejected"}
                          onClick={() => act(row.id, row.entity, "Rejected")}
                          leftIcon={<X className="h-3.5 w-3.5" />}
                        >
                          Reject
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </ScrollReveal>
    </PageTransition>
  );
}
