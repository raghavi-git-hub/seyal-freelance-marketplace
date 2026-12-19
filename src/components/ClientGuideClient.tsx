"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  CreditCard,
  LogIn,
  MessageSquare,
  Mic,
  SlidersHorizontal,
  Star,
} from "lucide-react";
import {
  ExplainerVideoPlayer,
  type VideoChapter,
} from "@/components/ExplainerVideoPlayer";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { useSeyal } from "@/components/SeyalProvider";

const CLIENT_GUIDE_CHAPTERS: VideoChapter[] = [
  {
    timeSec: 0,
    badge: "STEP 01 • ACCESS",
    title: "Access Client Hub",
    narration:
      "Click Client Hub in the top navigation bar, or sign in via Login as Client. Your brief stays clean and blank until you enter your project details.",
  },
  {
    timeSec: 4,
    badge: "STEP 02 • REQUIREMENTS",
    title: "Set Area & Brief",
    narration:
      "Open Client Setup and Brief to enter your name, experience level, preferred city or area such as Chennai, budget range, and project requirements.",
  },
  {
    timeSec: 8,
    badge: "STEP 03 • DISCOVERY",
    title: "Voice Search & Filters",
    narration:
      "Tap Speak Requirements to describe what you need in natural speech. SEYAL auto-corrects grammar, extracts intent, and lets you refine with Apply Filter or Clear Filter.",
  },
  {
    timeSec: 12,
    badge: "STEP 04 • HIRE & PAY",
    title: "Chat & Fund Milestones",
    narration:
      "Review star ratings converted from skill quizzes, watch freelancer intro reels, chat directly inside Chat and Pay, and fund milestones via UPI, Card, or Bank Transfer.",
  },
];

export function ClientGuideClient() {
  const { isPreviewAccount } = useSeyal();

  const withPreview = (path: string) =>
    isPreviewAccount
      ? `${path}${path.includes("?") ? "&" : "?"}account=preview`
      : path;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar variant="workspace" accent="navy" />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {/* SECTION 1: Editorial Guide Header & Realistic Video Walkthrough */}
        <section className="border border-[#2E2E2E] bg-[#EADCC8] p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 border border-[#2E2E2E] bg-[#FBF8F1] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#2E2E2E]">
                <Compass className="h-3.5 w-3.5 text-[#A84E32]" />
                Client Handbook &amp; Walkthrough
              </span>
              <h1 className="font-display mt-3 text-3xl font-bold leading-tight text-[#2E2E2E] sm:text-4xl">
                How to access &amp; use your{" "}
                <span className="font-italic-accent">Client Dashboard</span>
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#2E2E2E]/80">
                Everything you need as a Client—from opening the Client Hub and
                setting your location filter, to using Voice Smart Search,
                checking assessed star ratings, chatting directly, and funding
                milestones safely.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={withPreview("/client/dashboard")}
                  className="editorial-btn-primary inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-xs font-bold"
                >
                  Open Client Dashboard
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={withPreview("/freelancer/guide")}
                  className="rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] px-4 py-2.5 text-xs font-bold text-[#2E2E2E] hover:bg-white"
                >
                  Read Freelancer Guide
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ExplainerVideoPlayer
                src="/videos/client-dashboard-guide.webm"
                poster="/images/video/client-discovery.jpg"
                title="How to access and use the SEYAL Client Dashboard"
                chapters={CLIENT_GUIDE_CHAPTERS}
                variant="guide"
              />
            </div>
          </div>
        </section>

        {/* SECTION 2: 3 Ways to Access Your Client Dashboard */}
        <section className="border border-[#2E2E2E] bg-[#FBF8F1] p-6 sm:p-8">
          <div className="border-b border-[#2E2E2E]/15 pb-4">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#A84E32]">
              Part 1 &bull; Getting Started
            </span>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#2E2E2E]">
              How to Access the Client Dashboard
            </h2>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div className="border border-[#2E2E2E] bg-white p-5">
              <span className="font-mono-num inline-flex h-7 w-7 items-center justify-center border border-[#2E2E2E] bg-[#2E2E2E] text-xs font-bold text-[#F7F2E8]">
                01
              </span>
              <h3 className="font-display mt-3 text-base font-bold text-[#2E2E2E]">
                From the Top Navigation Bar
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#2E2E2E]/75">
                Click <strong>Client Hub</strong> at the top of any SEYAL page, or
                click <strong>Hire as Client (Voice Search)</strong> right on the
                homepage hero.
              </p>
            </div>

            <div className="border border-[#2E2E2E] bg-white p-5">
              <span className="font-mono-num inline-flex h-7 w-7 items-center justify-center border border-[#2E2E2E] bg-[#D98B6B] text-xs font-bold text-[#2E2E2E]">
                02
              </span>
              <h3 className="font-display mt-3 text-base font-bold text-[#2E2E2E]">
                Via Client Login or Registration
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#2E2E2E]/75">
                Visit{" "}
                <Link
                  href={withPreview("/login")}
                  className="font-bold text-[#A84E32] underline"
                >
                  Login
                </Link>{" "}
                or{" "}
                <Link
                  href={withPreview("/register")}
                  className="font-bold text-[#A84E32] underline"
                >
                  Register
                </Link>
                , pick the <strong>Client</strong> tab, and submit to enter your
                Client Dashboard immediately.
              </p>
            </div>

            <div className="border border-[#2E2E2E] bg-white p-5">
              <span className="font-mono-num inline-flex h-7 w-7 items-center justify-center border border-[#2E2E2E] bg-[#A7B89F] text-xs font-bold text-[#2E2E2E]">
                03
              </span>
              <h3 className="font-display mt-3 text-base font-bold text-[#2E2E2E]">
                Direct Link &amp; Clean Blank Brief
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#2E2E2E]/75">
                Navigate directly to{" "}
                <code className="border border-[#2E2E2E]/25 bg-[#EADCC8]/50 px-1 py-0.5 text-[11px]">
                  /client/dashboard
                </code>
                . Your brief starts clean with example placeholders so you can
                enter your exact details.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: Step-by-Step Usage Breakdown */}
        <section className="space-y-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#A84E32]">
              Part 2 &bull; Using Every Feature
            </span>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#2E2E2E]">
              Step-by-Step Client Workflow
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <article className="border border-[#2E2E2E] bg-[#FBF8F1] p-6">
              <div className="flex items-center gap-2.5">
                <SlidersHorizontal className="h-5 w-5 text-[#A84E32]" />
                <h3 className="font-display text-lg font-bold text-[#2E2E2E]">
                  1. Fill Client Setup &amp; Location Filter
                </h3>
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#2E2E2E]/80">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4B5D44]" />
                  <span>
                    Click <strong>Client Setup &amp; Brief</strong> inside the
                    workspace header to expand your project requirements form.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4B5D44]" />
                  <span>
                    Enter your name, experience stage, <strong>preferred area</strong>{" "}
                    (e.g., Chennai, Bengaluru, Remote), budget range, and goal.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4B5D44]" />
                  <span>
                    In the left Filters sidebar, choose Location &amp; Freelancer Tier,
                    then click <strong>Apply Filter</strong> or <strong>Clear Filter</strong>.
                  </span>
                </li>
              </ul>
            </article>

            <article className="border border-[#2E2E2E] bg-[#FBF8F1] p-6">
              <div className="flex items-center gap-2.5">
                <Mic className="h-5 w-5 text-[#A84E32]" />
                <h3 className="font-display text-lg font-bold text-[#2E2E2E]">
                  2. Use Voice-Based Smart Search
                </h3>
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#2E2E2E]/80">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4B5D44]" />
                  <span>
                    Click <strong>Speak Requirements</strong> and describe your task
                    naturally—or test a sample voice prompt with one tap.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4B5D44]" />
                  <span>
                    The parser fixes speech typos and extracts your{" "}
                    <strong>budget</strong>, <strong>skill intent</strong>, and{" "}
                    <strong>area</strong> automatically.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4B5D44]" />
                  <span>
                    Example: <em>&ldquo;budget 500, need only login page, Chennai&rdquo;</em>{" "}
                    instantly narrows matching talent.
                  </span>
                </li>
              </ul>
            </article>

            <article className="border border-[#2E2E2E] bg-[#FBF8F1] p-6">
              <div className="flex items-center gap-2.5">
                <Star className="h-5 w-5 text-[#D98B6B]" />
                <h3 className="font-display text-lg font-bold text-[#2E2E2E]">
                  3. Inspect Star Ratings &amp; Intro Videos
                </h3>
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#2E2E2E]/80">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4B5D44]" />
                  <span>
                    Every freelancer displays an assessed score out of{" "}
                    <strong>10</strong> converted into a <strong>5-star rating</strong>{" "}
                    so you can spot top-rated talent quickly.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4B5D44]" />
                  <span>
                    Click <strong>Profile &amp; Reel</strong> on any card to watch
                    their vertical intro video pitch and inspect{" "}
                    <strong>Basic / Standard / Premium</strong> packages.
                  </span>
                </li>
              </ul>
            </article>

            <article className="border border-[#2E2E2E] bg-[#FBF8F1] p-6">
              <div className="flex items-center gap-2.5">
                <MessageSquare className="h-5 w-5 text-[#4B5D44]" />
                <h3 className="font-display text-lg font-bold text-[#2E2E2E]">
                  4. Direct Chat &amp; Milestone Payments
                </h3>
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#2E2E2E]/80">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4B5D44]" />
                  <span>
                    Click <strong>Direct Chat</strong> on a freelancer card to start
                    talking directly in{" "}
                    <Link
                      href={withPreview("/messages")}
                      className="font-bold text-[#A84E32] underline"
                    >
                      Chat &amp; Pay
                    </Link>
                    .
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4B5D44]" />
                  <span>
                    Click <strong>Allocate &amp; Pay</strong> (or fund inside chat)
                    to lock a milestone using <strong>UPI, Card, or Bank Transfer</strong>.
                  </span>
                </li>
              </ul>
            </article>
          </div>
        </section>

        {/* Bottom CTA Strip */}
        <section className="flex flex-col justify-between gap-4 border border-[#2E2E2E] bg-[#2E2E2E] p-6 text-[#F7F2E8] sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#D98B6B]">
              Ready to Hire?
            </p>
            <h2 className="font-display mt-1 text-xl font-bold">
              Launch your Client Dashboard and discover top-rated freelancers.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={withPreview("/client/dashboard")}
              className="editorial-btn-terracotta inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-xs font-bold"
            >
              <CreditCard className="h-4 w-4" />
              Go to Client Dashboard
            </Link>
            <Link
              href={withPreview("/login?role=client")}
              className="inline-flex items-center gap-2 rounded-sm border border-[#F7F2E8] px-4 py-2.5 text-xs font-bold text-[#F7F2E8] hover:bg-[#F7F2E8]/10"
            >
              <LogIn className="h-4 w-4" />
              Client Login
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
