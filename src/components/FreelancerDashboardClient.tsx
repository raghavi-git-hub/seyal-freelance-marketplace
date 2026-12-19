"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  CreditCard,
  IndianRupee,
  Lock,
  MessageSquare,
  Users,
  Video,
  Wallet,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { useSeyal } from "@/components/SeyalProvider";
import { StarRating } from "@/components/StarRating";
import { INITIAL_FREELANCERS } from "@/lib/seed-data";
import type { PaymentRecord } from "@/lib/seyal-types";

export function FreelancerDashboardClient() {
  const {
    myFreelancer,
    saveMyFreelancer,
    payments,
    withdrawEarnings,
    threads,
  } = useSeyal();

  const [payoutMethod, setPayoutMethod] =
    useState<PaymentRecord["method"]>("UPI");
  const [payoutAccount, setPayoutAccount] = useState("freelancer@okaxis");
  const [payoutMessage, setPayoutMessage] = useState("");

  const freelancerPayouts = payments.filter(
    (p) => p.direction === "freelancer-payout"
  );

  // If onboarding + skill assessment is not yet completed, show the unlock screen
  if (!myFreelancer || !myFreelancer.assessmentCompleted) {
    return (
      <div className="flex min-h-screen flex-col ">
        <Navbar variant="workspace" accent="teal" />
        <main className="mx-auto flex w-full max-w-3xl flex-1 items-center justify-center px-4 py-14 sm:px-6">
          <div className="w-full rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] p-8 text-center shadow-[4px_4px_0_#EADCC8]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-sm border border-[#2E2E2E] bg-[#E7EDE4] text-[#4B5D44]">
              <Lock className="h-7 w-7" />
            </div>
            <h1 className="font-display mt-4 text-2xl font-bold text-[#2E2E2E]">
              Complete Profile &amp; Skill Assessment to Unlock
            </h1>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#2E2E2E]/75">
              Your Freelancer Dashboard (earnings, clients, past projects, and
              payouts) unlocks once you set up your experience tier, upload an
              intro video pitch, and score your 10-question skill assessment.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/freelancer/onboarding"
                className="editorial-btn-terracotta inline-flex items-center gap-2 rounded-sm px-6 py-3 text-sm font-bold"
              >
                Start Profile &amp; Assessment
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => saveMyFreelancer(INITIAL_FREELANCERS[1])}
                className="rounded-sm border border-[#2E2E2E] bg-white px-5 py-3 text-sm font-bold text-[#2E2E2E] hover:bg-[#EADCC8]"
              >
                Preview Demo Unlocked Dashboard
              </button>
              <Link
                href="/freelancer/guide"
                className="rounded-sm border border-[#2E2E2E] bg-[#A7B89F] px-5 py-3 text-sm font-bold text-[#2E2E2E] hover:bg-[#99ab90]"
              >
                How to Unlock &amp; Use Guide
              </Link>
              <Link
                href="/jobs"
                className="rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] px-5 py-3 text-sm font-bold text-[#2E2E2E] hover:bg-[#EADCC8]"
              >
                Browse Posted Jobs
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    if (myFreelancer.availableBalance <= 0) {
      setPayoutMessage("No available balance to withdraw right now.");
      return;
    }
    const withdrawnAmount = myFreelancer.availableBalance;
    withdrawEarnings(withdrawnAmount, payoutMethod);
    setPayoutMessage(
      `Withdrawal of ₹${withdrawnAmount.toLocaleString("en-IN")} initiated via ${payoutMethod} (${payoutAccount}).`
    );
  };

  return (
    <div className="flex min-h-screen flex-col ">
      <Navbar variant="workspace" accent="teal" />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {/* Top Banner */}
        <div className="flex flex-col justify-between gap-4 rounded-sm border border-[#2E2E2E] bg-[#EADCC8] p-6 shadow-[4px_4px_0_#2E2E2E] sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#2E2E2E] bg-[#A7B89F] px-3 py-1 text-xs font-bold text-[#2E2E2E]">
                {myFreelancer.tierLabel}
              </span>
              <StarRating
                rating={myFreelancer.starRating}
                scoreOutOf10={myFreelancer.assessmentScore}
              />
            </div>
            <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#2E2E2E] sm:text-3xl">
              Welcome, {myFreelancer.name}
            </h1>
            <p className="mt-0.5 text-sm text-[#2E2E2E]/75">
              {myFreelancer.headline} &bull; {myFreelancer.location}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/jobs"
              className="editorial-btn-terracotta inline-flex items-center gap-1.5 rounded-sm px-4 py-2.5 text-xs font-bold"
            >
              <Briefcase className="h-4 w-4" />
              Browse Posted Jobs
            </Link>
            <Link
              href="/freelancer/guide"
              className="rounded-sm border border-[#2E2E2E] bg-[#A7B89F] px-4 py-2.5 text-xs font-bold text-[#2E2E2E] hover:bg-[#99ab90]"
            >
              Dashboard Video Guide
            </Link>
            <Link
              href={`/freelancer/profile?id=${myFreelancer.id}`}
              className="rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] px-4 py-2.5 text-xs font-bold text-[#2E2E2E] hover:bg-white"
            >
              View Public Profile
            </Link>
            <Link
              href="/freelancer/onboarding"
              className="rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] px-4 py-2.5 text-xs font-bold text-[#2E2E2E] hover:bg-white"
            >
              Edit Profile / Quiz
            </Link>
            <Link
              href="/messages"
              className="editorial-btn-primary inline-flex items-center gap-1.5 rounded-sm px-4 py-2.5 text-xs font-bold"
            >
              <MessageSquare className="h-4 w-4" />
              Client Chat ({threads.length})
            </Link>
          </div>
        </div>

        {/* 4 Core Dashboard Metrics: Earnings, Clients, Past Projects, Experience */}
        <section
          aria-label="Freelancer summary metrics"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wide text-[#2E2E2E]/65">
                Total Earnings
              </span>
              <IndianRupee className="h-4 w-4 text-[#4B5D44]" />
            </div>
            <p className="font-mono-num mt-2 text-2xl font-extrabold text-[#2E2E2E]">
              ₹{myFreelancer.totalEarnings.toLocaleString("en-IN")}
            </p>
            <p className="font-mono-num mt-1 text-xs text-[#2E2E2E]/65">
              Available: ₹{myFreelancer.availableBalance.toLocaleString("en-IN")}
            </p>
          </div>

          <div className="rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wide text-[#2E2E2E]/65">
                Clients Worked With
              </span>
              <Users className="h-4 w-4 text-[#A84E32]" />
            </div>
            <p className="font-mono-num mt-2 text-2xl font-extrabold text-[#2E2E2E]">
              {myFreelancer.clientsCount}
            </p>
            <p className="mt-1 text-xs text-[#2E2E2E]/65">
              Direct client collaborations
            </p>
          </div>

          <div className="rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wide text-[#2E2E2E]/65">
                Past Projects
              </span>
              <Briefcase className="h-4 w-4 text-[#4B5D44]" />
            </div>
            <p className="font-mono-num mt-2 text-2xl font-extrabold text-[#2E2E2E]">
              {myFreelancer.pastProjects.length}
            </p>
            <p className="font-mono-num mt-1 text-xs text-[#2E2E2E]/65">
              Starting rate: ₹{myFreelancer.minProjectPrice.toLocaleString("en-IN")}
            </p>
          </div>

          <div className="rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wide text-[#2E2E2E]/65">
                Skill Assessment
              </span>
              <Award className="h-4 w-4 text-[#D98B6B]" />
            </div>
            <p className="font-mono-num mt-2 text-2xl font-extrabold text-[#2E2E2E]">
              {myFreelancer.assessmentScore} / 10
            </p>
            <div className="mt-1">
              <StarRating rating={myFreelancer.starRating} />
            </div>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Past Projects, Experience & Intro Pitch */}
          <div className="space-y-6 lg:col-span-7">
            <section className="rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] p-6">
              <h2 className="font-display text-lg font-bold text-[#2E2E2E]">
                Past Projects &amp; Clients
              </h2>
              <div className="mt-4 space-y-3">
                {myFreelancer.pastProjects.map((proj) => (
                  <div
                    key={proj.id}
                    className="flex flex-col justify-between gap-2 rounded-sm border border-[#2E2E2E]/40 bg-white p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#2E2E2E]">
                        {proj.title}
                      </p>
                      <p className="text-xs text-[#2E2E2E]/70">
                        Client: {proj.clientName} &bull; {proj.completedAt}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full border border-[#4B5D44]/40 bg-[#E7EDE4] px-2.5 py-0.5 text-[11px] font-bold text-[#4B5D44]">
                        {proj.status}
                      </span>
                      <span className="font-mono-num text-sm font-bold text-[#2E2E2E]">
                        ₹{proj.amount.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] p-6">
              <h2 className="font-display text-lg font-bold text-[#2E2E2E]">
                Experience &amp; Verified Skills
              </h2>
              <p className="mt-1 text-sm font-bold text-[#4B5D44]">
                {myFreelancer.tierLabel} &mdash; {myFreelancer.tierDetail}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#2E2E2E]/75">
                {myFreelancer.bio}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {myFreelancer.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#2E2E2E]/35 bg-white px-3 py-1 text-xs font-semibold text-[#2E2E2E]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-sm border border-[#4B5D44]/40 bg-[#E7EDE4] p-3 text-xs text-[#2E2E2E]">
                <Video className="h-4 w-4 shrink-0 text-[#4B5D44]" />
                <span>
                  <strong>Intro Video Pitch:</strong>{" "}
                  {myFreelancer.introVideoCaption}
                </span>
              </div>
            </section>
          </div>

          {/* Right: Freelancer Payment / Payout UI */}
          <div className="space-y-6 lg:col-span-5">
            <section className="rounded-sm border border-[#2E2E2E] bg-[#EADCC8]/55 p-6">
              <div className="flex items-center gap-2">
                <Wallet className="h-5 w-5 text-[#4B5D44]" />
                <h2 className="font-display text-lg font-bold text-[#2E2E2E]">
                  Freelancer Payments &amp; Payouts
                </h2>
              </div>
              <p className="mt-1 text-xs text-[#2E2E2E]/70">
                Withdraw your available milestone earnings via UPI, Bank
                Transfer, or Card.
              </p>

              <div className="mt-4 rounded-sm border border-[#2E2E2E] bg-[#2E2E2E] p-4 text-[#F7F2E8] shadow-[3px_3px_0_#D98B6B]">
                <span className="text-xs text-[#EADCC8]">
                  Available to Withdraw
                </span>
                <p className="font-mono-num mt-1 text-2xl font-extrabold">
                  ₹{myFreelancer.availableBalance.toLocaleString("en-IN")}
                </p>
              </div>

              <form onSubmit={handleWithdraw} className="mt-4 space-y-3">
                <div>
                  <span className="block text-xs font-bold text-[#2E2E2E]">
                    Payout Method
                  </span>
                  <div className="mt-1.5 grid grid-cols-3 gap-2">
                    {(["UPI", "Bank Transfer", "Card"] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setPayoutMethod(m)}
                        className={`rounded-sm border px-2 py-2 text-xs font-bold transition ${
                          payoutMethod === m
                            ? "border-[#2E2E2E] bg-[#A7B89F] text-[#2E2E2E]"
                            : "border-[#2E2E2E]/50 bg-[#FBF8F1] text-[#2E2E2E]/75 hover:border-[#2E2E2E]"
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="payout-account"
                    className="block text-xs font-bold text-[#2E2E2E]"
                  >
                    {payoutMethod === "UPI"
                      ? "UPI ID"
                      : payoutMethod === "Bank Transfer"
                        ? "Account / IFSC"
                        : "Debit Card Last 4 / Tag"}
                  </label>
                  <div className="relative mt-1">
                    <CreditCard className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2E2E2E]/45" />
                    <input
                      id="payout-account"
                      type="text"
                      value={payoutAccount}
                      onChange={(e) => setPayoutAccount(e.target.value)}
                      className="w-full rounded-sm border border-[#2E2E2E] bg-white py-2.5 pl-9 pr-3 text-sm text-[#2E2E2E] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="editorial-btn-terracotta w-full rounded-sm py-2.5 text-sm font-bold"
                >
                  Withdraw Available Balance
                </button>

                {payoutMessage && (
                  <div className="flex items-start gap-2 rounded-sm border border-[#4B5D44] bg-[#E7EDE4] p-3 text-xs font-medium text-[#2E3B2A]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4B5D44]" />
                    <span>{payoutMessage}</span>
                  </div>
                )}
              </form>

              <div className="mt-5 border-t border-[#2E2E2E]/25 pt-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#2E2E2E]/65">
                  Recent Payout Activity
                </h3>
                <div className="mt-2.5 space-y-2">
                  {freelancerPayouts.slice(0, 3).map((pay) => (
                    <div
                      key={pay.id}
                      className="flex items-center justify-between rounded-sm border border-[#2E2E2E]/20 bg-[#FBF8F1] px-3 py-2 text-xs"
                    >
                      <div>
                        <p className="font-bold text-[#2E2E2E]">
                          {pay.title}
                        </p>
                        <p className="text-[#2E2E2E]/65">
                          {pay.method} &bull; {pay.date}
                        </p>
                      </div>
                      <span className="font-mono-num font-bold text-[#4B5D44]">
                        ₹{pay.amount.toLocaleString("en-IN")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
