import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Bookmark, CheckCircle2, Wallet } from "lucide-react";
import { AppShell } from "../components/AppShell";
import {
  ProgressBar,
  SemiCircleGauge,
  StarRating,
  StatCard,
  StatusBadge,
} from "../components/ui";
import { useApp } from "../context/AppContext";
import { RECOMMENDED_JOBS } from "../data/mockData";

export default function FreelancerDashboardPage() {
  const { freelancerProfile, savedJobs, toggleSavedJob, escrowStatus } = useApp();
  const navigate = useNavigate();
  const [period, setPeriod] = useState<"monthly" | "yearly">("monthly");
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [withdrawn, setWithdrawn] = useState(false);
  const [applyJobTitle, setApplyJobTitle] = useState<string | null>(null);
  const [proposalSent, setProposalSent] = useState(false);

  const earned = escrowStatus === "Released" ? 500 : 0;
  const clientsCount = escrowStatus === "Released" ? 1 : 0;
  const chartData =
    period === "monthly"
      ? [
          { name: "Jul", earnings: 0 },
          { name: "Aug", earnings: 0 },
          { name: "Sep", earnings: 0 },
          { name: "Oct", earnings: 0 },
          { name: "Nov", earnings: 0 },
          { name: "Dec", earnings: earned },
        ]
      : [{ name: "2026", earnings: earned }];
  const stars = freelancerProfile.assessmentScore / 2;

  return (
    <AppShell title="Talent Hub — Freelancer Dashboard">
      <div className="space-y-6">
        {/* KPI Row */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total Earnings"
            value={`₹${earned.toLocaleString("en-IN")}`}
            caption={earned > 0 ? "From completed client task" : "Complete a client task to earn"}
            actionLabel="Withdraw earnings"
            onAction={() => {
              setWithdrawn(false);
              setWithdrawOpen(true);
            }}
          />
          <StatCard
            label="Clients Served"
            value={String(clientsCount)}
            caption={clientsCount > 0 ? "Active client completed" : "No completed tasks yet"}
            actionLabel="Open messages"
            onAction={() => navigate("/messages")}
          />
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <span className="text-xs font-medium text-slate-500">Profile Rating</span>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-3xl font-bold text-slate-900 dark:text-white">
                {stars.toFixed(1)}
              </span>
              <StarRating rating={stars} showValue={false} />
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Assessment: {freelancerProfile.assessmentScore}/10 Verified
            </p>
          </div>
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <SemiCircleGauge value={100} label="Profile complete" />
          </div>
        </div>

        {/* Chart + Top Skills */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Earnings Overview
                </h2>
                <p className="text-xs text-slate-500">Smooth revenue growth</p>
              </div>
              <div className="flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => setPeriod("monthly")}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                    period === "monthly" ? "bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white" : "text-slate-500"
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setPeriod("yearly")}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                    period === "yearly" ? "bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white" : "text-slate-500"
                  }`}
                >
                  Yearly
                </button>
              </div>
            </div>

            <div className="mt-4 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="earnGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#94A3B8" fontSize={12} />
                  <YAxis stroke="#94A3B8" fontSize={12} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="earnings"
                    stroke="#F59E0B"
                    strokeWidth={2.5}
                    fill="url(#earnGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Skills */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Top Skills & Experience
            </h2>
            <p className="text-xs text-slate-500">
              {freelancerProfile.category}
              {freelancerProfile.extraCollege ? ` · ${freelancerProfile.extraCollege}` : ""}
              {freelancerProfile.extraCerts ? ` · ${freelancerProfile.extraCerts}` : ""}
              {freelancerProfile.extraYearsExp ? ` · ${freelancerProfile.extraYearsExp}` : ""}
            </p>
            <div className="mt-4 space-y-4">
              {freelancerProfile.techSkills.length === 0 ? (
                <p className="text-xs text-slate-400">No skills added yet.</p>
              ) : (
                freelancerProfile.techSkills.map((sk) => (
                  <div key={sk}>
                    <div className="mb-1 flex justify-between text-xs font-medium">
                      <span>{sk}</span>
                      <span className="text-slate-500">Verified</span>
                    </div>
                    <ProgressBar value={Math.max(40, freelancerProfile.assessmentScore * 10)} />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Previous Projects + Recommended Jobs */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Previous & Active Projects
            </h2>
            <div className="mt-4 space-y-3">
              {[
                { title: "FinTech Login & Onboarding UI", client: "TechNova", amount: "₹500", status: "In Escrow" },
                { title: "SaaS Design System in Figma", client: "CloudScale", amount: "₹45,000", status: "Completed" },
                { title: "Mobile App Prototype", client: "FreshCart", amount: "₹22,000", status: "Pending" },
              ].map((p) => (
                <div
                  key={p.title}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{p.title}</p>
                    <p className="text-xs text-slate-500">Client: {p.client} · {p.amount}</p>
                  </div>
                  <StatusBadge status={p.status} />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Recommended Jobs
            </h2>
            <div className="mt-4 space-y-3">
              {RECOMMENDED_JOBS.map((job) => {
                const isSaved = savedJobs.includes(job.id);
                return (
                  <div
                    key={job.id}
                    className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold text-slate-900 dark:text-white">{job.title}</p>
                        <p className="text-[11px] text-slate-500">
                          {job.client} · {job.budget} · {job.posted}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleSavedJob(job.id)}
                        className={isSaved ? "text-amber-500" : "text-slate-400"}
                        aria-label="Save job"
                      >
                        <Bookmark className="h-4 w-4" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setProposalSent(false);
                        setApplyJobTitle(job.title);
                      }}
                      className="mt-2.5 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-600"
                    >
                      Apply Now
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Withdraw Modal */}
      {withdrawOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <Wallet className="h-5 w-5 text-amber-500" />
              <h3 className="text-base font-bold">Withdraw Earnings (Demo)</h3>
            </div>
            {withdrawn ? (
              <p className="mt-4 text-sm text-emerald-600">
                ✓ Demo withdrawal of ₹15,000 initiated to your linked UPI!
              </p>
            ) : (
              <p className="mt-3 text-xs text-slate-500">
                Available balance: ₹38,400. Prototype only — no real payout is processed.
              </p>
            )}
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setWithdrawOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold"
              >
                Close
              </button>
              {!withdrawn && (
                <button
                  type="button"
                  onClick={() => setWithdrawn(true)}
                  className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-white"
                >
                  Confirm Withdraw
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Proposal Drawer */}
      {applyJobTitle && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40">
          <div className="h-full w-full max-w-md bg-white p-6 shadow-xl dark:bg-slate-900">
            <h3 className="text-base font-bold">Submit Proposal</h3>
            <p className="mt-1 text-xs text-slate-500">{applyJobTitle}</p>
            {proposalSent ? (
              <div className="mt-6 flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" /> Proposal sent!
              </div>
            ) : (
              <textarea
                rows={5}
                defaultValue={`Hi! I scored ${freelancerProfile.assessmentScore}/10 on the seyal. ${freelancerProfile.interest} assessment and can deliver this cleanly.`}
                className="mt-4 w-full rounded-xl border border-slate-200 p-3 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            )}
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setApplyJobTitle(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold"
              >
                Close
              </button>
              {!proposalSent && (
                <button
                  type="button"
                  onClick={() => setProposalSent(true)}
                  className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-white"
                >
                  Send Proposal
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
