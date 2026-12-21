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

  // Feature 4: First Project Challenge (localStorage)
  const [challengeTasks, setChallengeTasks] = useState<boolean[]>(() => {
    try {
      const raw = localStorage.getItem("seyal_challenge");
      return raw ? JSON.parse(raw) : [true, false, false, false];
    } catch {
      return [true, false, false, false];
    }
  });
  const toggleChallenge = (idx: number) => {
    const next = challengeTasks.map((v, i) => (i === idx ? !v : v));
    setChallengeTasks(next);
    localStorage.setItem("seyal_challenge", JSON.stringify(next));
  };
  const challengePoints = challengeTasks.filter(Boolean).length * 50;

  // Feature 9: Project Rescue Relay
  const [rescueStage, setRescueStage] = useState<number>(0);

  // Feature 1: Interactive Guided Onboarding
  const [tourStep, setTourStep] = useState<number | null>(null);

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
        {/* Feature 1: Interactive Guided Onboarding Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-900/60 dark:bg-amber-950/30">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Welcome, {freelancerProfile.fullName || "Freelancer"}!
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              1. Create Profile · 2. Find Jobs · 3. Apply
            </p>
          </div>
          <button
            type="button"
            onClick={() => setTourStep(1)}
            className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-600"
          >
            Start Guided Tour
          </button>
        </div>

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
        {/* End Previous Projects + Recommended Jobs */}

        {/* Previous Projects + Recommended Jobs */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Previous & Active Projects
            </h2>
            <div className="mt-4 space-y-3">
              {escrowStatus === "Pending" ? (
                <p className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-400 dark:border-slate-700">
                  No active or previous projects yet. Apply to a job or wait for a client hire.
                </p>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/50">
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Responsive Login Page UI
                    </p>
                    <p className="text-xs text-slate-500">Client · ₹500</p>
                  </div>
                  <StatusBadge status={escrowStatus === "Released" ? "Completed" : "In Escrow"} />
                </div>
              )}
            </div>
          </div>

          {/* Feature 4: First Project Challenge + Feature 9: Project Rescue Relay */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold">First Project Challenge</h2>
                <span className="text-xs font-bold text-amber-600">
                  Points: {challengePoints} / 200
                </span>
              </div>
              <div className="mt-2">
                <ProgressBar value={(challengePoints / 200) * 100} />
              </div>
              <div className="mt-4 space-y-2.5 text-xs">
                {[
                  "Complete your profile (+50)",
                  "Upload your portfolio (+50)",
                  "Find your first suitable job (+50)",
                  "Submit your first proposal (+50)",
                ].map((lbl, idx) => (
                  <label key={lbl} className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={challengeTasks[idx]}
                      onChange={() => toggleChallenge(idx)}
                      className="accent-amber-500"
                    />
                    <span className={challengeTasks[idx] ? "line-through text-slate-400" : ""}>
                      {lbl}
                    </span>
                  </label>
                ))}
              </div>
              {challengePoints === 200 && (
                <div className="mt-4 rounded-xl bg-emerald-50 p-2.5 text-center text-xs font-bold text-emerald-700">
                  🏆 Starter Badge Unlocked!
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold">Project Rescue Relay</h2>
                  <p className="text-xs text-slate-500">
                    Website for Cafe · Client: Ravi · Due in 5 days
                  </p>
                </div>
                {rescueStage === 0 && (
                  <button
                    type="button"
                    onClick={() => setRescueStage(1)}
                    className="rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
                  >
                    Rescue My Project
                  </button>
                )}
              </div>
              <div className="mt-3">
                <ProgressBar value={45} color="indigo" />
              </div>
              {rescueStage > 0 && (
                <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-800">
                  <p className="font-semibold text-indigo-600">
                    Stage {rescueStage} of 6:{" "}
                    {[
                      "",
                      "Handover requested",
                      "Rescue request created",
                      "Recommended: Priya Sharma (React)",
                      "Client approved replacement",
                      "Files & progress transferred",
                      "New freelancer completed project",
                    ][rescueStage]}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Note: Payment is shared fairly based on completed work.
                  </p>
                  {rescueStage < 6 && (
                    <button
                      type="button"
                      onClick={() => setRescueStage((s) => s + 1)}
                      className="rounded-lg bg-slate-900 px-3 py-1 text-[11px] font-semibold text-white"
                    >
                      Advance Stage →
                    </button>
                  )}
                </div>
              )}
            </div>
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
        {/* End Previous Projects + Recommended Jobs */}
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
        {/* End Previous Projects + Recommended Jobs */}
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
        {/* End Previous Projects + Recommended Jobs */}
      )}
      {/* Guided Onboarding Popup */}
      {tourStep !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900">
            <span className="text-xs font-semibold text-amber-600">Step {tourStep} of 4</span>
            <h3 className="mt-1 text-base font-bold">
              {
                [
                  "",
                  "Create your profile",
                  "Add skills & portfolio",
                  "Search and apply for jobs",
                  "For clients: post a job and hire",
                ][tourStep]
              }
            </h3>
            <p className="mt-2 text-xs text-slate-500">
              Follow this quick step-by-step guide to get started on seyal.
            </p>
            <div className="mt-5 flex justify-between">
              <button
                type="button"
                onClick={() => setTourStep(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold"
              >
                Skip
              </button>
              <button
                type="button"
                onClick={() => (tourStep < 4 ? setTourStep(tourStep + 1) : setTourStep(null))}
                className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-white"
              >
                {tourStep < 4 ? "Next →" : "Finish"}
              </button>
            </div>
          </div>
        </div>
        {/* End Previous Projects + Recommended Jobs */}
      )}
    </AppShell>
  );
}
