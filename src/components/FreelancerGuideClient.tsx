"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  GraduationCap,
  LockOpen,
  MessageSquare,
  Sparkles,
  Video,
  Wallet,
} from "lucide-react";
import {
  ExplainerVideoPlayer,
  type VideoChapter,
} from "@/components/ExplainerVideoPlayer";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { useSeyal } from "@/components/SeyalProvider";

const FREELANCER_GUIDE_CHAPTERS: VideoChapter[] = [
  {
    timeSec: 0,
    badge: "STEP 01 • UNLOCK",
    title: "Choose Tier & Skills",
    narration:
      "Open Freelancer Setup from the header or sign up as a Freelancer. Choose College Student, Fresher, or Experienced and select your core technical skills.",
  },
  {
    timeSec: 4,
    badge: "STEP 02 • PITCH & PACKAGES",
    title: "Reel & 3 Gig Tiers",
    narration:
      "Upload an Instagram-style intro video introducing your work, set Basic, Standard, and Premium fixed packages, and link your featured portfolio project.",
  },
  {
    timeSec: 8,
    badge: "STEP 03 • SKILL QUIZ",
    title: "Pass 10-Question Quiz",
    narration:
      "Answer 10 questions matched to your selected skills. Your score out of 10 converts automatically into your star rating—such as 9 out of 10 becoming 4.5 stars—and unlocks your dashboard.",
  },
  {
    timeSec: 12,
    badge: "STEP 04 • DASHBOARD & PAY",
    title: "Earnings & Payouts",
    narration:
      "Track total earnings, clients worked with, and past projects inside your unlocked Freelancer Dashboard, chat with clients, and withdraw available balance via UPI, Bank Transfer, or Card.",
  },
];

export function FreelancerGuideClient() {
  const { isPreviewAccount } = useSeyal();

  const withPreview = (path: string) =>
    isPreviewAccount
      ? `${path}${path.includes("?") ? "&" : "?"}account=preview`
      : path;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar variant="workspace" accent="teal" />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {/* SECTION 1: Editorial Guide Header & Realistic Video Walkthrough */}
        <section className="border border-[#2E2E2E] bg-[#EADCC8] p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 border border-[#2E2E2E] bg-[#A7B89F] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#2E2E2E]">
                <Sparkles className="h-3.5 w-3.5" />
                Freelancer Handbook &amp; Walkthrough
              </span>
              <h1 className="font-display mt-3 text-3xl font-bold leading-tight text-[#2E2E2E] sm:text-4xl">
                How to unlock &amp; use your{" "}
                <span className="font-italic-accent">Freelancer Dashboard</span>
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#2E2E2E]/80">
                Learn exactly how to unlock your Freelancer Dashboard—from picking
                your experience tier and uploading an intro pitch reel, to scoring
                your 10-question skill quiz, chatting with clients, and withdrawing
                payouts.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={withPreview("/freelancer/onboarding")}
                  className="editorial-btn-terracotta inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-xs font-bold"
                >
                  Start Setup &amp; Skill Quiz
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={withPreview("/freelancer/dashboard")}
                  className="rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] px-4 py-2.5 text-xs font-bold text-[#2E2E2E] hover:bg-white"
                >
                  Open Dashboard
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ExplainerVideoPlayer
                src="/videos/freelancer-dashboard-guide.webm"
                poster="/images/video/freelancer-craft.jpg"
                title="How to unlock and use the SEYAL Freelancer Dashboard"
                chapters={FREELANCER_GUIDE_CHAPTERS}
                variant="guide"
              />
            </div>
          </div>
        </section>

        {/* SECTION 2: How to Access & Unlock the Freelancer Dashboard */}
        <section className="border border-[#2E2E2E] bg-[#FBF8F1] p-6 sm:p-8">
          <div className="border-b border-[#2E2E2E]/15 pb-4">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#4B5D44]">
              Part 1 &bull; Access &amp; Unlock Rule
            </span>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#2E2E2E]">
              How to Access &amp; Unlock Your Freelancer Dashboard
            </h2>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div className="border border-[#2E2E2E] bg-white p-5">
              <span className="font-mono-num inline-flex h-7 w-7 items-center justify-center border border-[#2E2E2E] bg-[#2E2E2E] text-xs font-bold text-[#F7F2E8]">
                01
              </span>
              <h3 className="font-display mt-3 text-base font-bold text-[#2E2E2E]">
                Open Freelancer Setup First
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#2E2E2E]/75">
                Click <strong>Freelancer Setup</strong> in the top navbar (or
                register as a Freelancer). Your Dashboard stays locked until your
                profile and skill assessment are completed.
              </p>
            </div>

            <div className="border border-[#2E2E2E] bg-white p-5">
              <span className="font-mono-num inline-flex h-7 w-7 items-center justify-center border border-[#2E2E2E] bg-[#A7B89F] text-xs font-bold text-[#2E2E2E]">
                02
              </span>
              <h3 className="font-display mt-3 text-base font-bold text-[#2E2E2E]">
                Complete Quiz → Instant Unlock
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#2E2E2E]/75">
                Once you submit the 10-question assessment, your{" "}
                <strong>star rating</strong> goes live and{" "}
                <code className="border border-[#2E2E2E]/25 bg-[#EADCC8]/50 px-1 py-0.5 text-[11px]">
                  /freelancer/dashboard
                </code>{" "}
                unlocks automatically.
              </p>
            </div>

            <div className="border border-[#2E2E2E] bg-white p-5">
              <span className="font-mono-num inline-flex h-7 w-7 items-center justify-center border border-[#2E2E2E] bg-[#D98B6B] text-xs font-bold text-[#2E2E2E]">
                03
              </span>
              <h3 className="font-display mt-3 text-base font-bold text-[#2E2E2E]">
                Quick Demo Preview Option
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#2E2E2E]/75">
                If you visit{" "}
                <Link
                  href={withPreview("/freelancer/dashboard")}
                  className="font-bold text-[#A84E32] underline"
                >
                  Dashboard
                </Link>{" "}
                before finishing setup, you can also click{" "}
                <strong>Preview Demo Unlocked Dashboard</strong> anytime to explore.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: Step-by-Step Usage Breakdown */}
        <section className="space-y-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#4B5D44]">
              Part 2 &bull; Step-by-Step Usage
            </span>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#2E2E2E]">
              Using Every Section of Your Freelancer Workspace
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <article className="border border-[#2E2E2E] bg-[#FBF8F1] p-6">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="h-5 w-5 text-[#4B5D44]" />
                <h3 className="font-display text-lg font-bold text-[#2E2E2E]">
                  1. Pick Experience Tier &amp; Skills
                </h3>
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#2E2E2E]/80">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4B5D44]" />
                  <span>
                    Select <strong>College Student</strong>,{" "}
                    <strong>Fresher (Graduated)</strong>, or{" "}
                    <strong>Experienced</strong> and enter your college, degree, or
                    work history.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4B5D44]" />
                  <span>
                    Tap your skills across Frontend, Backend, UI/UX, or AI/Data—your
                    skill quiz is built directly from those selections.
                  </span>
                </li>
              </ul>
            </article>

            <article className="border border-[#2E2E2E] bg-[#FBF8F1] p-6">
              <div className="flex items-center gap-2.5">
                <Video className="h-5 w-5 text-[#A84E32]" />
                <h3 className="font-display text-lg font-bold text-[#2E2E2E]">
                  2. Intro Video Reel, Packages &amp; Portfolio
                </h3>
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#2E2E2E]/80">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4B5D44]" />
                  <span>
                    Upload a vertical pitch reel introducing yourself and past work,
                    directing clients to your description &amp; portfolio below.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4B5D44]" />
                  <span>
                    Customize <strong>Basic / Standard / Premium</strong> pricing tiers
                    (delivery days, revisions, scope) and attach your GitHub or live
                    portfolio link.
                  </span>
                </li>
              </ul>
            </article>

            <article className="border border-[#2E2E2E] bg-[#FBF8F1] p-6">
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-[#D98B6B]" />
                <h3 className="font-display text-lg font-bold text-[#2E2E2E]">
                  3. Skill Assessment &amp; Star Rating
                </h3>
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#2E2E2E]/80">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4B5D44]" />
                  <span>
                    Answer all <strong>10 skill-specific questions</strong> right after
                    saving your profile.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4B5D44]" />
                  <span>
                    SEYAL scores you out of <strong>10</strong> and displays your star
                    rating (for example, <strong>9/10 &rarr; 4.5 ★</strong>) on your
                    profile and in Client discovery.
                  </span>
                </li>
              </ul>
            </article>

            <article className="border border-[#2E2E2E] bg-[#FBF8F1] p-6">
              <div className="flex items-center gap-2.5">
                <Wallet className="h-5 w-5 text-[#4B5D44]" />
                <h3 className="font-display text-lg font-bold text-[#2E2E2E]">
                  4. Track Earnings, Chat &amp; Withdraw Payouts
                </h3>
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#2E2E2E]/80">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4B5D44]" />
                  <span>
                    Inside your unlocked Dashboard, review <strong>Total Earnings</strong>,{" "}
                    <strong>Clients Worked With</strong>, <strong>Past Projects</strong>,
                    and your verified skills.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4B5D44]" />
                  <span>
                    Switch to <strong>Chat as Freelancer</strong> inside{" "}
                    <Link
                      href={withPreview("/messages")}
                      className="font-bold text-[#A84E32] underline"
                    >
                      Chat &amp; Pay
                    </Link>{" "}
                    to message clients and withdraw funds via{" "}
                    <strong>UPI, Bank Transfer, or Card</strong>.
                  </span>
                </li>
              </ul>
            </article>
          </div>
        </section>

        {/* Bottom CTA Strip */}
        <section className="flex flex-col justify-between gap-4 border border-[#2E2E2E] bg-[#2E2E2E] p-6 text-[#F7F2E8] sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#A7B89F]">
              Ready to Start?
            </p>
            <h2 className="font-display mt-1 text-xl font-bold">
              Complete your profile, earn your star rating, and unlock your dashboard.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={withPreview("/freelancer/dashboard")}
              className="editorial-btn-terracotta inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-xs font-bold"
            >
              <LockOpen className="h-4 w-4" />
              Go to Freelancer Dashboard
            </Link>
            <Link
              href={withPreview("/messages")}
              className="inline-flex items-center gap-2 rounded-sm border border-[#F7F2E8] px-4 py-2.5 text-xs font-bold text-[#F7F2E8] hover:bg-[#F7F2E8]/10"
            >
              <MessageSquare className="h-4 w-4" />
              Open Chat &amp; Payouts
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
