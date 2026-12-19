"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  Filter,
  MapPin,
  MessageSquare,
  RotateCcw,
  Search,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { useSeyal } from "@/components/SeyalProvider";
import { AREAS_AND_LOCATIONS } from "@/lib/seed-data";
import type { ExperienceTier, JobPosting } from "@/lib/seyal-types";

export function JobsBoardClient() {
  const router = useRouter();
  const {
    isPreviewAccount,
    jobs,
    jobRequests,
    submitJobRequest,
    myFreelancer,
  } = useSeyal();

  const withPreview = (path: string) =>
    isPreviewAccount
      ? `${path}${path.includes("?") ? "&" : "?"}account=preview`
      : path;

  const [searchQuery, setSearchQuery] = useState("");
  const [draftLocation, setDraftLocation] = useState("All");
  const [draftTier, setDraftTier] = useState<ExperienceTier | "all">("all");
  const [draftMaxBudget, setDraftMaxBudget] = useState("all");

  const [appliedLocation, setAppliedLocation] = useState("All");
  const [appliedTier, setAppliedTier] = useState<ExperienceTier | "all">("all");
  const [appliedMaxBudget, setAppliedMaxBudget] = useState("all");

  // Request Job Modal state
  const [selectedJob, setSelectedJob] = useState<JobPosting | null>(null);
  const [proposedPrice, setProposedPrice] = useState("500");
  const [deliveryDays, setDeliveryDays] = useState("2");
  const [coverNote, setCoverNote] = useState("");
  const [sentThreadId, setSentThreadId] = useState("");

  const handleApplyFilters = () => {
    setAppliedLocation(draftLocation);
    setAppliedTier(draftTier);
    setAppliedMaxBudget(draftMaxBudget);
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setDraftLocation("All");
    setDraftTier("all");
    setDraftMaxBudget("all");
    setAppliedLocation("All");
    setAppliedTier("all");
    setAppliedMaxBudget("all");
  };

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return jobs.filter((job) => {
      if (appliedLocation !== "All" && job.location !== appliedLocation) {
        return false;
      }
      if (
        appliedTier !== "all" &&
        job.tierRecommended !== "all" &&
        job.tierRecommended !== appliedTier
      ) {
        return false;
      }
      if (appliedMaxBudget === "under-1000" && job.budget > 1000) return false;
      if (
        appliedMaxBudget === "1000-5000" &&
        (job.budget < 1000 || job.budget > 5000)
      ) {
        return false;
      }
      if (appliedMaxBudget === "5000-plus" && job.budget < 5000) return false;

      if (!q) return true;
      const haystack = [
        job.title,
        job.description,
        job.clientName,
        job.clientCompany,
        job.location,
        ...job.skills,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [jobs, searchQuery, appliedLocation, appliedTier, appliedMaxBudget]);

  const openRequestModal = (job: JobPosting) => {
    setSelectedJob(job);
    setProposedPrice(String(job.budget));
    setDeliveryDays(job.budget <= 1000 ? "1" : "3");
    setCoverNote(
      `Hi ${job.clientName}, I saw your "${job.title}" job post! I can complete this cleanly${
        myFreelancer?.assessmentCompleted
          ? ` with my ${myFreelancer.starRating.toFixed(1)}★ (${myFreelancer.assessmentScore}/10) verified skill rating`
          : ""
      }${myFreelancer?.introVideoUrl ? " — feel free to watch my personal intro video on my profile as well" : ""}.`
    );
    setSentThreadId("");
  };

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob) return;
    const price = Math.max(100, Number(proposedPrice) || selectedJob.budget);
    const days = Math.max(1, Number(deliveryDays) || 1);
    const threadId = submitJobRequest(selectedJob, price, days, coverNote);
    setSentThreadId(threadId);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar variant="workspace" accent="teal" />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {/* SECTION 1: Posted Client Jobs Header & Search */}
        <section className="border border-[#2E2E2E] bg-[#EADCC8] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <span className="inline-flex items-center gap-2 border border-[#2E2E2E] bg-[#A7B89F] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#2E2E2E]">
                <Briefcase className="h-3.5 w-3.5" />
                Live Client Job Board
              </span>
              <h1 className="font-display mt-3 text-3xl font-bold text-[#2E2E2E] sm:text-4xl">
                Posted jobs &amp;{" "}
                <span className="font-italic-accent">client requests</span>
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm text-[#2E2E2E]/80">
                Browse real project briefs posted by clients, filter by city or
                budget, and send a direct job request with your quote and pitch.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Link
                href={withPreview("/freelancer/onboarding")}
                className="rounded-sm border border-[#2E2E2E] bg-[#FBF8F1] px-4 py-2.5 text-xs font-bold text-[#2E2E2E] hover:bg-white"
              >
                Upload Personal Intro Video
              </Link>
              <Link
                href={withPreview("/messages")}
                className="editorial-btn-primary inline-flex items-center gap-1.5 rounded-sm px-4 py-2.5 text-xs font-bold"
              >
                <MessageSquare className="h-4 w-4" />
                Client Chat ({jobRequests.length} Sent)
              </Link>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2E2E2E]/50" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search posted jobs by title, skill (React, Python, Figma), or city..."
                className="w-full rounded-sm border border-[#2E2E2E] bg-white py-2.5 pl-10 pr-4 text-sm text-[#2E2E2E] placeholder:text-[#2E2E2E]/45 focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              {["Login", "React", "Python", "Chennai"].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setSearchQuery(chip)}
                  className="rounded-full border border-[#2E2E2E] bg-[#FBF8F1] px-3 py-1.5 font-bold text-[#2E2E2E] hover:bg-white"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2: Filters Sidebar + Posted Jobs Grid */}
        <section className="grid gap-6 lg:grid-cols-12">
          {/* Left Filter Sidebar */}
          <aside className="lg:col-span-3">
            <div className="border border-[#2E2E2E] bg-[#EADCC8] p-5">
              <div className="flex items-center justify-between border-b border-[#2E2E2E]/20 pb-3">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2E2E2E]">
                  <Filter className="h-4 w-4 text-[#A84E32]" />
                  Job Filters
                </span>
                <span className="font-mono-num text-xs font-bold text-[#2E2E2E]/70">
                  {filteredJobs.length} found
                </span>
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <label
                    htmlFor="job-loc-filter"
                    className="block text-xs font-bold uppercase tracking-wide text-[#2E2E2E]"
                  >
                    Location / Area
                  </label>
                  <select
                    id="job-loc-filter"
                    value={draftLocation}
                    onChange={(e) => setDraftLocation(e.target.value)}
                    className="mt-1.5 w-full border border-[#2E2E2E] bg-white px-3 py-2 text-xs font-semibold text-[#2E2E2E] focus:outline-none"
                  >
                    <option value="All">All Locations</option>
                    {AREAS_AND_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="job-tier-filter"
                    className="block text-xs font-bold uppercase tracking-wide text-[#2E2E2E]"
                  >
                    Recommended Level
                  </label>
                  <select
                    id="job-tier-filter"
                    value={draftTier}
                    onChange={(e) =>
                      setDraftTier(e.target.value as ExperienceTier | "all")
                    }
                    className="mt-1.5 w-full border border-[#2E2E2E] bg-white px-3 py-2 text-xs font-semibold text-[#2E2E2E] focus:outline-none"
                  >
                    <option value="all">All Levels</option>
                    <option value="college-student">College Student</option>
                    <option value="fresher">Fresher (Graduated)</option>
                    <option value="experienced">Experienced</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="job-budget-filter"
                    className="block text-xs font-bold uppercase tracking-wide text-[#2E2E2E]"
                  >
                    Budget Range
                  </label>
                  <select
                    id="job-budget-filter"
                    value={draftMaxBudget}
                    onChange={(e) => setDraftMaxBudget(e.target.value)}
                    className="mt-1.5 w-full border border-[#2E2E2E] bg-white px-3 py-2 text-xs font-semibold text-[#2E2E2E] focus:outline-none"
                  >
                    <option value="all">Any Budget</option>
                    <option value="under-1000">Quick Tasks (Under ₹1,000)</option>
                    <option value="1000-5000">Mid Projects (₹1,000 – ₹5,000)</option>
                    <option value="5000-plus">Full Builds (₹5,000+)</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleApplyFilters}
                    className="btn-apply-filter rounded-sm px-3 py-2.5 text-xs font-bold transition"
                  >
                    Apply Filter
                  </button>
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="btn-clear-filter inline-flex items-center justify-center gap-1 rounded-sm px-3 py-2.5 text-xs font-bold transition"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Clear Filter
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Job Cards Grid */}
          <div className="space-y-4 lg:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-bold text-[#2E2E2E]">
                Open Projects ({filteredJobs.length})
              </h2>
              {myFreelancer?.assessmentCompleted && (
                <span className="inline-flex items-center gap-1.5 border border-[#2E2E2E] bg-[#E7EDE4] px-3 py-1 text-xs font-bold text-[#4B5D44]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Applying as {myFreelancer.name} ({myFreelancer.starRating.toFixed(1)}★)
                </span>
              )}
            </div>

            {filteredJobs.length === 0 ? (
              <div className="border border-[#2E2E2E] bg-[#FBF8F1] p-10 text-center">
                <p className="font-display text-lg font-bold text-[#2E2E2E]">
                  No posted jobs match those filters
                </p>
                <p className="mt-1 text-xs text-[#2E2E2E]/70">
                  Clear your filters or search query to see all client job postings.
                </p>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="btn-clear-filter mt-4 rounded-sm px-4 py-2 text-xs font-bold"
                >
                  Clear Filter
                </button>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {filteredJobs.map((job) => {
                  const existingReq = jobRequests.find(
                    (r) => r.jobId === job.id
                  );
                  return (
                    <article
                      key={job.id}
                      className="flex flex-col justify-between border border-[#2E2E2E] bg-[#FBF8F1] p-5 transition hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#2E2E2E]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#2E2E2E] bg-[#EADCC8] font-display text-xs font-bold text-[#2E2E2E]">
                              {job.clientName.slice(0, 2).toUpperCase()}
                            </span>
                            <div>
                              <p className="text-xs font-bold text-[#2E2E2E]">
                                {job.clientName} &bull; {job.clientCompany}
                              </p>
                              <p className="inline-flex items-center gap-1 text-[11px] text-[#2E2E2E]/65">
                                <MapPin className="h-3 w-3 text-[#A84E32]" />
                                {job.location} &bull; {job.postedAt}
                              </p>
                            </div>
                          </div>

                          {existingReq ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-[#2E2E2E] bg-[#A7B89F] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#2E2E2E]">
                              <CheckCircle2 className="h-3 w-3" />
                              Requested
                            </span>
                          ) : (
                            <span
                              className={`rounded-full border border-[#2E2E2E] px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                                job.isUserClientPost
                                  ? "bg-[#D98B6B] text-[#2E2E2E]"
                                  : "bg-[#E7EDE4] text-[#4B5D44]"
                              }`}
                            >
                              {job.isUserClientPost ? "New Brief" : job.status}
                            </span>
                          )}
                        </div>

                        <h3 className="font-display mt-3 text-lg font-bold leading-snug text-[#2E2E2E]">
                          {job.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#2E2E2E]/75">
                          {job.description}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {job.skills.map((sk) => (
                            <span
                              key={sk}
                              className="rounded-full border border-[#2E2E2E]/30 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#2E2E2E]"
                            >
                              {sk}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#2E2E2E]/15 pt-3.5">
                        <div>
                          <span className="font-mono-num text-sm font-extrabold text-[#2E2E2E]">
                            ₹{job.budget.toLocaleString("en-IN")}
                          </span>
                          <span className="block text-[10px] font-semibold uppercase text-[#2E2E2E]/60">
                            {job.budgetType} Budget
                          </span>
                        </div>

                        {existingReq ? (
                          <button
                            type="button"
                            onClick={() =>
                              router.push(
                                withPreview(`/messages?thread=thread-job-${job.id}`)
                              )
                            }
                            className="inline-flex items-center gap-1.5 rounded-sm border border-[#2E2E2E] bg-[#E7EDE4] px-3.5 py-2 text-xs font-bold text-[#2E2E2E] hover:bg-[#A7B89F]"
                          >
                            <MessageSquare className="h-3.5 w-3.5" />
                            Chat with Client
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openRequestModal(job)}
                            className="editorial-btn-terracotta inline-flex items-center gap-1.5 rounded-sm px-3.5 py-2 text-xs font-bold"
                          >
                            Request Job
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* SECTION 3: Sent Job Requests Tracker */}
        {jobRequests.length > 0 && (
          <section className="border border-[#2E2E2E] bg-[#FBF8F1] p-6">
            <h2 className="font-display text-xl font-bold text-[#2E2E2E]">
              Your Sent Job Requests ({jobRequests.length})
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {jobRequests.map((req) => {
                const job = jobs.find((j) => j.id === req.jobId);
                return (
                  <div
                    key={req.id}
                    className="flex flex-col justify-between gap-3 border border-[#2E2E2E] bg-white p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#2E2E2E]">
                        {job?.title || "Client Project"}
                      </p>
                      <p className="text-xs text-[#2E2E2E]/70">
                        Client: {job?.clientName || "Client"} &bull; Quote:{" "}
                        <strong className="font-mono-num">
                          ₹{req.proposedPrice.toLocaleString("en-IN")}
                        </strong>{" "}
                        ({req.deliveryDays}d)
                      </p>
                    </div>
                    <Link
                      href={withPreview(`/messages?thread=thread-job-${req.jobId}`)}
                      className="editorial-btn-primary inline-flex shrink-0 items-center gap-1.5 rounded-sm px-3.5 py-2 text-xs font-bold"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      Open Chat
                    </Link>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>

      {/* Request Job Modal */}
      {selectedJob && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E2E2E]/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg border-2 border-[#2E2E2E] bg-[#FBF8F1] p-6 shadow-[6px_6px_0_#D98B6B]">
            <div className="flex items-start justify-between border-b border-[#2E2E2E]/20 pb-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#A84E32]">
                  Request Job from {selectedJob.clientName}
                </span>
                <h2 className="font-display mt-0.5 text-xl font-bold text-[#2E2E2E]">
                  {selectedJob.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                aria-label="Close job request dialog"
                className="rounded-sm p-1 text-[#2E2E2E]/60 hover:bg-[#EADCC8]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {sentThreadId ? (
              <div className="mt-5 space-y-4">
                <div className="border border-[#4B5D44] bg-[#E7EDE4] p-4 text-xs text-[#2E3B2A]">
                  <div className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="h-4 w-4 text-[#4B5D44]" />
                    Job Request Sent to {selectedJob.clientName}!
                  </div>
                  <p className="mt-1.5 leading-relaxed">
                    Your quote (₹{Number(proposedPrice).toLocaleString("en-IN")}{" "}
                    in {deliveryDays} day(s)) and pitch note have been posted
                    directly into a Client ↔ Freelancer chat thread.
                  </p>
                </div>

                <div className="flex flex-wrap justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedJob(null)}
                    className="rounded-sm border border-[#2E2E2E] bg-white px-4 py-2 text-xs font-bold text-[#2E2E2E] hover:bg-[#EADCC8]"
                  >
                    Browse More Jobs
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      router.push(withPreview(`/messages?thread=${sentThreadId}`))
                    }
                    className="editorial-btn-primary inline-flex items-center gap-1.5 rounded-sm px-4 py-2 text-xs font-bold"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    Go to Direct Chat
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitRequest} className="mt-4 space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="req-price"
                      className="block text-xs font-bold text-[#2E2E2E]"
                    >
                      Your Quote (₹)
                    </label>
                    <input
                      id="req-price"
                      type="number"
                      min={100}
                      value={proposedPrice}
                      onChange={(e) => setProposedPrice(e.target.value)}
                      className="font-mono-num mt-1 w-full rounded-sm border border-[#2E2E2E] bg-white px-3 py-2 text-sm text-[#2E2E2E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="req-days"
                      className="block text-xs font-bold text-[#2E2E2E]"
                    >
                      Delivery Time (Days)
                    </label>
                    <div className="relative mt-1">
                      <Clock className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#2E2E2E]/45" />
                      <input
                        id="req-days"
                        type="number"
                        min={1}
                        value={deliveryDays}
                        onChange={(e) => setDeliveryDays(e.target.value)}
                        className="font-mono-num w-full rounded-sm border border-[#2E2E2E] bg-white py-2 pl-8 pr-3 text-sm text-[#2E2E2E] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="req-note"
                    className="block text-xs font-bold text-[#2E2E2E]"
                  >
                    Pitch Message to {selectedJob.clientName}
                  </label>
                  <textarea
                    id="req-note"
                    rows={4}
                    required
                    value={coverNote}
                    onChange={(e) => setCoverNote(e.target.value)}
                    placeholder="Explain why you're the right fit, share past relevant work, and invite the client to watch your personal intro video..."
                    className="mt-1 w-full rounded-sm border border-[#2E2E2E] bg-white p-3 text-xs leading-relaxed text-[#2E2E2E] focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedJob(null)}
                    className="rounded-sm border border-[#2E2E2E] bg-white px-4 py-2 text-xs font-bold text-[#2E2E2E] hover:bg-[#EADCC8]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="editorial-btn-terracotta inline-flex items-center gap-1.5 rounded-sm px-5 py-2 text-xs font-bold"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Send Job Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
